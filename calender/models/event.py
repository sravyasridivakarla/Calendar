"""Event database model."""

from datetime import datetime
from sqlalchemy import String, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship

from calender.db.base import Base


class Event(Base):
    """
    Event model for calendar events and meetings.

    Attributes:
        id: Primary key
        title: Event title
        description: Optional event description
        start_time: Event start datetime
        end_time: Event end datetime
        location: Optional event location
        is_all_day: Whether this is an all-day event
        calendar_id: Foreign key to the calendar this event belongs to
        created_at: Timestamp of event creation
        updated_at: Timestamp of last update
        calendar: Relationship to the calendar this event belongs to
    """

    __tablename__ = "events"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=True)
    start_time: Mapped[datetime] = mapped_column(DateTime, nullable=False, index=True)
    end_time: Mapped[datetime] = mapped_column(DateTime, nullable=False, index=True)
    location: Mapped[str] = mapped_column(String(500), nullable=True)
    is_all_day: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    calendar_id: Mapped[int] = mapped_column(ForeignKey("calendars.id"), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
        nullable=False
    )

    # Relationships
    calendar: Mapped["Calendar"] = relationship("Calendar", back_populates="events")

    def __repr__(self) -> str:
        return f"<Event(id={self.id}, title={self.title}, start_time={self.start_time})>"
