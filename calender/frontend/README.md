# Calendar Frontend

A modern, responsive calendar application built with React, TypeScript, and Vite.

## Features

- 📅 Interactive monthly calendar view
- 📝 Create, read, update, and delete events
- 🎨 Customizable event colors
- 📱 Responsive design for mobile and desktop
- ⚡ Fast development with Vite
- 🔄 Efficient data fetching with React Query
- 🎯 Type-safe with TypeScript

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Zustand** - State management
- **Axios** - HTTP client
- **date-fns** - Date manipulation

## Project Structure

```
src/
├── components/          # React components
│   ├── Calendar/       # Calendar view components
│   ├── Events/         # Event management components
│   └── Layout/         # Layout components
├── hooks/              # Custom React hooks
├── services/           # API services
├── store/              # Zustand stores
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── App.tsx             # Main app component
└── main.tsx            # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your API configuration:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Type Checking

Run TypeScript type checking:
```bash
npm run type-check
```

### Linting

Run ESLint:
```bash
npm run lint
```

## API Integration

The frontend expects the backend API to be running at the URL specified in `VITE_API_BASE_URL`.

### API Endpoints

- `GET /api/events` - List all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create new event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `GET /api/events/range` - Get events by date range

## Component Overview

### Calendar Components

- **CalendarView** - Main calendar container
- **CalendarGrid** - Calendar grid layout
- **CalendarDay** - Individual day cell
- **CalendarControls** - Navigation controls

### Event Components

- **EventList** - List view of all events
- **EventDetail** - Detailed event view
- **EventModal** - Create/edit event form

### Layout Components

- **Layout** - Main application layout
- **Header** - Navigation header

## State Management

The application uses:
- **Zustand** for UI state (calendar view, selected date)
- **React Query** for server state (events data)

## Styling

The application uses vanilla CSS with CSS custom properties for theming. Global styles are defined in `App.css` and `index.css`, while component-specific styles are co-located with components.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

This project is part of the Calendar application.
