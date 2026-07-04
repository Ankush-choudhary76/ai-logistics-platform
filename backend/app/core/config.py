import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Logistics Route Optimizer"
    API_V1_STR: str = "/api/v1"
    
    # SQLite for local development, can be overridden by env variable
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./sql_app.db")
    
    SECRET_KEY: str = os.getenv("SECRET_KEY", "super-secret-key-for-jwt-token-replace-in-prod")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30 * 24 * 60  # 30 days

    class Config:
        case_sensitive = True

settings = Settings()
