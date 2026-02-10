from fastapi import FastAPI
from .core.config import settings


def create_app():
    app = FastAPI(title=settings.PROJECT_NAME, version=settings.VERSION)

    # Include routers
    from .routes import tasks
    app.include_router(tasks.router, prefix="/api", tags=["tasks"])

    @app.get("/health")
    async def health_check():
        return {"status": "healthy"}

    return app


app = create_app()