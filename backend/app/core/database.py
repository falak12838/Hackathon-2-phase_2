from sqlmodel import create_engine, Session
from typing import Generator
from .config import settings

# Create the database engine
# For SQLite, we need to handle the path differently
connection_string = str(settings.database_url)

if connection_string.startswith("sqlite:///"):
    # For relative path SQLite
    import os
    db_path = connection_string.replace("sqlite:///", "")
    abs_path = os.path.abspath(db_path)
    connection_string = f"sqlite:///{abs_path}"

# Create the database engine
engine = create_engine(
    connection_string,
    echo=settings.db_echo,  # Set to True for SQL query logging in development
)

def get_db_session() -> Generator[Session, None, None]:
    """
    Dependency function to get a database session.
    Ensures proper cleanup of the session after use.
    """
    with Session(engine) as session:
        yield session