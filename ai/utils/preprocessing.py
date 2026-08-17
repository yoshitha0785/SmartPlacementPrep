"""
AI Preprocessing Utilities
Feature normalization, encoding, and data extraction for placement preparation models.
"""

import numpy as np
import pandas as pd
from typing import Dict, List, Any, Tuple


def normalize_scores(scores: Dict[str, float]) -> Dict[str, float]:
    """Ensure all category scores are bounded within [0.0, 100.0]."""
    normalized = {}
    for cat, score in scores.items():
        try:
            val = float(score)
            normalized[cat] = max(0.0, min(100.0, val))
        except (ValueError, TypeError):
            normalized[cat] = 0.0
    return normalized


def extract_student_features(profile_data: Dict[str, Any], performance_data: Dict[str, Any]) -> np.ndarray:
    """
    Extracts numerical feature vector for placement readiness predictor.
    Features: [cgpa, aptitude_score, reasoning_score, technical_score, coding_score, interview_score, practice_hours, mock_tests_count]
    """
    cgpa = float(profile_data.get("cgpa", 7.0))
    aptitude = float(performance_data.get("aptitude_score", 50.0))
    reasoning = float(performance_data.get("reasoning_score", 50.0))
    technical = float(performance_data.get("technical_score", 50.0))
    coding = float(performance_data.get("coding_score", 50.0))
    interview = float(performance_data.get("interview_score", 50.0))
    practice_hours = float(performance_data.get("practice_hours", 10.0))
    mock_tests_count = float(performance_data.get("mock_tests_count", 3.0))

    return np.array([[
        cgpa, aptitude, reasoning, technical, coding, interview, practice_hours, mock_tests_count
    ]])


def calculate_topic_weights(error_counts: Dict[str, int], total_attempts: Dict[str, int]) -> Dict[str, float]:
    """
    Calculates error rate / weakness score per topic.
    Returns score between 0.0 (perfect mastery) and 1.0 (severe weakness).
    """
    weights = {}
    for topic, errors in error_counts.items():
        attempts = total_attempts.get(topic, 0)
        if attempts > 0:
            weights[topic] = round(errors / attempts, 3)
        else:
            weights[topic] = 0.5  # Unattempted default prior
    return weights
