from typing import List, Dict, Any
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import get_current_user
from ..models.user import User
from ..schemas.question_schema import QuestionResponse
from ..services.test_service import test_service

router = APIRouter(prefix="/interview", tags=["Interview Practice"])


class InterviewEvaluationRequest(BaseModel):
    question_id: int
    transcript_text: str


@router.get("/questions", response_model=List[QuestionResponse])
def get_interview_questions(db: Session = Depends(get_db)):
    return test_service.get_questions_by_category(db, "interview")


@router.post("/evaluate")
def evaluate_interview_response(
    payload: InterviewEvaluationRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    q = test_service.get_question_by_id(db, payload.question_id)
    if not q:
        return {"status": "error", "message": "Question not found"}

    transcript = payload.transcript_text.lower()
    key_points = [kp.strip().lower() for kp in (q.key_points or "").split(",") if kp.strip()]

    # Keyword matching and length evaluation
    matched_points = [kp for kp in key_points if any(word in transcript for word in kp.split())]
    score_pct = round((len(matched_points) / max(1, len(key_points))) * 100, 1) if key_points else 80.0
    
    # Word count evaluation
    word_count = len(transcript.split())
    clarity_score = 90.0 if word_count >= 30 else (word_count * 3.0)

    feedback = []
    if score_pct >= 75:
        feedback.append("Excellent coverage of key technical/behavioral concepts.")
    elif score_pct >= 50:
        feedback.append("Good start, but make sure to elaborate on your project impact and quantitative results.")
    else:
        feedback.append("Try structuring your answer with the STAR (Situation, Task, Action, Result) method.")

    return {
        "overall_score": round((score_pct * 0.6) + (clarity_score * 0.4), 1),
        "keyword_coverage": score_pct,
        "clarity_and_length_score": clarity_score,
        "sample_model_answer": q.sample_answer,
        "key_evaluation_points": q.key_points,
        "feedback": feedback
    }
