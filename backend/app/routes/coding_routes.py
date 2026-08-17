from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import get_current_user
from ..models.user import User
from ..schemas.question_schema import QuestionResponse, CodingRunRequest, CodingSubmitRequest
from ..services.test_service import test_service

router = APIRouter(prefix="/coding", tags=["Coding Practice"])


@router.get("/problems", response_model=List[QuestionResponse])
def get_coding_problems(db: Session = Depends(get_db)):
    return test_service.get_questions_by_category(db, "coding")


@router.get("/problems/{problem_id}", response_model=QuestionResponse)
def get_coding_problem(problem_id: int, db: Session = Depends(get_db)):
    q = test_service.get_question_by_id(db, problem_id)
    if not q or q.category != "coding":
        raise HTTPException(status_code=404, detail="Coding problem not found")
    return q


@router.post("/run")
def run_java_code(
    payload: CodingRunRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    test_cases = []
    if payload.question_id:
        q = test_service.get_question_by_id(db, payload.question_id)
        if q:
            test_cases = [
                {"id": str(tc.id), "input": tc.input_data, "expectedOutput": tc.expected_output, "isHidden": tc.is_hidden}
                for tc in q.test_cases if not tc.is_hidden
            ]

    return test_service.execute_java_code(payload.code, test_cases, payload.custom_input)


@router.post("/submit")
def submit_java_solution(
    payload: CodingSubmitRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return test_service.submit_coding_problem(db, current_user.id, payload)
