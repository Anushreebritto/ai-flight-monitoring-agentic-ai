import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# -----------------------------------
# Load Dataset
# -----------------------------------

df = pd.read_csv("telemetry_dataset.csv")

print("\nDataset Loaded Successfully")
print(df.head())

# -----------------------------------
# Features
# -----------------------------------

X = df[
    [
        "altitude",
        "velocity",
        "fuel",
        "temperature",
        "battery"
    ]
]

# -----------------------------------
# Target
# -----------------------------------

y = df["status"]

# -----------------------------------
# Train Test Split
# -----------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# -----------------------------------
# Random Forest Model
# -----------------------------------

model = RandomForestClassifier(
    n_estimators=100,
    max_depth=10,
    min_samples_split=10,
    min_samples_leaf=5,
    random_state=42,
    class_weight="balanced"
)

# -----------------------------------
# Train
# -----------------------------------

print("\nTraining Model...\n")

model.fit(X_train, y_train)

# -----------------------------------
# Predict
# -----------------------------------

predictions = model.predict(X_test)

# -----------------------------------
# Accuracy
# -----------------------------------

accuracy = accuracy_score(y_test, predictions)

print("=" * 50)
print("MODEL ACCURACY")
print("=" * 50)

print(f"{accuracy * 100:.2f}%")

# -----------------------------------
# Classification Report
# -----------------------------------

print("\nClassification Report\n")

print(classification_report(y_test, predictions))

# -----------------------------------
# Confusion Matrix
# -----------------------------------

print("\nConfusion Matrix\n")

print(confusion_matrix(y_test, predictions))

# -----------------------------------
# Save Model
# -----------------------------------

joblib.dump(model, "flight_model.pkl")

print("\nModel Saved Successfully!")