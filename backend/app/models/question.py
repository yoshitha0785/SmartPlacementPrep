from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    category = Column(String(50), nullable=False, index=True)  # aptitude, reasoning, technical, coding, interview
    topic = Column(String(100), nullable=False, index=True)
    subtopic = Column(String(100), nullable=True)
    title = Column(String(300), nullable=False)
    description = Column(Text, nullable=False)
    difficulty = Column(String(20), default="medium")  # easy, medium, hard
    marks = Column(Integer, default=1)
    time_limit_seconds = Column(Integer, default=60)

    # MCQ Fields
    option_a = Column(Text, nullable=True)
    option_b = Column(Text, nullable=True)
    option_c = Column(Text, nullable=True)
    option_d = Column(Text, nullable=True)
    correct_option = Column(String(10), nullable=True)  # 'A', 'B', 'C', 'D'
    explanation = Column(Text, nullable=True)

    # Coding Specific Fields
    starter_code = Column(Text, nullable=True)
    solution_code = Column(Text, nullable=True)
    language = Column(String(50), default="java")
    constraints = Column(Text, nullable=True)
    input_format = Column(Text, nullable=True)
    output_format = Column(Text, nullable=True)

    # Interview Specific Fields
    sample_answer = Column(Text, nullable=True)
    key_points = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    test_cases = relationship("TestCase", back_populates="question", cascade="all, delete-orphan")
    test_answers = relationship("TestAnswer", back_populates="question", cascade="all, delete-orphan")
    submissions = relationship("CodingSubmission", back_populates="question", cascade="all, delete-orphan")


class TestCase(Base):
    __tablename__ = "test_cases"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    question_id = Column(Integer, ForeignKey("questions.id", ondelete="CASCADE"), nullable=False)
    input_data = Column(Text, nullable=False)
    expected_output = Column(Text, nullable=False)
    is_hidden = Column(Boolean, default=False)
    explanation = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    question = relationship("Question", back_populates="test_cases")
