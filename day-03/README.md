# Day 3: Data Analysis of Facility Inspections

## Project Overview
Generate, clean, analyse and chart facility inspection data with NumPy, Pandas and Matplotlib.

**The data is synthetic.** `generate_dataset.py` invented it, including the links between waste, cleanliness and complaints, and injected errors on purpose. The findings show the method and say nothing about real facilities.

## Problem Statement
Find missing, duplicate, invalid and unusual records, then identify which facilities need attention and why.

## Features
- Cleaning with a quality report, statistics, five charts, NumPy/Pandas practice and tests.

## Technology Stack
Python 3.10+, NumPy, Pandas, Matplotlib.

## Architecture
`dataset/` → `data-cleaning/clean.py` → cleaned CSV → `analysis/analyze.py` and `visualizations/plot.py`.

## Dataset
`facility_id, location, cleanliness_score (0-10, higher is better), odor_score (0-10, higher is worse), waste_level (%), water_availability (Yes/No), footfall, complaints, inspection_date`.

Database design and API documentation: not applicable.

## Installation
From `day-03/`:

    python3 -m venv .venv
    source .venv/bin/activate          # Windows: .venv\Scripts\activate
    python -m pip install -r requirements.txt

## Environment Variables
None.

## How to Run
    python dataset/generate_dataset.py
    python data-cleaning/clean.py
    python analysis/numpy_pandas_exercises.py
    python analysis/analyze.py
    python visualizations/plot.py
    cd data-cleaning && python -m unittest -v

## Cleaning Decisions
| Problem | Action |
|---|---|
| Exact duplicate rows (4) | removed |
| Missing ID or impossible date (2) | row dropped |
| Out-of-range number | treated as missing |
| Missing number | filled with the column median |
| Missing water value | "Unknown" |
| Extra spaces, different capitals | standardised |
| Outliers (1.5 x IQR) | flagged and kept |

204 rows in, 198 out.

## Findings
1. **Waste and cleanliness move in opposite directions** (correlation -0.76).
2. **Parks do best:** average cleanliness 7.61 against 6.05 to 6.24 elsewhere, with fewer complaints.
3. **Facilities without water get more complaints:** 6.56 against 2.77 per inspection. Without the outliers the gap is smaller (4.34 against 2.71).
4. **Outliers change the story:** Market has the most total complaints, but without the flagged outliers its average (3.38) is close to Bus Stand (3.51) and Railway Station (3.50).

Correlation does not prove that one thing causes another.

## Screenshots
![Cleanliness](visualizations/1_bar_cleanliness.png)
![Complaints](visualizations/2_bar_complaints.png)
![Waste histogram](visualizations/3_histogram_waste.png)
![Waste and cleanliness](visualizations/4_scatter_waste_cleanliness.png)
![Monthly complaints](visualizations/5_line_monthly_complaints.png)

## Challenges Faced and Solutions
- Extreme values distort averages: flag them and compare results with and without them.
- Missing values: the median is less affected by extremes than the mean.

## Future Improvements
Use real inspection data, add a notebook, compare facilities individually.
