"""
Train Recommendation Model
Trains a hybrid content-collaborative filtering pipeline using TF-IDF and Nearest Neighbors.
Saves model to ai/models/recommendation_model.pkl.
"""

import os
import pickle
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.neighbors import NearestNeighbors
from sklearn.pipeline import Pipeline


def train_recommendation_model():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    data_path = os.path.join(current_dir, "..", "data", "questions.csv")
    models_dir = os.path.join(current_dir, "..", "models")
    os.makedirs(models_dir, exist_ok=True)
    model_output = os.path.join(models_dir, "recommendation_model.pkl")

    print(f"Loading questions from: {data_path}")
    df = pd.read_csv(data_path)

    # Combine categorical and topic text features
    df["combined_features"] = (
        df["category"] + " " +
        df["topic"] + " " +
        df["difficulty"] + " " +
        df["prerequisites"].fillna("")
    )

    vectorizer = TfidfVectorizer(stop_words="english")
    tfidf_matrix = vectorizer.fit_transform(df["combined_features"])

    nn_model = NearestNeighbors(n_neighbors=min(5, len(df)), metric="cosine")
    nn_model.fit(tfidf_matrix)

    model_payload = {
        "vectorizer": vectorizer,
        "nn_model": nn_model,
        "tfidf_matrix": tfidf_matrix,
        "questions_df": df
    }

    with open(model_output, "wb") as f:
        pickle.dump(model_payload, f)

    print(f"Successfully trained and saved recommendation model to {model_output}")
    return model_payload


if __name__ == "__main__":
    train_recommendation_model()
