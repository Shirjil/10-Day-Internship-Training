import unittest

import pandas as pd

from clean import RANGES, RAW, clean


class CleanTests(unittest.TestCase):
    def setUp(self):
        self.df, self.report = clean(pd.read_csv(RAW))

    def test_no_missing_or_invalid_values(self):
        self.assertFalse(self.df.isna().any().any())
        for column, (low, high) in RANGES.items():
            self.assertTrue(self.df[column].between(low, high).all(), column)
        self.assertEqual(set(self.df["location"]), {"Bus Stand", "Market", "Park", "Railway Station"})

    def test_counts(self):
        self.assertEqual(self.report["duplicates_removed"], 4)
        self.assertEqual(self.report["rows_dropped_no_id_location_or_date"], 2)
        self.assertEqual((self.report["rows_in"], self.report["rows_out"]), (204, 198))

    def test_extreme_values_flagged_not_removed(self):
        self.assertIn(5000, self.df.loc[self.df["footfall_outlier"], "footfall"].values)


if __name__ == "__main__":
    unittest.main()
