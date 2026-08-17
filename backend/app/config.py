import os
from typing import List, Union
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "Smart Placement Preparation System"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "smart_placement_prep_jwt_super_secret_key_2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440
    DATABASE_URL: str = "sqlite:///./placement_prep.db"
    CORS_ORIGINS: Union[str, List[str]] = ["*"]
    DEBUG: bool = True

    class Config:
        case_sensitive = True
        env_file = ".env"
        extra = "allow"


settings = Settings()
