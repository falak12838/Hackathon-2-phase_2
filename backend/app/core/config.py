from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    database_url: str = "sqlite:///./todo.db"  # Default to SQLite for easier setup
    secret_key: str
    better_auth_secret: str
    better_auth_url: str
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    db_echo: bool = False  # Set to True to log SQL queries

    class Config:
        env_file = ".env"

settings = Settings()