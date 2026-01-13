"""
Pydantic schemas for Calendar feature.
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field, validator


class CalendarEventBase(BaseModel):
    """Base schema for calendar event with common fields."""
    title: str = Field(..., min_length=1, max_length=255, description="Event title")
    description: Optional[str] = Field(None, description="Detailed event description")
    start_time: datetime = Field(..., description="Event start datetime")
    end_time: datetime = Field(..., description="Event end datetime")
    location: Optional[str] = Field(None, max_length=255, description="Event location")
    is_all_day: bool = Field(default=False, description="Whether the event is an all-day event")

    @validator('end_time')
    def validate_end_time(cls, v, values):
        """Ensure end_time is after start_time."""
        if 'start_time' in values and v <= values['start_time']:
            raise ValueError('end_time must be after start_time')
        return v


class CalendarEventCreateRequest(CalendarEventBase):
    """Schema for creating a new calendar event."""
    pass


class CalendarEventUpdateRequest(BaseModel):
    """Schema for updating an existing calendar event."""
    title: Optional[str] = Field(None, min_length=1, max_length=255, description="Event title")
    description: Optional[str] = Field(None, description="Detailed event description")
    start_time: Optional[datetime] = Field(None, description="Event start datetime")
    end_time: Optional[datetime] = Field(None, description="Event end datetime")
    location: Optional[str] = Field(None, max_length=255, description="Event location")
    is_all_day: Optional[bool] = Field(None, description="Whether the event is an all-day event")

    @validator('end_time')
    def validate_end_time(cls, v, values):
        """Ensure end_time is after start_time if both are provided."""
        if v is not None and 'start_time' in values and values['start_time'] is not None:
            if v <= values['start_time']:
                raise ValueError('end_time must be after start_time')
        return v


class CalendarEventResponse(CalendarEventBase):
    """Schema for calendar event response."""
    id: int = Field(..., description="Event ID")
    created_at: datetime = Field(..., description="Creation timestamp")
    updated_at: datetime = Field(..., description="Last update timestamp")

    class Config:
        from_attributes = True


class CalendarEventListResponse(BaseModel):
    """Schema for paginated list of calendar events."""
    items: List[CalendarEventResponse] = Field(..., description="List of calendar events")
    total: int = Field(..., description="Total number of events")
    page: int = Field(..., description="Current page number")
    page_size: int = Field(..., description="Number of items per page")
    total_pages: int = Field(..., description="Total number of pages")

    class Config:
        from_attributes = True
