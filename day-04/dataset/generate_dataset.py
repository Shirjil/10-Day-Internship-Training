"""Create SYNTHETIC hygiene data (fixed seed, deliberate errors)."""
from pathlib import Path

import numpy as np
import pandas as pd

rng = np.random.default_rng(7)
n = 1000
hours = rng.uniform(0, 24, n)
footfall = rng.poisson(250, n)
waste = np.clip(15 + hours * 2 + footfall * 0.06 + rng.normal(0, 12, n), 0, 100)
clean = np.clip(9.5 - waste / 16 + rng.normal(0, 1, n), 0, 10)
odor = np.clip(10 - clean + rng.normal(0, 1, n), 0, 10)
complaints = rng.poisson(np.clip((waste - 30) / 12, 0.2, None))
score = (0.3 * (10 - clean) + 0.25 * odor + 0.03 * waste + 0.2 * complaints
         + 0.08 * hours + 0.004 * footfall + rng.normal(0, 0.8, n))
df = pd.DataFrame({
    "cleanliness_score": clean.round(1), "odor_score": odor.round(1),
    "waste_level": waste.round(), "complaints": complaints.astype(float),
    "footfall": footfall.astype(float), "hours_since_cleaning": hours.round(1),
    "hygiene_risk": (score > np.quantile(score, 0.65)).astype(int),  # 1 = high risk
})
for column in df.columns[:-1]:  # some missing values
    df.loc[rng.choice(n, 15, replace=False), column] = np.nan
df.loc[[10, 20], "waste_level"] = 300       # impossible values
df.loc[[30, 40], "cleanliness_score"] = -5
df = pd.concat([df, df.iloc[:12]], ignore_index=True)  # duplicates
df.to_csv(Path(__file__).with_name("hygiene.csv"), index=False)
print(len(df), "rows written")
