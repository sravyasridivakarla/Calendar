# Calendar Frontend - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1️⃣ Install Dependencies

```bash
cd calender/frontend
npm install
```

### 2️⃣ Configure Environment

```bash
# Create environment file
cp .env.example .env

# Edit .env with your API URL (optional - defaults to localhost:8000)
# VITE_API_BASE_URL=http://localhost:8000/api
```

### 3️⃣ Start Development Server

```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

---

## 📦 What's Included

### ✅ **42 Files Created**
- 13 React components (TSX + CSS)
- 5 Pages
- 8 Custom hooks
- 6 Service files
- 5 Utility modules
- 5 Configuration files

### 🎨 **Features**
- Monthly calendar view with event display
- Create/edit events with form validation
- User authentication (login page)
- Responsive design (mobile + desktop)
- Type-safe TypeScript throughout
- React Query for data management

### 🛠 **Tech Stack**
- React 18 + TypeScript
- Vite (fast builds)
- React Router (routing)
- TanStack Query (data fetching)
- Axios (HTTP client)
- date-fns (date utilities)

---

## 🎯 Available Scripts

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 📁 Project Structure

```
calender/frontend/
├── src/
│   ├── components/     # UI components (CalendarGrid, EventForm, etc.)
│   ├── pages/          # Pages (CalendarPage, LoginPage)
│   ├── hooks/          # Custom hooks (useCalendar, useEvents, useUser)
│   ├── services/       # API services (eventService, userService)
│   ├── types/          # TypeScript types
│   ├── utils/          # Utilities (dateUtils, eventUtils)
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── public/             # Static assets
├── package.json        # Dependencies
├── vite.config.ts      # Vite configuration
└── tsconfig.json       # TypeScript config
```

---

## 🔌 API Requirements

The frontend expects a REST API at the configured base URL with these endpoints:

### Events
- `GET /api/events` - List events
- `POST /api/events` - Create event
- `PATCH /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### User
- `GET /api/users/me` - Get current user

---

## 🧪 Testing the Frontend (Without Backend)

While developing, you can:

1. **Mock API responses** - Uncomment mock data in service files
2. **Use MSW (Mock Service Worker)** - Install and configure
3. **Skip authentication** - Comment out ProtectedRoute in App.tsx

---

## 🎨 Customization

### Change Theme Colors

Edit component CSS files to customize colors:
- Primary: `#3b82f6` (blue)
- Success: `#10b981` (green)
- Danger: `#ef4444` (red)

### Add New Event Categories

Update `src/utils/constants.ts`:

```typescript
export const EVENT_CATEGORIES = [
  { value: EventCategory.WORK, label: 'Work' },
  // Add your categories here
];
```

### Modify Calendar Views

Implement views in `src/pages/CalendarPage.tsx`:
- Week view
- Day view
- Agenda view

---

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
# Edit vite.config.ts and change server.port
# Or use:
PORT=3001 npm run dev
```

### Build errors?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Type errors?
```bash
# Restart TypeScript server in your editor
# Or run:
npx tsc --noEmit
```

---

## 📚 Next Steps

1. **Set up backend API** (FastAPI recommended)
2. **Connect to database** (PostgreSQL)
3. **Test authentication** flow
4. **Add more features**:
   - Week/Day views
   - Drag-and-drop events
   - Recurring events
   - Event reminders
   - Dark mode

---

## 📖 Documentation

- **Full Documentation**: See `FRONTEND_IMPLEMENTATION.md`
- **README**: See `frontend/README.md`
- **API Docs**: (Create with backend implementation)

---

## 💡 Tips

✨ **Hot Module Replacement (HMR)** is enabled - changes appear instantly!

✨ **TypeScript intellisense** - Your IDE will show type hints everywhere

✨ **React DevTools** - Install browser extension for debugging

✨ **React Query DevTools** - Already configured, press bottom-left icon

---

## 🤝 Need Help?

- Check browser console for errors
- Review `FRONTEND_IMPLEMENTATION.md` for architecture details
- Verify API endpoints match expected format
- Ensure CORS is enabled on backend

---

## ✅ Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Environment configured (`.env` file)
- [ ] Dev server running (`npm run dev`)
- [ ] Browser opened to http://localhost:3000
- [ ] Backend API running (or mocked)
- [ ] Ready to develop! 🎉

---

**Happy Coding!** 🚀
