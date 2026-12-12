"""Loopback server for the interactive checkout wireframes."""
import argparse
import hmac
import json
import mimetypes
import os
import re
import secrets
import tempfile
import time
from contextlib import closing
from http import cookies
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

import storage

ROOT = Path(__file__).resolve().parent
STATIC = ROOT / "static"
LEARNER = "checkout_learner"
STAFF = "checkout_staff"
FORBIDDEN = """<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport"
content="width=device-width, initial-scale=1"><title>Доступ к отчёту закрыт</title><main>
<h1>Доступ к отчёту закрыт</h1><p>Результаты участников видят автор и заказчик. Войдите в свой аккаунт.</p>
<p><a href="/staff">Войти</a></p><p><a href="/">Вернуться в тренажёр</a></p></main></html>"""


def login_token(db, token):
    row = db.execute("SELECT account FROM staff_sessions WHERE token=? AND expires>?",
                     (storage.token_hash(token), int(time.time()))).fetchone()
    return row["account"] if row is not None else None


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        # Keep terminal output for request failures, without request bodies or cookies.
        if len(args) > 1 and str(args[1]).startswith("5"):
            super().log_message(fmt, *args)

    def send(self, status, content, kind, extra=()):
        body = content.encode() if isinstance(content, str) else content
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
        for key, value in extra:
            self.send_header(key, value)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def json(self, status, obj, extra=()):
        self.send(status, json.dumps(obj, ensure_ascii=False), "application/json; charset=utf-8", extra)

    def read_cookies(self):
        jar = cookies.SimpleCookie()
        try:
            jar.load(self.headers.get("Cookie", ""))
        except cookies.CookieError:
            pass
        return {key: value.value for key, value in jar.items()}

    def cookie(self, name, token, lifetime):
        return ("Set-Cookie", f"{name}={token}; Path=/; HttpOnly; SameSite=Strict; Max-Age={lifetime}")

    def learner_cookie(self):
        # A browser-local profile selects a cookie, never a learner record.
        # Knowing the profile number alone cannot grant access from another device.
        profile = self.headers.get("X-Study-Profile", "")
        if not profile:
            return LEARNER
        if not re.fullmatch(r"[a-f0-9]{24}", profile):
            raise storage.RequestError(400, "Заново откройте учебный профиль.")
        return LEARNER + "_" + profile

    def check_origin(self):
        port = self.server.server_port
        allowed = {f"127.0.0.1:{port}", f"localhost:{port}"}
        if port == 80:
            allowed.update(("127.0.0.1", "localhost"))
        host = self.headers.get("Host", "").lower()
        if host not in allowed:
            raise storage.RequestError(403, "Откройте тренажёр по адресу, который сервер показал при запуске.")
        origin = self.headers.get("Origin")
        if self.command == "POST" and origin and origin != "http://" + host:
            raise storage.RequestError(403, "Вернитесь во вкладку тренажёра и повторите действие.")

    def get_body(self):
        if self.headers.get_content_type() != "application/json":
            raise storage.RequestError(415, "Передайте данные в формате JSON.")
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            raise storage.RequestError(400, "Укажите длину запроса в байтах.")
        if not 0 < length <= 16384:
            raise storage.RequestError(400, "Размер запроса должен быть от 1 до 16 384 байт.")
        try:
            result = json.loads(self.rfile.read(length))
        except (ValueError, UnicodeDecodeError):
            raise storage.RequestError(400, "Проверьте синтаксис JSON.")
        if not isinstance(result, dict):
            raise storage.RequestError(400, "Передайте данные одним объектом JSON.")
        return result

    def serve_asset(self, name):
        path = STATIC / name
        if not path.is_file():
            raise storage.RequestError(404, "Файл не найден.")
        kind = mimetypes.guess_type(name)[0] or "application/octet-stream"
        self.send(200, path.read_bytes(), kind if kind.startswith("image/") else kind + "; charset=utf-8")

    def get(self):
        route = urlsplit(self.path).path
        if route in ("/", "/staff"):
            self.serve_asset("index.html")
            return
        if route == "/example-report.json":
            self.send(200, (ROOT / "docs" / "example-report.json").read_bytes(), "application/json; charset=utf-8")
            return
        assets = {"dashboard.js", "fluid-ui.js", "fluid-ui.css", "fluid-licenses.txt", "app.js", "styles.css", "agentation.js", "navigation.js", "reflection.css", "reflection.js",
                  "cashier-scene.webp", "admin-scene.webp", "register.js", "register.css",
                  "onest-cyrillic.woff2", "onest-latin.woff2", "onest-license.txt", "goods.webp", "customers.webp",
                  "dashboard.css", "student.css", "student.js", "shift.css", "shift.js", "welcome.webp"}
        if route.removeprefix("/") in assets or route.removeprefix("/static/") in assets:
            self.serve_asset(route.rsplit("/", 1)[1])
            return
        if route not in ("/report", "/api/state", "/api/history", "/api/report"):
            raise storage.RequestError(404, "Страница не найдена.")
        jar = self.read_cookies()
        with closing(storage.connect(self.server.db_path)) as db:
            db.execute("BEGIN")
            if route == "/api/state":
                self.json(200, storage.state_view(db, storage.lookup(db, jar.get(self.learner_cookie(), ""))))
                return
            if route == "/api/history":
                self.json(200, storage.history_view(db, storage.lookup(db, jar.get(self.learner_cookie(), ""))))
                return
            account = login_token(db, jar.get(STAFF, ""))
            if not account:
                if route == "/report":
                    self.send(403, FORBIDDEN, "text/html; charset=utf-8")
                    return
                raise storage.RequestError(403, "Доступ к отчёту закрыт.")
            if route == "/report":
                self.serve_asset("index.html")
            else:
                self.json(200, storage.report(db, account))

    def post(self):
        route = urlsplit(self.path).path
        allowed = {"start", "action", "retry", "next", "module-rating", "survey", "reset", "login", "logout", "practice"}
        name = route.removeprefix("/api/")
        if route != "/api/" + name or name not in allowed:
            raise storage.RequestError(404, "Страница не найдена.")
        payload = self.get_body()
        jar = self.read_cookies()
        profile_cookie = self.learner_cookie()
        learner_token, staff_token = jar.get(profile_cookie, ""), jar.get(STAFF, "")
        headers = []
        with closing(storage.connect(self.server.db_path)) as db, db:
            db.execute("BEGIN IMMEDIATE")
            if name == "practice":
                storage.record_practice(db, payload)
                result = {"ok": True}
            elif name == "login":
                account, password = payload.get("account"), payload.get("password")
                if not isinstance(account, str) or not isinstance(password, str):
                    raise storage.RequestError(400, "Выберите аккаунт и введите пароль.")
                expected = self.server.passwords.get(account, "")
                if not expected or not hmac.compare_digest(expected.encode(), password.encode()):
                    raise storage.RequestError(403, "Не удалось войти. Проверьте аккаунт и пароль.")
                token = secrets.token_urlsafe(32)
                now = int(time.time())
                db.execute("DELETE FROM staff_sessions WHERE expires<=? OR token=?", (now, storage.token_hash(staff_token)))
                db.execute("INSERT INTO staff_sessions VALUES (?,?,?)", (storage.token_hash(token), account, now + 28800))
                headers.append(self.cookie(STAFF, token, 28800))
                result = {"account": account}
            elif name == "logout":
                db.execute("DELETE FROM staff_sessions WHERE token=?", (storage.token_hash(staff_token),))
                headers.append(self.cookie(STAFF, "", 0))
                result = {"ok": True}
            elif name == "reset":
                if learner_token:
                    # Invalidate the detached session, preserving its anonymized results.
                    db.execute("UPDATE learners SET session=? WHERE session=?",
                               (storage.token_hash(secrets.token_urlsafe(32)), storage.token_hash(learner_token)))
                headers.append(self.cookie(profile_cookie, "", 0))
                result = storage.state_view(db, None)
            else:
                learner = storage.lookup(db, learner_token)
                if name == "start":
                    created = storage.start(db, learner, payload.get("role"))
                    if created:
                        learner_token = created
                        headers.append(self.cookie(profile_cookie, created, 30*24*3600))
                else:
                    storage.update(db, learner, name, payload)
                result = storage.state_view(db, storage.lookup(db, learner_token))
        self.json(200, result, headers)

    def handle_route(self, fn):
        try:
            self.check_origin()
            fn()
        except storage.RequestError as exc:
            self.json(exc.status, {"error": str(exc)})
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_GET(self):
        self.handle_route(self.get)

    def do_HEAD(self):
        self.handle_route(self.get)

    def do_POST(self):
        self.handle_route(self.post)


def main():
    parser = argparse.ArgumentParser(description="Сервер локального прототипа")
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--data-dir", type=Path, default=Path.home() / ".local/share/checkout-wireframes")
    args = parser.parse_args()
    directory = args.data_dir.expanduser().resolve()
    if directory == ROOT or ROOT in directory.parents:
        parser.error("--data-dir должен находиться вне репозитория")
    os.umask(0o077)
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    access = directory / "access.txt"
    if not access.exists():
        # A concurrent startup only sees the complete credentials file.
        with tempfile.NamedTemporaryFile(mode="w", dir=directory, delete=False, encoding="utf-8") as file:
            staging = Path(file.name)
            json.dump({account: secrets.token_urlsafe(18) for account in ("author", "customer")}, file, indent=2)
            file.write("\n")
        try:
            os.link(staging, access)
        except FileExistsError:
            pass
        finally:
            staging.unlink()
    passwords = json.loads(access.read_text(encoding="utf-8"))
    db_path = directory / "trainer.sqlite3"
    with closing(storage.connect(db_path)) as db:
        storage.initialize(db)
    with ThreadingHTTPServer(("127.0.0.1", args.port), Handler) as server:
        server.db_path = db_path
        server.passwords = passwords
        print(f"http://127.0.0.1:{server.server_port}/", flush=True)
        print(f"Доступ к отчёту: {access}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
