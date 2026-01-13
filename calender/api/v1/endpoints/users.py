"""User management endpoints."""

from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from calender.db.session import get_db
from calender.schemas.user import User, UserCreate, UserUpdate
from calender.services import user_service
from calender.api.dependencies import get_current_user, get_current_active_superuser
from calender.models.user import User as UserModel


router = APIRouter()


@router.post("/", response_model=User, status_code=status.HTTP_201_CREATED)
async def create_user(
    user_in: UserCreate,
    db: AsyncSession = Depends(get_db)
) -> User:
    """
    Create a new user.

    Args:
        user_in: User creation data
        db: Database session

    Returns:
        User: Created user

    Raises:
        HTTPException: If user with email or username already exists
    """
    # Check if user with email already exists
    existing_user = await user_service.get_user_by_email(db, email=user_in.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )

    # Check if user with username already exists
    existing_user = await user_service.get_user_by_username(db, username=user_in.username)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this username already exists"
        )

    user = await user_service.create_user(db, user=user_in)
    return user


@router.get("/me", response_model=User)
async def read_user_me(
    current_user: UserModel = Depends(get_current_user)
) -> User:
    """
    Get current user information.

    Args:
        current_user: Currently authenticated user

    Returns:
        User: Current user information
    """
    return current_user


@router.put("/me", response_model=User)
async def update_user_me(
    user_in: UserUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> User:
    """
    Update current user information.

    Args:
        user_in: User update data
        db: Database session
        current_user: Currently authenticated user

    Returns:
        User: Updated user information
    """
    user = await user_service.update_user(db, user_id=current_user.id, user=user_in)
    return user


@router.get("/{user_id}", response_model=User)
async def read_user(
    user_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_user)
) -> User:
    """
    Get user by ID.

    Args:
        user_id: ID of user to retrieve
        db: Database session
        current_user: Currently authenticated user

    Returns:
        User: User information

    Raises:
        HTTPException: If user not found
    """
    user = await user_service.get_user(db, user_id=user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user


@router.get("/", response_model=List[User])
async def read_users(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_active_superuser)
) -> List[User]:
    """
    Get all users (admin only).

    Args:
        skip: Number of records to skip
        limit: Maximum number of records to return
        db: Database session
        current_user: Currently authenticated superuser

    Returns:
        List[User]: List of users
    """
    users = await user_service.get_users(db, skip=skip, limit=limit)
    return users


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(
    user_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: UserModel = Depends(get_current_active_superuser)
):
    """
    Delete a user (admin only).

    Args:
        user_id: ID of user to delete
        db: Database session
        current_user: Currently authenticated superuser

    Raises:
        HTTPException: If user not found
    """
    user = await user_service.get_user(db, user_id=user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    await user_service.delete_user(db, user_id=user_id)
