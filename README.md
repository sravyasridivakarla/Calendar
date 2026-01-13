# Calendar

A calendar application built with FastAPI and PostgreSQL.

## Features

- **User Management**: User registration, authentication, and profile management
- **Calendar Management**: Create and manage multiple calendars per user
- **Event Management**: Create, update, and delete events with time management
- **Authentication**: JWT-based authentication system
- **RESTful API**: Clean and well-documented API endpoints
- **Database**: PostgreSQL with async SQLAlchemy ORM
- **Type Safety**: Full type hints and Pydantic validation

## Technology Stack

- **FastAPI**: Modern, fast web framework for building APIs
- **PostgreSQL**: Robust relational database
- **SQLAlchemy 2.0**: Async ORM with full type support
- **Pydantic**: Data validation using Python type hints
- **JWT**: Secure token-based authentication
- **Uvicorn**: Lightning-fast ASGI server

## Project Structure

```
calender/
├── api/
│   ├── v1/
│   │   ├── endpoints/
│   │   │   ├── auth.py         # Authentication endpoints
│   │   │   ├── users.py        # User management endpoints
│   │   │   ├── calendars.py    # Calendar endpoints
│   │   │   └── events.py       # Event endpoints
│   │   └── router.py           # API router configuration
│   └── dependencies.py         # Common dependencies
├── core/
│   ├── config.py              # Application settings
│   └── security.py            # Security utilities
├── db/
│   ├── base.py                # Database base class
│   └── session.py             # Database session management
├── models/
│   ├── user.py                # User database model
│   ├── calendar.py            # Calendar database model
│   └── event.py               # Event database model
├── schemas/
│   ├── user.py                # User Pydantic schemas
│   ├── calendar.py            # Calendar Pydantic schemas
│   ├── event.py               # Event Pydantic schemas
│   └── token.py               # Token schemas
├── services/
│   ├── user_service.py        # User business logic
│   ├── calendar_service.py    # Calendar business logic
│   └── event_service.py       # Event business logic
└── main.py                    # Application entry point
```

## Setup

### Prerequisites

- Python 3.11+
- PostgreSQL 14+

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd calendar
   ```

2. **Create a virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Set up PostgreSQL database**
   ```bash
   createdb calendar
   ```

### Running the Application

**Development mode with auto-reload:**
```bash
python run.py
```

**Or using uvicorn directly:**
```bash
uvicorn calender.main:app --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the application is running, you can access:

- **Interactive API docs (Swagger UI)**: http://localhost:8000/docs
- **Alternative API docs (ReDoc)**: http://localhost:8000/redoc
- **OpenAPI schema**: http://localhost:8000/api/v1/openapi.json

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - Login and get access token
- `POST /api/v1/auth/refresh` - Refresh access token

### Users
- `POST /api/v1/users/` - Create new user
- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update current user profile
- `GET /api/v1/users/{user_id}` - Get user by ID
- `GET /api/v1/users/` - List all users (admin only)
- `DELETE /api/v1/users/{user_id}` - Delete user (admin only)

### Calendars
- `POST /api/v1/calendars/` - Create new calendar
- `GET /api/v1/calendars/` - List user's calendars
- `GET /api/v1/calendars/{calendar_id}` - Get calendar by ID
- `PUT /api/v1/calendars/{calendar_id}` - Update calendar
- `DELETE /api/v1/calendars/{calendar_id}` - Delete calendar

### Events
- `POST /api/v1/events/` - Create new event
- `GET /api/v1/events/` - List events with filters
- `GET /api/v1/events/{event_id}` - Get event by ID
- `PUT /api/v1/events/{event_id}` - Update event
- `DELETE /api/v1/events/{event_id}` - Delete event

## Usage Example

### 1. Register a new user
```bash
curl -X POST "http://localhost:8000/api/v1/users/" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "john_doe",
    "password": "securepassword",
    "full_name": "John Doe"
  }'
```

### 2. Login
```bash
curl -X POST "http://localhost:8000/api/v1/auth/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=john_doe&password=securepassword"
```

### 3. Create a calendar (with token)
```bash
curl -X POST "http://localhost:8000/api/v1/calendars/" \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Work Calendar",
    "description": "My work schedule",
    "color": "#3B82F6"
  }'
```

### 4. Create an event
```bash
curl -X POST "http://localhost:8000/api/v1/events/" \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Team Meeting",
    "description": "Weekly sync",
    "start_time": "2024-01-15T10:00:00",
    "end_time": "2024-01-15T11:00:00",
    "location": "Conference Room A",
    "calendar_id": 1
  }'
```

## Environment Variables

Key configuration options in `.env`:

- `DATABASE_URL`: PostgreSQL connection string
- `SECRET_KEY`: Secret key for JWT encoding (change in production!)
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token expiration time
- `ALLOWED_ORIGINS`: CORS allowed origins

## Development

This repository is managed by the LogicPatterns Agent Orchestrator.

### Code Style
- Follow PEP 8 guidelines
- Use type hints throughout
- Write comprehensive docstrings
- Keep functions focused and single-purpose

### Best Practices
- Always use async/await for database operations
- Validate input with Pydantic schemas
- Handle errors appropriately with HTTP exceptions
- Use dependency injection for shared resources

## License

This project is licensed under the MIT License.
