"""Regression cases for optional feedback, repeat attempts and legacy survey rows."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import storage


class ReflectionTest(unittest.TestCase):
    def setUp(self):
        self.db = storage.connect(":memory:")
        self.addCleanup(self.db.close)
        storage.initialize(self.db)

    def start(self):
        token = storage.start(self.db, None, "cashier")
        def update(route, payload):
            return storage.update(self.db, storage.lookup(self.db, token), route, payload)
        return token, update

    def test_module_ratings_and_final_answers(self):
        token, do = self.start()
        with self.assertRaises(storage.RequestError):
            do("module-rating", {"score": 5})
        do("action", {"id": "pay"})
        do("module-rating", {"score": 5})
        do("retry", {})
        do("action", {"id": "pay"})
        do("module-rating", {"score": 4})
        with self.assertRaises(storage.RequestError):
            do("module-rating", {"score": True})
        self.assertEqual(storage.state_view(self.db,storage.lookup(self.db,token))["moduleRatings"], {"0":4})
        do("next", {})
        do("action", {"id": "pay"})
        do("next", {})
        do("action", {"id": "pay"})
        do("next", {})
        for invalid in [{"nps":11}, {"voiceSeconds":61}, {}]:
            with self.assertRaises(storage.RequestError):
                do("survey", invalid)
        do("survey", {"nps":0, "voiceSeconds":3})
        do("survey", {"nps":10})  # A repeated request preserves the first submitted response.
        report = storage.report(self.db, "author")
        self.assertEqual(report["feedbackMetrics"], {
            "csi":[{"stage":0, "count":1, "score":75.0}], "nps":{"count":1, "score":-100.0}})
        self.assertEqual(report["surveys"][0]["voiceSeconds"], 3)
        self.assertTrue(storage.state_view(self.db,storage.lookup(self.db,token))["surveySent"])

    def test_legacy_and_balanced_nps(self):
        for n in [10, 8, 6, None]:
            token, do = self.start()
            for _stage in range(3):
                do("action", {"id":"pay"})
                do("next", {})
            if n is None:
                # A pre-existing text-only response must remain visible and not alter NPS.
                person = storage.lookup(self.db, token)
                self.db.execute("UPDATE learners SET survey=? WHERE id=?", ("Сверил чек", person["id"]))
            else:
                do("survey", {"nps":n})
        storage.initialize(self.db)
        report = storage.report(self.db, "author")
        self.assertEqual(report["feedbackMetrics"], {"csi":[], "nps":{"score":0.0, "count":3}})
        self.assertEqual(report["surveys"][0]["text"], "Сверил чек")


if __name__ == "__main__":
    unittest.main()
