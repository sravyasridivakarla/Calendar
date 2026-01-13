"""Application configuration settings."""

from typing import List
from pydantic_settings import BaseSettings
from pydantic import PostgresDsn, validator


class Settings(BaseSettings):
    """
    Application settings loaded from environment variables.

    Attributes:
        PROJECT_NAME: Name of the project
        VERSION: API version
        API_V1_STR: API version prefix for routes
        DATABASE_URL: PostgreSQL database connection URL
        ALLOWED_ORIGINS: List of allowed CORS origins
        SECRET_KEY: Secret key for JWT encoding
        ALGORITHM: JWT algorithm
        ACCESS_TOKEN_EXPIRE_MINUTES: Access token expiration time
    """

    PROJECT_NAME: str = "Calendar API"
    VERSION: str = "0.1.0"
    API_V1_STR: str = "/api/v1"

    # Database configuration
    DATABASE_URL: PostgresDsn = "postgresql+asyncpg://postgres:postgres@localhost:5432/calendar"

    # CORS configuration
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:8000"]

    # Security configuration
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # Pagination defaults
    DEFAULT_PAGE_SIZE: int = 20
    MAX_PAGE_SIZE: int = 100

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
