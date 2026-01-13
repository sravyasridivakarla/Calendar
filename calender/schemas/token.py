"""Token schemas for authentication."""

from typing import Optional
from pydantic import BaseModel


class Token(BaseModel):
    """Schema for authentication token response."""

    access_token: str
    token_type: str = "bearer"


class TokenPayload(BaseModel):
    """Schema for decoded token payload."""

    sub: Optional[int] = None
    exp: Optional[int] = None
