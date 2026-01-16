import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import CalendarView from '@/components/Calendar/CalendarView';
import EventList from '@/components/Events/EventList';
import EventDetail from '@/components/Events/EventDetail';
import './App.css';

/**
 * Main application component
 * Configures routing and application layout
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/calendar" replace />} />
          <Route path="calendar" element={<CalendarView />} />
          <Route path="events" element={<EventList />} />
          <Route path="events/:eventId" element={<EventDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
