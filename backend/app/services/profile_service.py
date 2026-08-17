from sqlalchemy.orm import Session
from fastapi import HTTPException
from ..models.profile import Profile
from ..models.user import User
from ..schemas.profile_schema import ProfileUpdate


class ProfileService:
    @staticmethod
    def get_by_user_id(db: Session, user_id: int) -> Profile:
        profile = db.query(Profile).filter(Profile.user_id == user_id).first()
        if not profile:
            # Create if missing
            profile = Profile(user_id=user_id, streak_count=1, readiness_score=50.0)
            db.add(profile)
            db.commit()
            db.refresh(profile)
        return profile

    @staticmethod
    def update_profile(db: Session, user_id: int, update_data: ProfileUpdate) -> Profile:
        profile = ProfileService.get_by_user_id(db, user_id)
        update_dict = update_data.dict(exclude_unset=True)

        for key, value in update_dict.items():
            if hasattr(profile, key):
                setattr(profile, key, value)

        db.commit()
        db.refresh(profile)
        return profile


profile_service = ProfileService()
