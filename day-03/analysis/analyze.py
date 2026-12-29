"""Key statistics and insights from the cleaned data (run clean.py first)."""
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent

df = pd.read_csv(ROOT / "data-cleaning" / "cleaned_inspections.csv")
numeric = ["cleanliness_score", "odor_score", "waste_level", "footfall", "complaints"]
stats = df[numeric].agg(["mean", "median", "min", "max", "std"]).round(2)
by_place = df.groupby("location")[numeric].mean().round(2)
by_water = df.groupby("water_availability")["complaints"].agg(["count", "mean"]).round(2)
corr = df[numeric].corr().round(2)

for title, table in [("Statistics", stats), ("Mean by location", by_place),
                     ("Complaints by water availability", by_water), ("Correlation", corr)]:
    print(f"\n{title}\n{table.to_string()}")
stats.to_csv(ROOT / "analysis" / "statistics.csv")
by_place.to_csv(ROOT / "analysis" / "by_location.csv")
