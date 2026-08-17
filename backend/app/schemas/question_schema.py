from datetime import datetime
from typing import Optional, List, Any
from pydantic import BaseModel


class TestCaseBase(BaseModel):
    input_data: str
    expected_output: str
    is_hidden: bool = False
    explanation: Optional[str] = None


class TestCaseCreate(TestCaseBase):
    pass


class TestCaseResponse(TestCaseBase):
    id: int
    question_id: int

    class Config:
        from_attributes = True


class QuestionBase(BaseModel):
    category: str  # aptitude, reasoning, technical, coding, interview
    topic: str
    subtopic: Optional[str] = None
    title: str
    description: str
    difficulty: str = "medium"
    marks: int = 1
    time_limit_seconds: int = 60

    # MCQ Fields
    option_a: Optional[str] = None
    option_b: Optional[str] = None
    option_c: Optional[str] = None
    option_d: Optional[str] = None
    correct_option: Optional[str] = None
    explanation: Optional[str] = None

    # Coding Specific
    starter_code: Optional[str] = None
    solution_code: Optional[str] = None
    language: Optional[str] = "java"
    constraints: Optional[str] = None
    input_format: Optional[str] = None
    output_format: Optional[str] = None

    # Interview Specific
    sample_answer: Optional[str] = None
    key_points: Optional[str] = None


class QuestionCreate(QuestionBase):
    test_cases: Optional[List[TestCaseCreate]] = None


class QuestionResponse(QuestionBase):
    id: int
    created_at: datetime
    test_cases: Optional[List[TestCaseResponse]] = None

    class Config:
        from_attributes = True


class CodingRunRequest(BaseModel):
    question_id: Optional[int] = None
    code: str
    language: str = "java"
    custom_input: Optional[str] = None


class CodingSubmitRequest(BaseModel):
    question_id: int
    code: str
    language: str = "java"


class TestSubmitAnswer(BaseModel):
    question_id: int
    selected_option: Optional[str] = None
    time_spent_seconds: int = 0


class TestSessionSubmit(BaseModel):
    category: str
    time_taken_seconds: int
    answers: List[TestSubmitAnswer]
