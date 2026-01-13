"""Event Pydantic schemas."""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, field_validator


class EventBase(BaseModel):
    """Base event schema with common attributes."""

    title: str
    description: Optional[str] = None
    start_time: datetime
    end_time: datetime
    location: Optional[str] = None
    is_all_day: bool = False

    @field_validator('end_time')
    @classmethod
    def end_time_must_be_after_start_time(cls, v: datetime, info) -> datetime:
        """Validate that end_time is after start_time."""
        if 'start_time' in info.data and v <= info.data['start_time']:
            raise ValueError('end_time must be after start_time')
        return v


class EventCreate(EventBase):
    """Schema for creating a new event."""

    calendar_id: int


class EventUpdate(BaseModel):
    """Schema for updating an existing event."""

    title: Optional[str] = None
    description: Optional[str] = None
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    location: Optional[str] = None
    is_all_day: Optional[bool] = None
    calendar_id: Optional[int] = None


class Event(EventBase):
    """Schema for event in API responses."""

    id: int
    calendar_id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
