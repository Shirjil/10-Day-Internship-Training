import os
import unittest

from analyze import analyze, read_records

DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")


class AnalyzeTests(unittest.TestCase):
    def test_csv(self):
        report = analyze(*read_records(os.path.join(DATA, "sales.csv")), "region", "amount")
        self.assertEqual((report["records"], report["duplicates"]), (7, 1))
        self.assertEqual(report["missing"]["amount"], 1)
        self.assertEqual(report["invalid"], {"amount": 1})
        self.assertEqual(report["numeric"]["amount"], {"average": 200, "minimum": 100, "maximum": 300})
        self.assertEqual(report["by_category"]["East"]["count"], 1)

    def test_json(self):
        report = analyze(*read_records(os.path.join(DATA, "sales.json")))
        self.assertEqual(report["records"], 3)
        self.assertEqual(report["missing"]["amount"], 1)

    def test_errors_and_empty(self):
        with self.assertRaises(ValueError):
            read_records(__file__)
        with self.assertRaises(ValueError):
            analyze(["a"], [], "a", "nope")
        self.assertEqual(analyze([], [])["records"], 0)


if __name__ == "__main__":
    unittest.main()
