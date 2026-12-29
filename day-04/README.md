# Day 4: Facility Hygiene Risk Prediction

## Project Overview
Predict whether a facility has a High or Low hygiene risk.

**The data is synthetic.** The risk label comes from a formula plus random noise written in `generate_dataset.py`. The scores show that the workflow works, not how it would perform on real facilities.

## Problem Statement
Flag facilities that are likely to need cleaning, using inspection readings.

## Features
Inputs: cleanliness_score, odor_score, waste_level, complaints, footfall, hours_since_cleaning. Engineered: visitors_since_cleaning (footfall x hours / 24).

## Technology Stack
Python, Pandas, NumPy, scikit-learn, joblib.

## Architecture
dataset → `preprocessing/` (remove duplicates, mark bad values) → EDA → train/test split (80/20) → `models/` (fill medians, scale, train) → `evaluation/` → `predictions/`.

Database design and API documentation: not applicable.

## Installation
From `day-04/`:

    python3 -m venv .venv
    source .venv/bin/activate          # Windows: .venv\Scripts\activate
    python -m pip install -r requirements.txt

## Environment Variables
None.

## How to Run
    python dataset/generate_dataset.py
    python models/train.py
    python models/other_algorithms.py
    python predictions/predict.py
    cd evaluation && python -m unittest -v

Screenshots: not applicable (terminal output).

## Selected Model and Performance
| Model | Validation F1 (5-fold) |
|---|---|
| Logistic Regression (selected) | 0.837 |
| Random Forest | 0.835 |
| Decision Tree | 0.819 |

The first two are practically tied. Logistic Regression is also simpler to explain.

Test set (200 rows): accuracy 0.855, precision 0.797, recall 0.786, F1 0.791. Confusion matrix: 116 true Low, 14 false alarms, 15 missed High, 55 true High. Always answering "Low" would score 0.65 accuracy.

Most useful features on the test set: waste level, cleanliness, complaints.

## Concepts
- **AI, ML, Deep Learning:** AI is the broad goal; ML learns from data; deep learning is ML with many-layer neural networks.
- **Supervised / unsupervised:** with labels (this classifier) / without (K-Means).
- **Classification / regression:** predicts a category / a number.
- **Features / label:** inputs / the answer to predict.
- **Train, validation, test:** learn / choose the model / check once at the end.
- **Overfitting / underfitting:** memorising the training data / too simple to learn the pattern.
- **Bias / variance:** error from simple assumptions / sensitivity to the particular training data.
- **Data leakage:** test information reaching training. Here medians and scaling are fitted inside the pipeline.
- **Feature engineering / selection:** creating features / keeping the useful ones.
- **Precision / recall:** how many High alarms were right / how many real High cases were found.

## Challenges Faced and Solutions
- Missing and impossible values: marked as missing, then filled with training medians.
- Leakage risk: one pipeline handles preparation and the model.

## Future Improvements
Use real data, lower the 0.5 threshold if missed High cases cost more than false alarms (choose it on validation data), drop weak features, serve predictions through an API.
