"""Practice: Linear Regression (MAE, MSE, RMSE) and K-Means clustering."""
import sys
from pathlib import Path

from sklearn.cluster import KMeans
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "preprocessing"))
from prepare import load  # noqa: E402

X, _ = load()
# Regression: predict a number (waste level) from two other values
data = X[["hours_since_cleaning", "footfall", "waste_level"]].dropna()
X_train, X_test, y_train, y_test = train_test_split(
    data[["hours_since_cleaning", "footfall"]], data["waste_level"], random_state=42)
predicted = LinearRegression().fit(X_train, y_train).predict(X_test)
mse = mean_squared_error(y_test, predicted)
print(f"MAE {mean_absolute_error(y_test, predicted):.2f}  MSE {mse:.2f}  RMSE {mse ** 0.5:.2f}")

# Unsupervised: group similar inspections without using any label
scaled = make_pipeline(SimpleImputer(strategy="median"), StandardScaler()).fit_transform(X)
labels = KMeans(n_clusters=3, n_init=10, random_state=42).fit_predict(scaled)
print(X.assign(cluster=labels).groupby("cluster").mean().round(1).T)
