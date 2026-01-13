# Calendar API

A complete FastAPI backend for managing calendar events with full CRUD operations.

## Features

- **Full CRUD Operations**: Create, Read, Update, and Delete calendar events
- **Pagination**: List events with configurable page size
- **Date Filtering**: Filter events by start and end dates
- **Async Support**: All database operations use async/await
- **Validation**: Comprehensive input validation using Pydantic
- **Error Handling**: Proper HTTP status codes and error messages
- **Type Safety**: Full type hints throughout the codebase

## Project Structure

```
calender/
├── __init__.py       # Module exports
├── models.py         # SQLAlchemy database models
├── schemas.py        # Pydantic validation schemas
├── service.py        # Business logic and CRUD operations
└── router.py         # FastAPI route definitions
```

## API Endpoints

### Create Event
- **POST** `/calendar/`
- Creates a new calendar event
- **Body**: `CalendarEventCreateRequest`
- **Returns**: `CalendarEventResponse` (201)

### List Events
- **GET** `/calendar/`
- Lists calendar events with pagination
- **Query Parameters**:
  - `page` (int, default=1): Page number
  - `page_size` (int, default=10, max=100): Items per page
  - `start_date` (datetime, optional): Filter events after this date
  - `end_date` (datetime, optional): Filter events before this date
- **Returns**: `CalendarEventListResponse` (200)

### Get Event
- **GET** `/calendar/{event_id}`
- Retrieves a single calendar event
- **Returns**: `CalendarEventResponse` (200)

### Update Event
- **PUT** `/calendar/{event_id}`
- Updates an existing calendar event
- **Body**: `CalendarEventUpdateRequest`
- **Returns**: `CalendarEventResponse` (200)

### Delete Event
- **DELETE** `/calendar/{event_id}`
- Deletes a calendar event
- **Returns**: 204 No Content

## Data Model

### CalendarEvent

| Field | Type | Description |
|-------|------|-------------|
| id | Integer | Primary key |
| title | String(255) | Event title (required) |
| description | Text | Detailed description (optional) |
| start_time | DateTime | Event start time (required) |
| end_time | DateTime | Event end time (required) |
| location | String(255) | Event location (optional) |
| is_all_day | Boolean | All-day event flag (default: false) |
| created_at | DateTime | Creation timestamp |
| updated_at | DateTime | Last update timestamp |

## Integration

### 1. Configure Database Session

In your main FastAPI application, override the `get_db` dependency:

```python
from fastapi import FastAPI
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker
from calender import router as calendar_router
from calender.router import get_db

# Create async engine
engine = create_async_engine(
    "postgresql+asyncpg://user:password@localhost/dbname",
    echo=True
)

# Create async session factory
async_session = sessionmaker(
    engine, class_=AsyncSession, expire_on_commit=False
)

# Override the dependency
async def override_get_db():
    async with async_session() as session:
        yield session

app = FastAPI()
app.dependency_overrides[get_db] = override_get_db

# Include the calendar router
app.include_router(calendar_router)
```

### 2. Create Database Tables

```python
from calender.models import Base

async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
```

### 3. Example Usage

```python
import httpx
from datetime import datetime, timedelta

# Create an event
async with httpx.AsyncClient() as client:
    response = await client.post(
        "http://localhost:8000/calendar/",
        json={
            "title": "Team Meeting",
            "description": "Weekly sync with the team",
            "start_time": datetime.now().isoformat(),
            "end_time": (datetime.now() + timedelta(hours=1)).isoformat(),
            "location": "Conference Room A",
            "is_all_day": False
        }
    )
    event = response.json()
    print(f"Created event: {event['id']}")

# List events
response = await client.get(
    "http://localhost:8000/calendar/",
    params={"page": 1, "page_size": 10}
)
events = response.json()
print(f"Total events: {events['total']}")
```

## Validation Rules

- `title`: Required, 1-255 characters
- `start_time`: Required, must be a valid datetime
- `end_time`: Required, must be after `start_time`
- `location`: Optional, max 255 characters
- `description`: Optional, unlimited length
- `is_all_day`: Optional, defaults to `False`

## Error Handling

The API returns appropriate HTTP status codes:

- **200**: Success
- **201**: Created
- **204**: No Content (successful deletion)
- **404**: Event not found
- **422**: Validation error (e.g., end_time before start_time)
- **500**: Internal server error

## Development

### Requirements

```txt
fastapi>=0.100.0
sqlalchemy>=2.0.0
pydantic>=2.0.0
asyncpg>=0.28.0
```

### Running Tests

(Add your test commands here when tests are implemented)

## License

(Add your license information here)
