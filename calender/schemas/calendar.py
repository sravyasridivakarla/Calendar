"""Calendar Pydantic schemas."""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict


class CalendarBase(BaseModel):
    """Base calendar schema with common attributes."""

    name: str
    description: Optional[str] = None
    color: str = "#3B82F6"


class CalendarCreate(CalendarBase):
    """Schema for creating a new calendar."""
    pass


class CalendarUpdate(BaseModel):
    """Schema for updating an existing calendar."""

    name: Optional[str] = None
    description: Optional[str] = None
    color: Optional[str] = None


class Calendar(CalendarBase):
    """Schema for calendar in API responses."""

    id: int
    owner_id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
