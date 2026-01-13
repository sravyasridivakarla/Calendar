"""
SQLAlchemy models for Calendar feature.
"""
from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Text, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.sql import func

Base = declarative_base()


class CalendarEvent(Base):
    """
    Calendar event model representing scheduled events.

    Attributes:
        id: Primary key
        title: Event title
        description: Detailed event description
        start_time: Event start datetime
        end_time: Event end datetime
        location: Event location (optional)
        is_all_day: Whether the event is an all-day event
        created_at: Timestamp when the event was created
        updated_at: Timestamp when the event was last updated
    """
    __tablename__ = "calendar_events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    start_time = Column(DateTime(timezone=True), nullable=False, index=True)
    end_time = Column(DateTime(timezone=True), nullable=False)
    location = Column(String(255), nullable=True)
    is_all_day = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    def __repr__(self):
        return f"<CalendarEvent(id={self.id}, title='{self.title}', start_time='{self.start_time}')>"
