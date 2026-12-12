"""Regression cases for payment, optional feedback, retries and legacy survey rows."""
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

    def finish_purchase(self, update, product):
        update("action", {"id": "scan:" + product})
        update("action", {"id": "pay"})

    def test_scan_and_payment_are_applied_once(self):
        token, do = self.start()

        def current():
            return storage.state_view(self.db, storage.lookup(self.db, token))

        initial = current()
        self.assertEqual(initial["case"]["total"], 0)
        with self.assertRaises(storage.RequestError):
            do("action", {"id": "pay"})
        scan = {"id": "scan:rice", "revision": initial["revision"]}
        do("action", scan)
        with self.assertRaises(storage.RequestError):
            do("action", scan)
        read = current()
        self.assertEqual(read["case"]["total"], 180)
        self.assertEqual(read["case"]["belt"], [])
        self.assertEqual(read["case"]["scanResult"]["added"], 2)
        do("action", {"id": "dec:rice"})
        payment = {"id": "pay", "revision": current()["revision"]}
        do("action", payment)
        with self.assertRaises(storage.RequestError):
            do("action", payment)
        self.assertTrue(current()["case"]["outcome"]["success"])
        self.assertEqual([event["action"] for event in self.db.execute(
            "SELECT action FROM events ORDER BY id"
        )], ["start", "scan:rice", "dec:rice", "pay"])

    def test_correct_amount_does_not_skip_second_pack(self):
        token, do = self.start()
        self.finish_purchase(do, "rice")
        do("next", {})
        for action in ("scan:bread", "scan:coffee", "inc:coffee", "pay"):
            do("action", {"id": action})
        case = storage.state_view(self.db, storage.lookup(self.db, token))["case"]
        self.assertEqual(case["total"], 734)
        self.assertEqual([(row["id"], row["qty"]) for row in case["belt"]], [("coffee", 1)])
        self.assertFalse(case["outcome"]["success"])

    def test_practice_results_are_anonymous_idempotent_and_not_assessed(self):
        entry = dict(attemptId="2-4-7-8", id="cash", success=False, hintUsed=True)
        storage.record_practice(self.db, entry)
        storage.record_practice(self.db, entry)
        storage.record_practice(self.db, {**entry, "attemptId": "2-4-7-9", "success": True, "hintUsed": False})
        for invalid in [{"attemptId":""}, {"id":"unknown"}, {"success":"true"}, {"hintUsed":1}]:
            with self.assertRaises(storage.RequestError):
                storage.record_practice(self.db, {**entry, **invalid})
        for account in ["author", "customer"]:
            report = storage.report(self.db, account)
            self.assertEqual(report["practice"], [dict(mission="cash", attempts=2, correct=1, hints=1)])
            self.assertEqual(report["attempts"], [])
            self.assertTrue(all(not row["started"] for row in report["roles"]))

    def test_module_ratings_and_final_answers(self):
        token, do = self.start()
        with self.assertRaises(storage.RequestError):
            do("module-rating", {"score": 5})
        self.finish_purchase(do, "rice")
        do("module-rating", {"score": 5})
        do("retry", {})
        self.finish_purchase(do, "rice")
        do("module-rating", {"score": 4})
        with self.assertRaises(storage.RequestError):
            do("module-rating", {"score": True})
        self.assertEqual(storage.state_view(self.db,storage.lookup(self.db,token))["moduleRatings"], {"0":4})
        do("next", {})
        self.finish_purchase(do, "bread")
        do("next", {})
        self.finish_purchase(do, "yogurt")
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
            for product in ("rice", "bread", "yogurt"):
                self.finish_purchase(do, product)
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
