"""
AI Performance Analysis Service
Calculates real-time placement readiness score and performance trends.
"""

import os
import pickle
import numpy as np
from typing import Dict, Any


class PerformanceAnalysisService:
    def __init__(self):
        self.model_path = os.path.join(os.path.dirname(__file__), "..", "models", "performance_model.pkl")
        self.model_payload = None
        self._load_model()

    def _load_model(self):
        if os.path.exists(self.model_path):
            try:
                with open(self.model_path, "rb") as f:
                    self.model_payload = pickle.load(f)
            except Exception as e:
                print(f"Warning: Failed to load performance model: {e}")
                self.model_payload = None

    def calculate_readiness(self, cgpa: float, scores: Dict[str, float], practice_hours: float = 10.0, mock_tests: int = 5) -> Dict[str, Any]:
        """
        Uses trained model or statistical weighted scoring to determine placement readiness %.
        """
        apt = float(scores.get("aptitude", 50.0))
        reason = float(scores.get("reasoning", 50.0))
        tech = float(scores.get("technical", 50.0))
        code = float(scores.get("coding", 50.0))
        interview = float(scores.get("interview", 50.0))

        if self.model_payload:
            try:
                features = np.array([[
                    float(cgpa), apt, reason, tech, code, interview, float(practice_hours), float(mock_tests)
                ]])
                regressor = self.model_payload["regressor"]
                classifier = self.model_payload["classifier"]
                le = self.model_payload["label_encoder"]

                predicted_score = float(regressor.predict(features)[0])
                predicted_tier_idx = int(classifier.predict(features)[0])
                predicted_tier = str(le.inverse_transform([predicted_tier_idx])[0])

                return {
                    "readiness_score": round(max(0.0, min(100.0, predicted_score)), 1),
                    "predicted_tier": predicted_tier,
                    "confidence": 0.88,
                    "model_source": "RandomForestML"
                }
            except Exception as e:
                print(f"Inference error: {e}, falling back to weighted heuristic")

        # Robust weighted fallback formula
        # Weights: Coding (30%), Technical (25%), Aptitude (15%), Reasoning (15%), Interview (15%)
        weighted_score = (
            (code * 0.30) +
            (tech * 0.25) +
            (apt * 0.15) +
            (reason * 0.15) +
            (interview * 0.15)
        )
        # Factor in CGPA bonus (normalized around 8.0)
        cgpa_factor = min(1.05, max(0.9, (cgpa / 8.0)))
        final_readiness = min(100.0, weighted_score * cgpa_factor)

        tier = "Tier_1_Product" if final_readiness >= 80 else ("Tier_2_Service" if final_readiness >= 65 else "Needs_Improvement")

        return {
            "readiness_score": round(final_readiness, 1),
            "predicted_tier": tier,
            "confidence": 0.85,
            "model_source": "StatisticalWeighting"
        }


performance_analysis_service = PerformanceAnalysisService()
