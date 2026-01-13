"""
Service layer for Calendar feature containing business logic and CRUD operations.
"""
from typing import List, Optional
from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, and_
from sqlalchemy.exc import SQLAlchemyError
from fastapi import HTTPException, status

from .models import CalendarEvent
from .schemas import CalendarEventCreateRequest, CalendarEventUpdateRequest


class CalendarEventService:
    """Service class for managing calendar events."""

    def __init__(self, db: AsyncSession):
        """
        Initialize the service with a database session.

        Args:
            db: Async database session
        """
        self.db = db

    async def create_event(self, event_data: CalendarEventCreateRequest) -> CalendarEvent:
        """
        Create a new calendar event.

        Args:
            event_data: Event creation data

        Returns:
            Created calendar event

        Raises:
            HTTPException: If creation fails
        """
        try:
            event = CalendarEvent(
                title=event_data.title,
                description=event_data.description,
                start_time=event_data.start_time,
                end_time=event_data.end_time,
                location=event_data.location,
                is_all_day=event_data.is_all_day
            )
            self.db.add(event)
            await self.db.commit()
            await self.db.refresh(event)
            return event
        except SQLAlchemyError as e:
            await self.db.rollback()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to create event: {str(e)}"
            )

    async def get_event(self, event_id: int) -> CalendarEvent:
        """
        Get a single calendar event by ID.

        Args:
            event_id: Event ID

        Returns:
            Calendar event

        Raises:
            HTTPException: If event not found
        """
        try:
            result = await self.db.execute(
                select(CalendarEvent).where(CalendarEvent.id == event_id)
            )
            event = result.scalar_one_or_none()

            if not event:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Event with id {event_id} not found"
                )

            return event
        except HTTPException:
            raise
        except SQLAlchemyError as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to retrieve event: {str(e)}"
            )

    async def list_events(
        self,
        page: int = 1,
        page_size: int = 10,
        start_date: Optional[datetime] = None,
        end_date: Optional[datetime] = None
    ) -> tuple[List[CalendarEvent], int]:
        """
        List calendar events with pagination and optional date filtering.

        Args:
            page: Page number (1-indexed)
            page_size: Number of items per page
            start_date: Filter events starting after this date
            end_date: Filter events starting before this date

        Returns:
            Tuple of (list of events, total count)

        Raises:
            HTTPException: If retrieval fails
        """
        try:
            # Build query with optional filters
            query = select(CalendarEvent)
            filters = []

            if start_date:
                filters.append(CalendarEvent.start_time >= start_date)
            if end_date:
                filters.append(CalendarEvent.start_time <= end_date)

            if filters:
                query = query.where(and_(*filters))

            # Order by start time
            query = query.order_by(CalendarEvent.start_time.asc())

            # Get total count
            count_query = select(func.count()).select_from(CalendarEvent)
            if filters:
                count_query = count_query.where(and_(*filters))

            total_result = await self.db.execute(count_query)
            total = total_result.scalar()

            # Apply pagination
            offset = (page - 1) * page_size
            query = query.offset(offset).limit(page_size)

            # Execute query
            result = await self.db.execute(query)
            events = result.scalars().all()

            return list(events), total
        except SQLAlchemyError as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to retrieve events: {str(e)}"
            )

    async def update_event(
        self,
        event_id: int,
        event_data: CalendarEventUpdateRequest
    ) -> CalendarEvent:
        """
        Update an existing calendar event.

        Args:
            event_id: Event ID
            event_data: Event update data

        Returns:
            Updated calendar event

        Raises:
            HTTPException: If event not found or update fails
        """
        try:
            # Get existing event
            event = await self.get_event(event_id)

            # Update only provided fields
            update_data = event_data.dict(exclude_unset=True)

            # Special validation: if updating start_time or end_time, validate the pair
            if 'start_time' in update_data or 'end_time' in update_data:
                start = update_data.get('start_time', event.start_time)
                end = update_data.get('end_time', event.end_time)
                if end <= start:
                    raise HTTPException(
                        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                        detail="end_time must be after start_time"
                    )

            for field, value in update_data.items():
                setattr(event, field, value)

            await self.db.commit()
            await self.db.refresh(event)
            return event
        except HTTPException:
            raise
        except SQLAlchemyError as e:
            await self.db.rollback()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to update event: {str(e)}"
            )

    async def delete_event(self, event_id: int) -> None:
        """
        Delete a calendar event.

        Args:
            event_id: Event ID

        Raises:
            HTTPException: If event not found or deletion fails
        """
        try:
            event = await self.get_event(event_id)
            await self.db.delete(event)
            await self.db.commit()
        except HTTPException:
            raise
        except SQLAlchemyError as e:
            await self.db.rollback()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to delete event: {str(e)}"
            )
