"""Calendar management endpoints."""

from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from calender.db.session import get_db
from calender.schemas.calendar import Calendar, CalendarCreate, CalendarUpdate
from calender.services import calendar_service
from calender.api.dependencies import get_current_user
from calender.models.user import User as UserModel


router = APIRouter()


@router.post("/", response_model=Calendar, status_code=status.HTTP_201_CREATED)
async def create_calendar(
    calendar_in: CalendarCreate,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> Calendar:
    """
    Create a new calendar for the current user.

    Args:
        calendar_in: Calendar creation data
        db: Database session
        current_user: Currently authenticated user

    Returns:
        Calendar: Created calendar
    """
    calendar = await calendar_service.create_calendar(
        db,
        calendar=calendar_in,
        owner_id=current_user.id
    )
    return calendar


@router.get("/", response_model=List[Calendar])
async def read_calendars(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> List[Calendar]:
    """
    Get all calendars for the current user.

    Args:
        skip: Number of records to skip
        limit: Maximum number of records to return
        db: Database session
        current_user: Currently authenticated user

    Returns:
        List[Calendar]: List of user's calendars
    """
    calendars = await calendar_service.get_calendars_by_owner(
        db,
        owner_id=current_user.id,
        skip=skip,
        limit=limit
    )
    return calendars


@router.get("/{calendar_id}", response_model=Calendar)
async def read_calendar(
    calendar_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> Calendar:
    """
    Get a specific calendar by ID.

    Args:
        calendar_id: ID of calendar to retrieve
        db: Database session
        current_user: Currently authenticated user

    Returns:
        Calendar: Calendar information

    Raises:
        HTTPException: If calendar not found or user doesn't have access
    """
    calendar = await calendar_service.get_calendar(db, calendar_id=calendar_id)

    if not calendar:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Calendar not found"
        )

    # Check if user owns this calendar
    if calendar.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )

    return calendar


@router.put("/{calendar_id}", response_model=Calendar)
async def update_calendar(
    calendar_id: int,
    calendar_in: CalendarUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> Calendar:
    """
    Update a calendar.

    Args:
        calendar_id: ID of calendar to update
        calendar_in: Calendar update data
        db: Database session
        current_user: Currently authenticated user

    Returns:
        Calendar: Updated calendar information

    Raises:
        HTTPException: If calendar not found or user doesn't have access
    """
    calendar = await calendar_service.get_calendar(db, calendar_id=calendar_id)

    if not calendar:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Calendar not found"
        )

    # Check if user owns this calendar
    if calendar.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )

    calendar = await calendar_service.update_calendar(
        db,
        calendar_id=calendar_id,
        calendar=calendar_in
    )
    return calendar


@router.delete("/{calendar_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_calendar(
    calendar_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
):
    """
    Delete a calendar.

    Args:
        calendar_id: ID of calendar to delete
        db: Database session
        current_user: Currently authenticated user

    Raises:
        HTTPException: If calendar not found or user doesn't have access
    """
    calendar = await calendar_service.get_calendar(db, calendar_id=calendar_id)

    if not calendar:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Calendar not found"
        )

    # Check if user owns this calendar
    if calendar.owner_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )

    await calendar_service.delete_calendar(db, calendar_id=calendar_id)
