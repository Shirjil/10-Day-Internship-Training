import sys
import unittest
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
for folder in ("preprocessing", "models", "predictions"):
    sys.path.insert(0, str(ROOT / folder))
from predict import predict  # noqa: E402
from prepare import FEATURES, load  # noqa: E402
from train import train  # noqa: E402


class PipelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.model, cls.report, _, _ = train()
        cls.sample = pd.read_csv(ROOT / "predictions" / "sample_input.csv")

    def test_data(self):
        X, y = load()
        self.assertEqual(list(X.columns), FEATURES)
        self.assertNotIn("hygiene_risk", X.columns)
        self.assertEqual(set(y), {0, 1})
        self.assertLessEqual(X["waste_level"].max(), 100)

    def test_beats_baseline(self):
        self.assertGreater(self.report["test"]["accuracy"], self.report["always_low_accuracy"])

    def test_predictions(self):
        result = predict(self.model, self.sample)
        self.assertEqual(list(result["prediction"][:2]), ["Low", "High"])

    def test_bad_input(self):
        for bad in (self.sample.drop(columns="footfall"), self.sample.assign(waste_level=500),
                    self.sample.iloc[0:0]):
            with self.assertRaises(ValueError):
                predict(self.model, bad)


if __name__ == "__main__":
    unittest.main()
