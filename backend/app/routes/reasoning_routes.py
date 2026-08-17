from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import get_current_user
from ..models.user import User
from ..schemas.question_schema import QuestionResponse, TestSessionSubmit
from ..services.test_service import test_service

router = APIRouter(prefix="/reasoning", tags=["Reasoning Practice"])


@router.get("/questions", response_model=List[QuestionResponse])
def get_reasoning_questions(db: Session = Depends(get_db)):
    return test_service.get_questions_by_category(db, "reasoning")


@router.post("/submit")
def submit_reasoning_test(
    payload: TestSessionSubmit,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    payload.category = "reasoning"
    return test_service.submit_mcq_test(db, current_user.id, payload)
