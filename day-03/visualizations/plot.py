"""Create five charts as PNG files."""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")  # save to files; no window needed
import matplotlib.pyplot as plt
import pandas as pd

HERE = Path(__file__).resolve().parent
df = pd.read_csv(HERE.parent / "data-cleaning" / "cleaned_inspections.csv",
                 parse_dates=["inspection_date"])


def save(name, title, xlabel, ylabel):
    plt.title(title)
    plt.xlabel(xlabel)
    plt.ylabel(ylabel)
    plt.tight_layout()
    plt.savefig(HERE / name, dpi=120)
    plt.close()


df.groupby("location")["cleanliness_score"].mean().plot.bar(rot=0, figsize=(7, 4))
save("1_bar_cleanliness.png", "Average cleanliness by location", "Location", "Score (0-10)")
df.groupby("location")["complaints"].sum().plot.bar(rot=0, figsize=(7, 4), color="tab:orange")
save("2_bar_complaints.png", "Total complaints by location", "Location", "Complaints")
plt.figure(figsize=(7, 4))
plt.hist(df["waste_level"], bins=15, edgecolor="white")
save("3_histogram_waste.png", "Distribution of waste level", "Waste level (%)", "Inspections")
plt.figure(figsize=(7, 4))
plt.scatter(df["waste_level"], df["cleanliness_score"], alpha=0.6)
save("4_scatter_waste_cleanliness.png", "Waste level vs cleanliness", "Waste level (%)", "Cleanliness (0-10)")
monthly = df.groupby(df["inspection_date"].dt.strftime("%Y-%m"))["complaints"].mean()
plt.figure(figsize=(7, 4))
plt.plot(monthly.index, monthly.values, marker="o")
plt.ylim(bottom=0)
save("5_line_monthly_complaints.png", "Average complaints per inspection by month", "Month", "Complaints")
print("5 charts saved")
