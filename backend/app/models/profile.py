from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from ..database import Base


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    college_name = Column(String(200), nullable=True)
    degree = Column(String(100), nullable=True)
    branch = Column(String(100), nullable=True)
    graduation_year = Column(Integer, nullable=True)
    cgpa = Column(Float, default=0.0)
    skills = Column(Text, nullable=True)  # Comma-separated or JSON list
    programming_languages = Column(Text, nullable=True)
    target_companies = Column(Text, nullable=True)
    preferred_roles = Column(Text, nullable=True)
    resume_url = Column(String(500), nullable=True)
    bio = Column(Text, nullable=True)
    streak_count = Column(Integer, default=0)
    readiness_score = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="profile")
