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
        examples = [
            ("cashier", [
                ["inspect", "row:rice", "minus", "pay"],
                ["inspect", "row:coffee", "minus", "pay"],
                ["inspect", "row:milk", "plus", "pay"],
            ]),
            ("admin", [
                ["bag", "counter", "row:tea", "qty:1", "procedure:refund", "say:refund"],
                ["bag", "counter", "row:juice", "qty:1", "procedure:refund", "say:refund"],
                [],
            ]),
        ]
        for number, (role, scenarios) in enumerate(examples, 1):
            token = storage.start(db, None, role)
            person = storage.lookup(db, token)
            db.execute("UPDATE learners SET code=? WHERE id=?", (f"Пример-{number}", person["id"]))
            for actions in scenarios:
                for choice in actions:
                    storage.update(db, storage.lookup(db, token), "action", {"id": choice})
                if actions:
                    storage.update(db, storage.lookup(db, token), "module-rating", {"score": 4 if role == "cashier" else 5})
                    storage.update(db, storage.lookup(db, token), "next", {})
            if role == "cashier":
                storage.update(db, storage.lookup(db, token), "survey", {"nps": 9, "text": "Я сверил количество пачек с чеком."})
        # These dates belong to the example, and stay stable between builds.
        db.execute("""UPDATE events SET time =
            strftime('%Y-%m-%dT%H:%M:%SZ', '2026-12-12 09:00:00', '+' || id || ' seconds')""")
        return storage.report(db, "author")


def build():
    dest = ROOT / "docs"
    dest.mkdir(exist_ok=True)
    for name in ("app.js", "styles.css", "agentation.js", "navigation.js", "reflection.css",
                 "reflection.js", "cashier-scene.webp", "admin-scene.webp"):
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
