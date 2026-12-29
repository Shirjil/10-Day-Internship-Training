"""Cleaning and feature engineering shared by training and prediction."""
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
RANGES = {"cleanliness_score": (0, 10), "odor_score": (0, 10), "waste_level": (0, 100),
          "complaints": (0, np.inf), "footfall": (0, np.inf), "hours_since_cleaning": (0, np.inf)}
FEATURES = list(RANGES) + ["visitors_since_cleaning"]
TARGET = "hygiene_risk"


def prepare(df):
    """Mark impossible values as missing, then add one engineered feature."""
    out = df.copy()
    for column, (low, high) in RANGES.items():
        values = pd.to_numeric(out[column], errors="coerce")
        out[column] = values.where(values.between(low, high) & np.isfinite(values))
    # Rough estimate, assuming footfall is a daily count spread evenly
    out["visitors_since_cleaning"] = out["footfall"] * out["hours_since_cleaning"] / 24
    return out


def load():
    raw = pd.read_csv(ROOT / "dataset" / "hygiene.csv").drop_duplicates()
    df = prepare(raw.dropna(subset=[TARGET]))
    return df[FEATURES], df[TARGET].astype(int)
