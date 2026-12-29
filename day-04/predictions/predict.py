"""Predict risk. Run: python predictions/predict.py [input.csv]  (train first)"""
import sys
from pathlib import Path

import joblib
import pandas as pd

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "preprocessing"))
from prepare import FEATURES, RANGES, prepare  # noqa: E402


def predict(model, frame):
    missing = [c for c in RANGES if c not in frame.columns]
    if missing or frame.empty:
        raise ValueError(f"input needs rows and these columns; missing: {missing}")
    ready = prepare(frame)
    if ready[list(RANGES)].isna().any().any():
        raise ValueError("input has empty or out-of-range values")
    probability = model.predict_proba(ready[FEATURES])[:, 1]
    return frame.assign(risk_probability=probability.round(3),
                        prediction=["High" if p >= 0.5 else "Low" for p in probability])


if __name__ == "__main__":
    model_path = HERE.parent / "models" / "best_model.joblib"
    if not model_path.exists():
        sys.exit("Model not found. Run: python models/train.py")
    try:
        path = sys.argv[1] if len(sys.argv) > 1 else HERE / "sample_input.csv"
        result = predict(joblib.load(model_path), pd.read_csv(path))
    except (OSError, ValueError) as error:
        sys.exit(f"Error: {error}")
    result.to_csv(HERE / "predictions.csv", index=False)
    print(result.to_string(index=False))
