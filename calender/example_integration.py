"""
Example integration of the Calendar API with FastAPI.

This file demonstrates how to set up and use the calendar module
in a FastAPI application with PostgreSQL database.
"""
from contextlib import asynccontextmanager
from fastapi import FastAPI
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker

from calender import router as calendar_router
from calender.router import get_db
from calender.models import Base

# Database configuration
DATABASE_URL = "postgresql+asyncpg://user:password@localhost:5432/calendar_db"

# Create async engine
engine = create_async_engine(
    DATABASE_URL,
    echo=True,  # Set to False in production
    future=True
)

# Create async session factory
AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False
)


async def get_database_session() -> AsyncSession:
    """
    Dependency to get database session.

    Yields:
        AsyncSession: Database session
    """
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan context manager for FastAPI application.
    Handles startup and shutdown events.
    """
    # Startup: Create database tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    yield

    # Shutdown: Close database connections
    await engine.dispose()


# Create FastAPI application
app = FastAPI(
    title="Calendar API",
    description="A comprehensive calendar management API",
    version="1.0.0",
    lifespan=lifespan
)

# Override the database dependency
app.dependency_overrides[get_db] = get_database_session

# Include the calendar router
app.include_router(calendar_router)


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "Welcome to Calendar API",
        "docs": "/docs",
        "endpoints": {
            "create_event": "POST /calendar/",
            "list_events": "GET /calendar/",
            "get_event": "GET /calendar/{id}",
            "update_event": "PUT /calendar/{id}",
            "delete_event": "DELETE /calendar/{id}"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn

    # Run the application
    uvicorn.run(
        "example_integration:app",
        host="0.0.0.0",
        port=8000,
        reload=True  # Set to False in production
    )
