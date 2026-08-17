from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import get_current_user
from ..models.user import User
from ..schemas.question_schema import QuestionResponse, TestSessionSubmit
from ..services.test_service import test_service

router = APIRouter(prefix="/technical", tags=["Technical MCQs"])


@router.get("/questions", response_model=List[QuestionResponse])
def get_technical_questions(db: Session = Depends(get_db)):
    return test_service.get_questions_by_category(db, "technical")


@router.post("/submit")
def submit_technical_test(
    payload: TestSessionSubmit,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    payload.category = "technical"
    return test_service.submit_mcq_test(db, current_user.id, payload)
