import uvicorn
from app.main import app
from app.db.session import create_db_and_tables
from app.core.config import settings


if __name__ == "__main__":
    # Create database tables
    create_db_and_tables()
    
    # Run the application
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )