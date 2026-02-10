from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    PROJECT_NAME: str = "Todo API"
    VERSION: str = "1.0.0"
    DATABASE_URL: str
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    DB_ECHO: bool = False

    # Better Auth settings
    BETTER_AUTH_SECRET: str
    BETTER_AUTH_URL: Optional[str] = None

    class Config:
        env_file = ".env"


settings = Settings()