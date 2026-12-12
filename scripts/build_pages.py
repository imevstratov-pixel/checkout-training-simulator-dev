"""Build the public review site from an explicit list of publishable assets."""
import json
import shutil
import subprocess
import sys
from contextlib import closing
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import storage


def sample_report():
    """Create illustrative results in memory, without opening a participant database."""
    with closing(storage.connect(":memory:")) as db:
        storage.initialize(db)
        branches = [
            ("Лесная", ["pass", "retry", "open", "pass", "miss"]),
            ("Центральная", ["pass", "pass", "retry", "pass", "pass"]),
            ("Вокзальная", ["retry", "miss", "open", "pass", "pass"]),
        ]
        stores = {}
        for store_index, (name, profiles) in enumerate(branches, 1):
            for number, profile in enumerate(profiles, 1):
                token = storage.start(db, None, "cashier")
                code = f"К-{store_index}{number:02d}"
                stores[code] = name
                db.execute("UPDATE learners SET code=? WHERE id=?", (code, storage.lookup(db, token)["id"]))

                def record(route, **payload):
                    storage.update(db, storage.lookup(db, token), route, payload)

                def purchase(*actions):
                    for choice in actions:
                        record("action", id=choice)

                if profile in ("open", "retry"):
                    purchase("hint")
                purchase("scan:rice", "dec:rice", "pay")
                record("module-rating", score=3 + number % 3)
                record("next")
                if profile == "retry":
                    purchase("scan:coffee", "scan:coffee", "scan:bread", "pay")
                    record("retry")
                purchase("scan:coffee", "scan:coffee", "scan:bread", "dec:coffee", "pay")
                record("module-rating", score=3 + (number + 1) % 3)
                record("next")
                if profile == "open":
                    continue
                purchase("scan:yogurt", "scan:yogurt", "scan:milk")
                if profile != "miss":
                    purchase("scan:milk")
                purchase("pay")
                record("module-rating", score=3 if profile == "miss" else 5)
                record("next")
                record("survey", nps={"miss": 6, "pass": 9, "retry": 8}[profile])
        data = storage.report(db, "author")
        # Only synthetic inputs needed for the public visualisation leave memory.
        return {key: data[key] for key in ("attempts", "feedbackMetrics")} | {"stores": stores}


def build():
    dest = ROOT / "docs"
    dest.mkdir(exist_ok=True)
    for name in ("app.js", "styles.css", "dashboard.js", "fluid-ui.js", "fluid-ui.css", "fluid-licenses.txt", "agentation.js", "navigation.js", "reflection.css",
                 "reflection.js", "cashier-scene.webp", "admin-scene.webp", "register.js", "register.css",
                 "onest-cyrillic.woff2", "onest-latin.woff2", "onest-license.txt", "goods.webp", "customers.webp",
                 "dashboard.css", "student.css", "student.js", "shift.css", "shift.js", "welcome.webp"):
        shutil.copyfile(ROOT / "static" / name, dest / name)
    shutil.copyfile(ROOT / "pages" / "learner.js", dest / "learner.js")
    with (dest / "cases-data.js").open("wb") as target:
        subprocess.run([sys.executable, "-B", str(ROOT / "scripts" / "export_cases.py")],
                       stdout=target, check=True)
    template = (ROOT / "static" / "index.html").read_text(encoding="utf-8")
    page = (template.replace('<html lang="ru">', '<html lang="ru" data-pages>')
            .replace('href="/styles.css"', 'href="./styles.css"')
            .replace('href="/reflection.css"', 'href="./reflection.css"')
            .replace('src="/reflection.js"', 'src="./reflection.js"')
            .replace('src="/navigation.js"', 'src="./navigation.js"')
            .replace('href="/" class="brand"', 'href="./" class="brand"')
            .replace('<script defer src="/app.js"></script>',
                     '<script defer src="./cases-data.js"></script>\n'
                     '  <script defer src="./learner.js"></script>\n'
                     '  <script defer src="./app.js"></script>'))
    (dest / "index.html").write_text(page, encoding="utf-8")
    (dest / "example-report.json").write_text(
        json.dumps(sample_report(), ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    (dest / ".nojekyll").touch()


if __name__ == "__main__":
    build()
