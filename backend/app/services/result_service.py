from typing import Dict, Any, List
from sqlalchemy.orm import Session
from ..models.user import User
from ..models.profile import Profile
from ..models.result import Result, AIRecommendation
from ..models.test import TestSession
from ..models.submission import CodingSubmission
from ..utils.helpers import deserialize_list


class ResultService:
    @staticmethod
    def get_dashboard_overview(db: Session, user_id: int) -> Dict[str, Any]:
        user = db.query(User).filter(User.id == user_id).first()
        profile = db.query(Profile).filter(Profile.user_id == user_id).first()
        results = db.query(Result).filter(Result.user_id == user_id).all()
        recent_sessions = db.query(TestSession).filter(TestSession.user_id == user_id).order_by(TestSession.id.desc()).limit(5).all()
        coding_solved = db.query(CodingSubmission).filter(CodingSubmission.user_id == user_id, CodingSubmission.status == "ACCEPTED").count()
        recommendations = db.query(AIRecommendation).filter(AIRecommendation.user_id == user_id, AIRecommendation.is_completed == False).limit(4).all()

        category_scores = {
            "aptitude": 75.0,
            "reasoning": 80.0,
            "technical": 72.0,
            "coding": 65.0,
            "interview": 85.0
        }

        for r in results:
            category_scores[r.category] = r.average_accuracy

        sessions_data = []
        for s in recent_sessions:
            sessions_data.append({
                "id": s.id,
                "category": s.category,
                "score": s.score,
                "total_marks": s.total_marks,
                "accuracy": s.accuracy,
                "time_taken_seconds": s.time_taken_seconds,
                "date": s.started_at.strftime("%Y-%m-%d %H:%M") if s.started_at else "Recent"
            })

        return {
            "user_id": user_id,
            "full_name": user.full_name if user else "Student",
            "streak_count": profile.streak_count if profile else 1,
            "readiness_score": profile.readiness_score if profile else 75.0,
            "predicted_tier": "Tier_1_Product" if (profile and profile.readiness_score >= 80) else "Tier_2_Service",
            "tests_completed": len(recent_sessions),
            "coding_problems_solved": coding_solved,
            "category_scores": category_scores,
            "recent_sessions": sessions_data,
            "top_recommendations": recommendations
        }


result_service = ResultService()
