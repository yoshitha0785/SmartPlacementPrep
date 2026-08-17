import sys
import os
from typing import List, Dict, Any
from sqlalchemy.orm import Session
from ..models.profile import Profile
from ..models.result import Result, AIRecommendation
from ..utils.helpers import deserialize_list

# Path resolution for ai package
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..")))
from ai.services.recommendation import recommendation_engine
from ai.services.skill_analysis import skill_analysis_service
from ai.services.performance_analysis import performance_analysis_service


class RecommendationService:
    @staticmethod
    def generate_user_recommendations(db: Session, user_id: int) -> List[AIRecommendation]:
        profile = db.query(Profile).filter(Profile.user_id == user_id).first()
        results = db.query(Result).filter(Result.user_id == user_id).all()

        # Collect weak topics
        weak_topics = []
        category_scores = {
            "aptitude": 70.0,
            "reasoning": 75.0,
            "technical": 65.0,
            "coding": 60.0,
            "interview": 80.0
        }

        for r in results:
            category_scores[r.category] = r.average_accuracy
            weaks = deserialize_list(r.weak_topics or "[]")
            weak_topics.extend(weaks)

        weak_topics = list(set(weak_topics))
        target_tier = "Tier_1_Product"

        # 1. AI Recommendation Generation
        recs_data = recommendation_engine.get_topic_recommendations(weak_topics, target_tier, count=4)

        # 2. Update readiness score in profile
        cgpa = profile.cgpa if profile else 8.0
        perf = performance_analysis_service.calculate_readiness(cgpa, category_scores)
        if profile:
            profile.readiness_score = perf.get("readiness_score", 75.0)
            db.commit()

        # 3. Store recommendations in DB
        db.query(AIRecommendation).filter(AIRecommendation.user_id == user_id).delete()
        saved_recs = []
        for rd in recs_data:
            rec = AIRecommendation(
                user_id=user_id,
                recommendation_type="weak_topic",
                title=rd["title"],
                description=rd["description"],
                priority=rd["priority"],
                target_topic=rd["target_topic"],
                resource_link=rd["resource_link"],
                is_completed=False
            )
            db.add(rec)
            saved_recs.append(rec)

        db.commit()
        for r in saved_recs:
            db.refresh(r)

        return saved_recs

    @staticmethod
    def get_skill_gap_analysis(db: Session, user_id: int) -> Dict[str, Any]:
        results = db.query(Result).filter(Result.user_id == user_id).all()
        category_scores = {
            "aptitude": 70.0,
            "reasoning": 75.0,
            "technical": 65.0,
            "coding": 60.0,
            "interview": 80.0
        }
        for r in results:
            category_scores[r.category] = r.average_accuracy

        return skill_analysis_service.analyze_skill_gaps(category_scores, "Tier_1_Product")


recommendation_service = RecommendationService()
