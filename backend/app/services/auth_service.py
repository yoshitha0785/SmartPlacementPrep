from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from ..models.user import User
from ..models.profile import Profile
from ..schemas.user_schema import UserCreate, UserLogin
from ..utils.security import get_password_hash, verify_password, create_access_token
from ..utils.validators import validate_username, validate_password_strength


class AuthService:
    @staticmethod
    def register(db: Session, user_in: UserCreate) -> User:
        # Validate username and password
        valid_u, err_u = validate_username(user_in.username)
        if not valid_u:
            raise HTTPException(status_code=400, detail=err_u)

        valid_p, err_p = validate_password_strength(user_in.password)
        if not valid_p:
            raise HTTPException(status_code=400, detail=err_p)

        # Check existing user
        if db.query(User).filter((User.email == user_in.email) | (User.username == user_in.username)).first():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A user with this email or username already exists."
            )

        new_user = User(
            email=user_in.email,
            username=user_in.username,
            hashed_password=get_password_hash(user_in.password),
            full_name=user_in.full_name,
            role="student"
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        # Automatically create default student profile
        default_profile = Profile(
            user_id=new_user.id,
            streak_count=1,
            readiness_score=50.0
        )
        db.add(default_profile)
        db.commit()

        return new_user

    @staticmethod
    def authenticate(db: Session, login_data: UserLogin) -> dict:
        user = db.query(User).filter(
            (User.email == login_data.username_or_email) | (User.username == login_data.username_or_email)
        ).first()

        if not user or not verify_password(login_data.password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect username/email or password."
            )

        if not user.is_active:
            raise HTTPException(status_code=400, detail="Inactive user account.")

        access_token = create_access_token(subject=user.id)
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": user
        }


auth_service = AuthService()
