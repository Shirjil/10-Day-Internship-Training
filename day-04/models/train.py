"""EDA, compare three classifiers, evaluate the best one on unseen test data."""
import json
import sys
from pathlib import Path

import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.inspection import permutation_importance
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (accuracy_score, confusion_matrix, f1_score,
                             precision_score, recall_score)
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "preprocessing"))
from prepare import FEATURES, ROOT, load  # noqa: E402

MODEL_PATH = ROOT / "models" / "best_model.joblib"


def train():
    X, y = load()
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, stratify=y, random_state=42)
    candidates = {
        "Logistic Regression": LogisticRegression(max_iter=1000),
        "Decision Tree": DecisionTreeClassifier(max_depth=5, random_state=42),
        "Random Forest": RandomForestClassifier(n_estimators=200, max_depth=8, random_state=42),
    }
    # The pipeline learns medians and scaling from training folds only (no leakage)
    pipes = {name: make_pipeline(SimpleImputer(strategy="median"), StandardScaler(), model)
             for name, model in candidates.items()}
    # Cross-validation on the training data is the validation step
    cv = {name: cross_val_score(p, X_train, y_train, cv=5, scoring="f1").mean()
          for name, p in pipes.items()}
    best = max(cv, key=cv.get)
    model = pipes[best].fit(X_train, y_train)
    predicted = model.predict(X_test)
    importance = permutation_importance(model, X_test, y_test, scoring="f1",
                                        n_repeats=10, random_state=42).importances_mean
    report = {
        "validation_f1": {k: round(v, 3) for k, v in cv.items()},
        "selected_model": best,
        "train_f1": round(f1_score(y_train, model.predict(X_train)), 3),
        "test": {"accuracy": round(accuracy_score(y_test, predicted), 3),
                 "precision": round(precision_score(y_test, predicted), 3),
                 "recall": round(recall_score(y_test, predicted), 3),
                 "f1": round(f1_score(y_test, predicted), 3)},
        "confusion_matrix [[TN, FP], [FN, TP]]": confusion_matrix(y_test, predicted).tolist(),
        "always_low_accuracy": round(float((y_test == 0).mean()), 3),
        "feature_importance": {f: round(float(v), 3) for f, v in
                               sorted(zip(FEATURES, importance), key=lambda p: -p[1])},
    }
    return model, report, X, y


if __name__ == "__main__":
    model, report, X, y = train()
    eda = X.assign(hygiene_risk=y).groupby("hygiene_risk").mean().round(2)
    eda.to_csv(ROOT / "evaluation" / "eda_by_risk.csv")
    (ROOT / "evaluation" / "metrics.json").write_text(json.dumps(report, indent=2))
    joblib.dump(model, MODEL_PATH)
    print(eda.T, "\n", json.dumps(report, indent=2))
