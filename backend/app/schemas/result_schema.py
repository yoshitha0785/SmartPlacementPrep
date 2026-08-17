from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel


class ResultResponse(BaseModel):
    id: int
    user_id: int
    category: str
    total_attempted: int
    total_correct: int
    average_accuracy: float
    weak_topics: Optional[List[str]] = []
    strong_topics: Optional[List[str]] = []
    last_updated: datetime

    class Config:
        from_attributes = True


class AIRecommendationResponse(BaseModel):
    id: int
    user_id: int
    recommendation_type: str
    title: str
    description: str
    priority: str
    target_topic: Optional[str] = None
    resource_link: Optional[str] = None
    is_completed: bool
    generated_at: datetime

    class Config:
        from_attributes = True


class DashboardOverviewResponse(BaseModel):
    user_id: int
    full_name: str
    streak_count: int
    readiness_score: float
    predicted_tier: str
    tests_completed: int
    coding_problems_solved: int
    category_scores: Dict[str, float]
    recent_sessions: List[Dict[str, Any]]
    top_recommendations: List[AIRecommendationResponse]
