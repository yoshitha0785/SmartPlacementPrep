"""
Train Placement Performance & Readiness Model
Trains a Random Forest Regressor and Classifier for student placement probability scoring.
Saves model to ai/models/performance_model.pkl.
"""

import os
import pickle
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.preprocessing import LabelEncoder


def train_performance_model():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    data_path = os.path.join(current_dir, "..", "data", "performance.csv")
    models_dir = os.path.join(current_dir, "..", "models")
    os.makedirs(models_dir, exist_ok=True)
    model_output = os.path.join(models_dir, "performance_model.pkl")

    print(f"Loading performance dataset from: {data_path}")
    df = pd.read_csv(data_path)

    feature_cols = [
        "cgpa", "aptitude_score", "reasoning_score",
        "technical_score", "coding_score", "interview_score",
        "practice_hours", "mock_tests_count"
    ]

    X = df[feature_cols]
    y_reg = df["placement_ready_score"]
    y_clf = df["tier_prediction"]

    # Label encoder for company tier category
    le = LabelEncoder()
    y_clf_encoded = le.fit_transform(y_clf)

    # 1. Regressor for exact readiness percentage
    regressor = RandomForestRegressor(n_estimators=50, random_state=42)
    regressor.fit(X, y_reg)

    # 2. Classifier for target company tier readiness
    classifier = RandomForestClassifier(n_estimators=50, random_state=42)
    classifier.fit(X, y_clf_encoded)

    model_payload = {
        "feature_cols": feature_cols,
        "regressor": regressor,
        "classifier": classifier,
        "label_encoder": le
    }

    with open(model_output, "wb") as f:
        pickle.dump(model_payload, f)

    print(f"Successfully trained and saved performance models to {model_output}")
    return model_payload


if __name__ == "__main__":
    train_performance_model()
