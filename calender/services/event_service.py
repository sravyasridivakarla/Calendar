"""Event service for business logic."""

from typing import Optional, List
from datetime import datetime
from sqlalchemy import select, and_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from calender.models.event import Event
from calender.models.calendar import Calendar
from calender.schemas.event import EventCreate, EventUpdate


async def get_event(db: AsyncSession, event_id: int) -> Optional[Event]:
    """
    Get an event by ID.

    Args:
        db: Database session
        event_id: Event ID

    Returns:
        Event or None if not found
    """
    result = await db.execute(select(Event).where(Event.id == event_id))
    return result.scalar_one_or_none()


async def get_events_by_calendar(
    db: AsyncSession,
    calendar_id: int,
    skip: int = 0,
    limit: int = 100,
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
) -> List[Event]:
    """
    Get all events for a specific calendar with optional date filtering.

    Args:
        db: Database session
        calendar_id: Calendar ID
        skip: Number of records to skip
        limit: Maximum number of records to return
        start_date: Optional start date filter
        end_date: Optional end date filter

    Returns:
        List of events
    """
    query = select(Event).where(Event.calendar_id == calendar_id)

    # Apply date filters if provided
    if start_date:
        query = query.where(Event.end_time >= start_date)
    if end_date:
        query = query.where(Event.start_time <= end_date)

    query = query.offset(skip).limit(limit).order_by(Event.start_time)

    result = await db.execute(query)
    return list(result.scalars().all())


async def get_events_by_user(
    db: AsyncSession,
    user_id: int,
    skip: int = 0,
    limit: int = 100,
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
) -> List[Event]:
    """
    Get all events for all calendars owned by a user with optional date filtering.

    Args:
        db: Database session
        user_id: User ID
        skip: Number of records to skip
        limit: Maximum number of records to return
        start_date: Optional start date filter
        end_date: Optional end date filter

    Returns:
        List of events
    """
    query = (
        select(Event)
        .join(Calendar)
        .where(Calendar.owner_id == user_id)
    )

    # Apply date filters if provided
    if start_date:
        query = query.where(Event.end_time >= start_date)
    if end_date:
        query = query.where(Event.start_time <= end_date)

    query = query.offset(skip).limit(limit).order_by(Event.start_time)

    result = await db.execute(query)
    return list(result.scalars().all())


async def create_event(db: AsyncSession, event: EventCreate) -> Event:
    """
    Create a new event.

    Args:
        db: Database session
        event: Event creation data

    Returns:
        Created event
    """
    db_event = Event(
        title=event.title,
        description=event.description,
        start_time=event.start_time,
        end_time=event.end_time,
        location=event.location,
        is_all_day=event.is_all_day,
        calendar_id=event.calendar_id,
    )

    db.add(db_event)
    await db.flush()
    await db.refresh(db_event)

    return db_event


async def update_event(
    db: AsyncSession,
    event_id: int,
    event: EventUpdate
) -> Optional[Event]:
    """
    Update an existing event.

    Args:
        db: Database session
        event_id: Event ID to update
        event: Event update data

    Returns:
        Updated event or None if not found
    """
    db_event = await get_event(db, event_id)
    if not db_event:
        return None

    update_data = event.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(db_event, field, value)

    await db.flush()
    await db.refresh(db_event)

    return db_event


async def delete_event(db: AsyncSession, event_id: int) -> bool:
    """
    Delete an event.

    Args:
        db: Database session
        event_id: Event ID to delete

    Returns:
        True if deleted, False if not found
    """
    db_event = await get_event(db, event_id)
    if not db_event:
        return False

    await db.delete(db_event)
    await db.flush()

    return True
