"""
FastAPI router for Calendar feature endpoints.
"""
from typing import Optional
from datetime import datetime
from fastapi import APIRouter, Depends, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from .schemas import (
    CalendarEventCreateRequest,
    CalendarEventUpdateRequest,
    CalendarEventResponse,
    CalendarEventListResponse
)
from .service import CalendarEventService

# Router instance
router = APIRouter(
    prefix="/calendar",
    tags=["calendar"],
    responses={404: {"description": "Not found"}}
)


# Dependency for database session (to be provided by main app)
async def get_db() -> AsyncSession:
    """
    Dependency to get database session.
    This should be overridden by the main application.
    """
    raise NotImplementedError("Database session dependency must be configured")


# Dependency for service
async def get_calendar_service(db: AsyncSession = Depends(get_db)) -> CalendarEventService:
    """
    Dependency to get calendar event service instance.

    Args:
        db: Database session

    Returns:
        CalendarEventService instance
    """
    return CalendarEventService(db)


@router.post(
    "/",
    response_model=CalendarEventResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new calendar event",
    description="Create a new calendar event with the provided details."
)
async def create_event(
    event_data: CalendarEventCreateRequest,
    service: CalendarEventService = Depends(get_calendar_service)
) -> CalendarEventResponse:
    """
    Create a new calendar event.

    Args:
        event_data: Event creation data
        service: Calendar event service

    Returns:
        Created calendar event
    """
    event = await service.create_event(event_data)
    return CalendarEventResponse.from_orm(event)


@router.get(
    "/",
    response_model=CalendarEventListResponse,
    summary="List calendar events",
    description="Retrieve a paginated list of calendar events with optional date filtering."
)
async def list_events(
    page: int = Query(1, ge=1, description="Page number (1-indexed)"),
    page_size: int = Query(10, ge=1, le=100, description="Number of items per page"),
    start_date: Optional[datetime] = Query(None, description="Filter events starting after this date"),
    end_date: Optional[datetime] = Query(None, description="Filter events starting before this date"),
    service: CalendarEventService = Depends(get_calendar_service)
) -> CalendarEventListResponse:
    """
    List calendar events with pagination.

    Args:
        page: Page number (1-indexed)
        page_size: Number of items per page
        start_date: Optional start date filter
        end_date: Optional end date filter
        service: Calendar event service

    Returns:
        Paginated list of calendar events
    """
    events, total = await service.list_events(
        page=page,
        page_size=page_size,
        start_date=start_date,
        end_date=end_date
    )

    total_pages = (total + page_size - 1) // page_size  # Ceiling division

    return CalendarEventListResponse(
        items=[CalendarEventResponse.from_orm(event) for event in events],
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages
    )


@router.get(
    "/{event_id}",
    response_model=CalendarEventResponse,
    summary="Get a calendar event",
    description="Retrieve a single calendar event by its ID."
)
async def get_event(
    event_id: int,
    service: CalendarEventService = Depends(get_calendar_service)
) -> CalendarEventResponse:
    """
    Get a single calendar event by ID.

    Args:
        event_id: Event ID
        service: Calendar event service

    Returns:
        Calendar event
    """
    event = await service.get_event(event_id)
    return CalendarEventResponse.from_orm(event)


@router.put(
    "/{event_id}",
    response_model=CalendarEventResponse,
    summary="Update a calendar event",
    description="Update an existing calendar event with the provided details."
)
async def update_event(
    event_id: int,
    event_data: CalendarEventUpdateRequest,
    service: CalendarEventService = Depends(get_calendar_service)
) -> CalendarEventResponse:
    """
    Update an existing calendar event.

    Args:
        event_id: Event ID
        event_data: Event update data
        service: Calendar event service

    Returns:
        Updated calendar event
    """
    event = await service.update_event(event_id, event_data)
    return CalendarEventResponse.from_orm(event)


@router.delete(
    "/{event_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a calendar event",
    description="Delete an existing calendar event by its ID."
)
async def delete_event(
    event_id: int,
    service: CalendarEventService = Depends(get_calendar_service)
) -> None:
    """
    Delete a calendar event.

    Args:
        event_id: Event ID
        service: Calendar event service
    """
    await service.delete_event(event_id)
