"""
Database initialization module to create tables.
"""
from sqlmodel import SQLModel
from .core.database import engine
from .models.task import Task  # Import all models to register them with SQLModel


def create_tables():
    """
    Create all database tables based on SQLModel models.
    """
    print("Creating database tables...")
    SQLModel.metadata.create_all(bind=engine)
    print("Database tables created successfully!")


if __name__ == "__main__":
    create_tables()