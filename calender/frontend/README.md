# Calendar Frontend

A modern, responsive calendar application built with React, TypeScript, and Vite.

## Features

- 📅 Multiple calendar views (Day, Week, Month, Year, Agenda)
- 📝 Create, edit, and delete events
- 🎨 Color-coded event categories
- 🔍 Search and filter events
- 📱 Responsive design for mobile and desktop
- 🔐 User authentication
- ⚡ Fast and optimized with Vite

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Routing
- **TanStack Query** - Data fetching and caching
- **date-fns** - Date manipulation
- **Axios** - HTTP client

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create environment file:
   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your API URL:
   ```
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Build

Build for production:

```bash
npm run build
```

The build output will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint:

```bash
npm run lint
```

## Project Structure

```
calender/frontend/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── CalendarGrid.tsx
│   │   ├── CalendarHeader.tsx
│   │   ├── EventForm.tsx
│   │   └── EventModal.tsx
│   ├── pages/           # Page components
│   │   ├── CalendarPage.tsx
│   │   └── LoginPage.tsx
│   ├── hooks/           # Custom React hooks
│   │   ├── useCalendar.ts
│   │   ├── useEvents.ts
│   │   └── useUser.ts
│   ├── services/        # API service layer
│   │   ├── api.ts
│   │   ├── eventService.ts
│   │   └── userService.ts
│   ├── types/           # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/           # Utility functions
│   │   ├── constants.ts
│   │   ├── dateUtils.ts
│   │   └── eventUtils.ts
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── public/              # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Key Features

### Calendar Views

- **Month View**: Traditional monthly calendar grid
- **Week View**: Weekly schedule (coming soon)
- **Day View**: Single day detailed view (coming soon)
- **Year View**: Year overview (coming soon)
- **Agenda View**: List of upcoming events (coming soon)

### Event Management

- Create events with title, description, date/time, location, and category
- Edit existing events
- Delete events
- Color-coded categories
- All-day event support
- Event reminders (coming soon)

### User Features

- Authentication with JWT
- User preferences
- Timezone support
- Theme customization (coming soon)

## API Integration

The frontend communicates with the FastAPI backend through RESTful APIs:

- `GET /api/events` - Fetch events
- `POST /api/events` - Create event
- `PATCH /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

## Contributing

1. Follow the existing code style
2. Use TypeScript for type safety
3. Add proper JSDoc comments
4. Write clean, maintainable code
5. Test your changes before committing

## License

This project is part of the Calendar application.
