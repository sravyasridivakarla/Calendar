"""Event management endpoints."""

from typing import List, Optional
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from calender.db.session import get_db
from calender.schemas.event import Event, EventCreate, EventUpdate
from calender.services import event_service, calendar_service
from calender.api.dependencies import get_current_user
from calender.models.user import User as UserModel


router = APIRouter()


@router.post("/", response_model=Event, status_code=status.HTTP_201_CREATED)
async def create_event(
    event_in: EventCreate,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> Event:
    """
    Create a new event.

    Args:
        event_in: Event creation data
        db: Database session
        current_user: Currently authenticated user

    Returns:
        Event: Created event

    Raises:
        HTTPException: If calendar not found or user doesn't have access
    """
    # Check if calendar exists and user has access
    calendar = await calendar_service.get_calendar(db, calendar_id=event_in.calendar_id)

    if not calendar:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Calendar not found"
        )

    if calendar.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )

    event = await event_service.create_event(db, event=event_in)
    return event


@router.get("/", response_model=List[Event])
async def read_events(
    skip: int = 0,
    limit: int = 100,
    calendar_id: Optional[int] = Query(None, description="Filter by calendar ID"),
    start_date: Optional[datetime] = Query(None, description="Filter events starting from this date"),
    end_date: Optional[datetime] = Query(None, description="Filter events until this date"),
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> List[Event]:
    """
    Get events with optional filters.

    Args:
        skip: Number of records to skip
        limit: Maximum number of records to return
        calendar_id: Optional calendar ID to filter by
        start_date: Optional start date filter
        end_date: Optional end date filter
        db: Database session
        current_user: Currently authenticated user

    Returns:
        List[Event]: List of events matching filters

    Raises:
        HTTPException: If calendar not found or user doesn't have access
    """
    # If calendar_id is specified, verify user has access
    if calendar_id:
        calendar = await calendar_service.get_calendar(db, calendar_id=calendar_id)

        if not calendar:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Calendar not found"
            )

        if calendar.owner_id != current_user.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not enough permissions"
            )

        events = await event_service.get_events_by_calendar(
            db,
            calendar_id=calendar_id,
            skip=skip,
            limit=limit,
            start_date=start_date,
            end_date=end_date
        )
    else:
        # Get all events for user's calendars
        events = await event_service.get_events_by_user(
            db,
            user_id=current_user.id,
            skip=skip,
            limit=limit,
            start_date=start_date,
            end_date=end_date
        )

    return events


@router.get("/{event_id}", response_model=Event)
async def read_event(
    event_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> Event:
    """
    Get a specific event by ID.

    Args:
        event_id: ID of event to retrieve
        db: Database session
        current_user: Currently authenticated user

    Returns:
        Event: Event information

    Raises:
        HTTPException: If event not found or user doesn't have access
    """
    event = await event_service.get_event(db, event_id=event_id)

    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )

    # Check if user owns the calendar this event belongs to
    calendar = await calendar_service.get_calendar(db, calendar_id=event.calendar_id)
    if calendar.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )

    return event


@router.put("/{event_id}", response_model=Event)
async def update_event(
    event_id: int,
    event_in: EventUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> Event:
    """
    Update an event.

    Args:
        event_id: ID of event to update
        event_in: Event update data
        db: Database session
        current_user: Currently authenticated user

    Returns:
        Event: Updated event information

    Raises:
        HTTPException: If event not found or user doesn't have access
    """
    event = await event_service.get_event(db, event_id=event_id)

    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )

    # Check if user owns the calendar this event belongs to
    calendar = await calendar_service.get_calendar(db, calendar_id=event.calendar_id)
    if calendar.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )

    event = await event_service.update_event(db, event_id=event_id, event=event_in)
    return event


@router.delete("/{event_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_event(
    event_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
):
    """
    Delete an event.

    Args:
        event_id: ID of event to delete
        db: Database session
        current_user: Currently authenticated user

    Raises:
        HTTPException: If event not found or user doesn't have access
    """
    event = await event_service.get_event(db, event_id=event_id)

    if not event:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found"
        )

    # Check if user owns the calendar this event belongs to
    calendar = await calendar_service.get_calendar(db, calendar_id=event.calendar_id)
    if calendar.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )

    await event_service.delete_event(db, event_id=event_id)
