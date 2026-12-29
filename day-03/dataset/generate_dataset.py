"""Create SYNTHETIC inspection data with deliberate errors. Fixed seed = same file."""
from pathlib import Path

import numpy as np
import pandas as pd

rng = np.random.default_rng(42)
n = 200
facility = rng.integers(1, 21, n)
places = np.array(["Bus Stand", "Market", "Railway Station", "Park"])
location = places[(facility - 1) % 4]
footfall = rng.poisson(np.where(location == "Park", 120, 300))
waste = np.clip(20 + footfall * 0.12 + rng.normal(0, 12, n), 0, 100).round()
clean = np.clip(10 - waste / 14 + rng.normal(0, 0.9, n), 0, 10).round(1)
odor = np.clip(10 - clean + rng.normal(0, 0.9, n), 0, 10).round(1)  # higher = worse
water = np.where(rng.random(n) < 0.85, "Yes", "No")
complaints = rng.poisson(np.clip((waste - 25) / 9, 0.3, None) + (water == "No") * 2)

df = pd.DataFrame({
    "facility_id": [f"F{f:03d}" for f in facility], "location": location,
    "cleanliness_score": clean, "odor_score": odor, "waste_level": waste,
    "water_availability": water, "footfall": footfall, "complaints": complaints,
    "inspection_date": (pd.Timestamp("2026-07-01")
                        + pd.to_timedelta(rng.integers(0, 150, n), unit="D")).strftime("%Y-%m-%d"),
}).astype(object)

# Deliberate problems: (row, column, bad value)
for row, column, value in [
    (3, "cleanliness_score", None), (17, "odor_score", None), (29, "waste_level", None),
    (41, "water_availability", None), (55, "footfall", None), (63, "cleanliness_score", 15),
    (78, "odor_score", -2), (90, "waste_level", 250), (104, "complaints", -3),
    (118, "inspection_date", "2026-13-45"), (130, "facility_id", None),
    (142, "footfall", 5000), (150, "complaints", 60), (161, "location", "  market "),
    (170, "water_availability", "yes")]:
    df.loc[row, column] = value
df = pd.concat([df, df.iloc[[5, 25, 45, 65]]], ignore_index=True)  # exact duplicates
df.to_csv(Path(__file__).with_name("facility_inspections.csv"), index=False)
print(len(df), "rows written")
