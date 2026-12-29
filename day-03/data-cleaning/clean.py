"""Clean the raw CSV and write a data-quality report."""
import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "dataset" / "facility_inspections.csv"
# Valid (minimum, maximum) for each numeric column
RANGES = {"cleanliness_score": (0, 10), "odor_score": (0, 10), "waste_level": (0, 100),
          "footfall": (0, np.inf), "complaints": (0, np.inf)}


def clean(raw):
    df = raw.copy()
    report = {"rows_in": len(df), "missing": df.isna().sum().to_dict(), "invalid": {}}
    df["location"] = df["location"].str.strip().str.title()
    water = df["water_availability"].str.strip().str.title()
    report["invalid"]["water_availability"] = int((water.notna() & ~water.isin(["Yes", "No"])).sum())
    df["water_availability"] = water.where(water.isin(["Yes", "No"]), "Unknown")

    before = len(df)
    df = df.drop_duplicates()
    report["duplicates_removed"] = before - len(df)

    dates = pd.to_datetime(df["inspection_date"], format="%Y-%m-%d", errors="coerce")
    report["invalid"]["inspection_date"] = int((dates.isna() & df["inspection_date"].notna()).sum())
    df["inspection_date"] = dates
    before = len(df)
    df = df.dropna(subset=["facility_id", "location", "inspection_date"]).copy()
    report["rows_dropped_no_id_location_or_date"] = before - len(df)

    for column, (low, high) in RANGES.items():
        values = pd.to_numeric(df[column], errors="coerce")
        bad = (values.notna() & ~values.between(low, high)) | (values.isna() & df[column].notna())
        report["invalid"][column] = int(bad.sum())
        values = values.mask(bad)
        df[column] = values.fillna(values.median())  # median resists extreme values

    # Outliers (1.5 x IQR rule) are flagged and kept: a busy day can be real
    report["outliers"] = {}
    for column in RANGES:
        q1, q3 = df[column].quantile([0.25, 0.75])
        outside = (df[column] < q1 - 1.5 * (q3 - q1)) | (df[column] > q3 + 1.5 * (q3 - q1))
        df[f"{column}_outlier"] = outside
        report["outliers"][column] = int(outside.sum())
    report["rows_out"] = len(df)
    return df.sort_values(["inspection_date", "facility_id"]).reset_index(drop=True), report


if __name__ == "__main__":
    cleaned, report = clean(pd.read_csv(RAW))
    cleaned.to_csv(ROOT / "data-cleaning" / "cleaned_inspections.csv", index=False)
    (ROOT / "data-cleaning" / "quality_report.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))
