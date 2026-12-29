"""Practice: NumPy and Pandas basics."""
import numpy as np
import pandas as pd

a = np.array([[1, 2, 3], [4, 5, 6]])
print("dimensions", a.ndim, "shape", a.shape)
print("index", a[1, 2], "slice", a[:, 1:].tolist())
print("maths", (a * 2).tolist())
print("sum", a.sum(), "column means", a.mean(axis=0).tolist())

s = pd.Series([3, 1, 2], name="complaints")          # one column
df = pd.DataFrame({"place": ["Park", "Market", "Park"], "complaints": s})  # a table
print(df[df["complaints"] > 1])                      # filtering
print(df.sort_values("complaints"))                  # sorting
print(df.groupby("place")["complaints"].agg(["sum", "mean"]))  # grouping
print(df.assign(high=df["complaints"] >= 2))         # transformation
