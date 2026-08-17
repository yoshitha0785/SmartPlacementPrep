from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class ProfileBase(BaseModel):
    college_name: Optional[str] = None
    degree: Optional[str] = None
    branch: Optional[str] = None
    graduation_year: Optional[int] = None
    cgpa: Optional[float] = 0.0
    skills: Optional[str] = None
    programming_languages: Optional[str] = None
    target_companies: Optional[str] = None
    preferred_roles: Optional[str] = None
    resume_url: Optional[str] = None
    bio: Optional[str] = None


class ProfileCreate(ProfileBase):
    pass


class ProfileUpdate(ProfileBase):
    pass


class ProfileResponse(ProfileBase):
    id: int
    user_id: int
    streak_count: int
    readiness_score: float
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
