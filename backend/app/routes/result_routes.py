from typing import List, Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import get_current_user
from ..models.user import User
from ..schemas.result_schema import DashboardOverviewResponse, ResultResponse
from ..services.result_service import result_service
from ..models.result import Result

router = APIRouter(prefix="/results", tags=["Results & Analytics"])


@router.get("/dashboard", response_model=DashboardOverviewResponse)
def get_dashboard_data(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return result_service.get_dashboard_overview(db, current_user.id)


@router.get("/categories", response_model=List[ResultResponse])
def get_category_results(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    results = db.query(Result).filter(Result.user_id == current_user.id).all()
    out = []
    from ..utils.helpers import deserialize_list
    for r in results:
        out.append({
            "id": r.id,
            "user_id": r.user_id,
            "category": r.category,
            "total_attempted": r.total_attempted,
            "total_correct": r.total_correct,
            "average_accuracy": r.average_accuracy,
            "weak_topics": deserialize_list(r.weak_topics or "[]"),
            "strong_topics": deserialize_list(r.strong_topics or "[]"),
            "last_updated": r.last_updated
        })
    return out
