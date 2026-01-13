# Calendar API - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies

```bash
cd calender
pip install -r requirements.txt
```

### 2. Set Up Database

Make sure you have PostgreSQL installed and running, then create a database:

```bash
createdb calendar_db
```

### 3. Configure Database Connection

Edit `example_integration.py` and update the `DATABASE_URL`:

```python
DATABASE_URL = "postgresql+asyncpg://your_user:your_password@localhost:5432/calendar_db"
```

### 4. Run the Application

```bash
python example_integration.py
```

Or using uvicorn directly:

```bash
uvicorn example_integration:app --reload
```

### 5. Access the API

- **API Documentation**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc
- **Root Endpoint**: http://localhost:8000/

## 📝 Example API Calls

### Create an Event

```bash
curl -X POST "http://localhost:8000/calendar/" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Team Meeting",
    "description": "Weekly sync meeting",
    "start_time": "2024-01-15T10:00:00Z",
    "end_time": "2024-01-15T11:00:00Z",
    "location": "Conference Room A",
    "is_all_day": false
  }'
```

### List All Events

```bash
curl "http://localhost:8000/calendar/?page=1&page_size=10"
```

### Get a Specific Event

```bash
curl "http://localhost:8000/calendar/1"
```

### Update an Event

```bash
curl -X PUT "http://localhost:8000/calendar/1" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Team Meeting",
    "location": "Conference Room B"
  }'
```

### Delete an Event

```bash
curl -X DELETE "http://localhost:8000/calendar/1"
```

## 🐍 Python Client Example

```python
import asyncio
import httpx
from datetime import datetime, timedelta

async def main():
    base_url = "http://localhost:8000"

    async with httpx.AsyncClient() as client:
        # Create an event
        event_data = {
            "title": "Morning Standup",
            "description": "Daily standup meeting",
            "start_time": datetime.now().isoformat(),
            "end_time": (datetime.now() + timedelta(minutes=15)).isoformat(),
            "location": "Video Call",
            "is_all_day": False
        }

        response = await client.post(f"{base_url}/calendar/", json=event_data)
        event = response.json()
        print(f"✅ Created event ID: {event['id']}")

        # List events
        response = await client.get(f"{base_url}/calendar/", params={"page": 1, "page_size": 10})
        events = response.json()
        print(f"📅 Total events: {events['total']}")

        # Get specific event
        event_id = event['id']
        response = await client.get(f"{base_url}/calendar/{event_id}")
        event_detail = response.json()
        print(f"📝 Event: {event_detail['title']}")

        # Update event
        update_data = {"title": "Updated Morning Standup"}
        response = await client.put(f"{base_url}/calendar/{event_id}", json=update_data)
        updated_event = response.json()
        print(f"✏️  Updated title: {updated_event['title']}")

        # Delete event
        response = await client.delete(f"{base_url}/calendar/{event_id}")
        print(f"🗑️  Deleted event ID: {event_id}")

if __name__ == "__main__":
    asyncio.run(main())
```

## 🔧 Integration with Your FastAPI App

Add the calendar router to your existing FastAPI application:

```python
from fastapi import FastAPI
from calender import router as calendar_router

app = FastAPI()

# Include the calendar router
app.include_router(calendar_router)
```

Don't forget to configure the database dependency! See `example_integration.py` for a complete example.

## 📊 Database Schema

The calendar uses a single table `calendar_events` with the following structure:

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| id | INTEGER | NO | AUTO |
| title | VARCHAR(255) | NO | - |
| description | TEXT | YES | NULL |
| start_time | TIMESTAMP WITH TZ | NO | - |
| end_time | TIMESTAMP WITH TZ | NO | - |
| location | VARCHAR(255) | YES | NULL |
| is_all_day | BOOLEAN | NO | FALSE |
| created_at | TIMESTAMP WITH TZ | NO | NOW() |
| updated_at | TIMESTAMP WITH TZ | NO | NOW() |

**Indexes:**
- Primary key on `id`
- Index on `title`
- Index on `start_time`

## 🧪 Testing

Test the health endpoint:

```bash
curl http://localhost:8000/health
```

Expected response:
```json
{"status": "healthy"}
```

## 📚 Next Steps

1. **Add Authentication**: Implement user authentication and authorization
2. **Add Recurring Events**: Extend the model to support recurring events
3. **Add Event Reminders**: Implement notification system
4. **Add Event Categories**: Tag events with categories
5. **Add Event Participants**: Link events to users/attendees

## 🐛 Troubleshooting

### Database Connection Error

Make sure PostgreSQL is running:
```bash
sudo service postgresql start
```

### Import Error

Make sure you're in the correct directory and all dependencies are installed:
```bash
pip install -r requirements.txt
```

### Port Already in Use

Change the port in `example_integration.py`:
```python
uvicorn.run("example_integration:app", host="0.0.0.0", port=8001)
```

## 📖 Additional Resources

- See `README.md` for detailed API documentation
- Check `alembic_migration_example.py` for database migration setup
- Visit http://localhost:8000/docs for interactive API documentation

---

**Happy Coding!** 🎉
