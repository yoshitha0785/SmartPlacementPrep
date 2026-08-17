from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Text, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base


class Result(Base):
    __tablename__ = "results"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    category = Column(String(50), nullable=False)
    total_attempted = Column(Integer, default=0)
    total_correct = Column(Integer, default=0)
    average_accuracy = Column(Float, default=0.0)
    weak_topics = Column(Text, nullable=True)  # JSON serialized list
    strong_topics = Column(Text, nullable=True)  # JSON serialized list
    last_updated = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="results")


class AIRecommendation(Base):
    __tablename__ = "ai_recommendations"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    recommendation_type = Column(String(50), nullable=False)  # 'weak_topic', 'practice_question', 'learning_resource', 'roadmap'
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    priority = Column(String(20), default="high")  # 'high', 'medium', 'low'
    target_topic = Column(String(100), nullable=True)
    resource_link = Column(String(500), nullable=True)
    is_completed = Column(Boolean, default=False)
    generated_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="recommendations")
