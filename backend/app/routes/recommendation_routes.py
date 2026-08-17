from typing import List, Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import get_current_user
from ..models.user import User
from ..schemas.result_schema import AIRecommendationResponse
from ..services.recommendation_service import recommendation_service

router = APIRouter(prefix="/recommendations", tags=["AI Recommendations"])


@router.get("", response_model=List[AIRecommendationResponse])
def get_user_recommendations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return recommendation_service.generate_user_recommendations(db, current_user.id)


@router.get("/skill-gap")
def get_skill_gap_breakdown(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return recommendation_service.get_skill_gap_analysis(db, current_user.id)
