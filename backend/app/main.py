from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes.health import router as health_router
from .routes.tasks import router as task_router
from .routes.auth import router as auth_router
from .database_init import create_tables

app = FastAPI(title="Todo Backend API", version="1.0.0")

# Configure CORS middleware to allow frontend origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001"
    ],  # Frontend origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    allow_origin_regex=r"https?://localhost(:[0-9]+)?"
)

@app.on_event("startup")
def on_startup():
    """Initialize database tables on startup."""
    create_tables()

# Include health check router
app.include_router(health_router)

# Include auth router
app.include_router(auth_router)

# Include task router
app.include_router(task_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)