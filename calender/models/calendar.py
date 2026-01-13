"""Calendar database model."""

from datetime import datetime
from sqlalchemy import String, DateTime, ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from typing import List

from calender.db.base import Base


class Calendar(Base):
    """
    Calendar model for organizing events.

    Attributes:
        id: Primary key
        name: Calendar name
        description: Optional calendar description
        color: Hex color code for calendar display
        owner_id: Foreign key to user who owns this calendar
        created_at: Timestamp of calendar creation
        updated_at: Timestamp of last update
        owner: Relationship to the user who owns this calendar
        events: Relationship to events in this calendar
    """

    __tablename__ = "calendars"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=True)
    color: Mapped[str] = mapped_column(String(7), default="#3B82F6", nullable=False)
    owner_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
        nullable=False
    )

    # Relationships
    owner: Mapped["User"] = relationship("User", back_populates="calendars")
    events: Mapped[List["Event"]] = relationship(
        "Event",
        back_populates="calendar",
        cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Calendar(id={self.id}, name={self.name}, owner_id={self.owner_id})>"
