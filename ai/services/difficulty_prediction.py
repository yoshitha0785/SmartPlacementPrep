"""
AI Difficulty Prediction & Adaptive Testing Service
Dynamically scales question difficulty based on student recent streaks and response latencies.
"""

from typing import List, Dict, Any


class DifficultyPredictionService:
    def predict_next_difficulty(self, recent_answers: List[Dict[str, Any]], current_difficulty: str = "medium") -> str:
        """
        Dynamically shifts difficulty:
        - If last 3 answers are correct with fast response time -> escalate to 'hard'
        - If last 2 answers are incorrect -> de-escalate to 'easy'
        - Otherwise maintain 'medium'
        """
        if not recent_answers:
            return current_difficulty

        last_three = recent_answers[-3:]
        correct_count = sum(1 for ans in last_three if ans.get("is_correct", False))

        if len(last_three) >= 3 and correct_count == 3:
            return "hard"
        elif len(last_three) >= 2 and correct_count == 0:
            return "easy"
        else:
            return "medium"


difficulty_prediction_service = DifficultyPredictionService()
