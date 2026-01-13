"""Calendar service for business logic."""

from typing import Optional, List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from calender.models.calendar import Calendar
from calender.schemas.calendar import CalendarCreate, CalendarUpdate


async def get_calendar(db: AsyncSession, calendar_id: int) -> Optional[Calendar]:
    """
    Get a calendar by ID.

    Args:
        db: Database session
        calendar_id: Calendar ID

    Returns:
        Calendar or None if not found
    """
    result = await db.execute(select(Calendar).where(Calendar.id == calendar_id))
    return result.scalar_one_or_none()


async def get_calendars_by_owner(
    db: AsyncSession,
    owner_id: int,
    skip: int = 0,
    limit: int = 100
) -> List[Calendar]:
    """
    Get all calendars owned by a specific user.

    Args:
        db: Database session
        owner_id: Owner user ID
        skip: Number of records to skip
        limit: Maximum number of records to return

    Returns:
        List of calendars
    """
    result = await db.execute(
        select(Calendar)
        .where(Calendar.owner_id == owner_id)
        .offset(skip)
        .limit(limit)
    )
    return list(result.scalars().all())


async def create_calendar(
    db: AsyncSession,
    calendar: CalendarCreate,
    owner_id: int
) -> Calendar:
    """
    Create a new calendar.

    Args:
        db: Database session
        calendar: Calendar creation data
        owner_id: ID of the user who owns this calendar

    Returns:
        Created calendar
    """
    db_calendar = Calendar(
        name=calendar.name,
        description=calendar.description,
        color=calendar.color,
        owner_id=owner_id,
    )

    db.add(db_calendar)
    await db.flush()
    await db.refresh(db_calendar)

    return db_calendar


async def update_calendar(
    db: AsyncSession,
    calendar_id: int,
    calendar: CalendarUpdate
) -> Optional[Calendar]:
    """
    Update an existing calendar.

    Args:
        db: Database session
        calendar_id: Calendar ID to update
        calendar: Calendar update data

    Returns:
        Updated calendar or None if not found
    """
    db_calendar = await get_calendar(db, calendar_id)
    if not db_calendar:
        return None

    update_data = calendar.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(db_calendar, field, value)

    await db.flush()
    await db.refresh(db_calendar)

    return db_calendar


async def delete_calendar(db: AsyncSession, calendar_id: int) -> bool:
    """
    Delete a calendar.

    Args:
        db: Database session
        calendar_id: Calendar ID to delete

    Returns:
        True if deleted, False if not found
    """
    db_calendar = await get_calendar(db, calendar_id)
    if not db_calendar:
        return False

    await db.delete(db_calendar)
    await db.flush()

    return True
