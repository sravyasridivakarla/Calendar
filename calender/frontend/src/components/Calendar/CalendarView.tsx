import { useState } from 'react';
import { format, startOfMonth, endOfMonth } from 'date-fns';
import { useCalendarStore } from '@/store/calendarStore';
import { useEventsByDateRange } from '@/hooks/useEvents';
import CalendarGrid from './CalendarGrid';
import CalendarControls from './CalendarControls';
import EventModal from '../Events/EventModal';
import './styles.css';

/**
 * Main calendar view component
 * Displays the calendar grid and handles event interactions
 */
function CalendarView() {
  const { currentDate, view, isEventModalOpen } = useCalendarStore();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Fetch events for the current month
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);

  const { data: events = [], isLoading, error } = useEventsByDateRange(monthStart, monthEnd);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    useCalendarStore.getState().openEventModal();
  };

  const handleEventClick = (eventId: string) => {
    useCalendarStore.getState().setSelectedEventId(eventId);
    useCalendarStore.getState().openEventModal();
  };

  if (error) {
    return (
      <div className="calendar-view">
        <div className="calendar-view__error">
          <p>Error loading calendar events</p>
        </div>
      </div>
    );
  }

  return (
    <div className="calendar-view">
      <div className="calendar-view__header">
        <h1 className="calendar-view__title">
          {format(currentDate, 'MMMM yyyy')}
        </h1>
        <CalendarControls />
      </div>

      {view === 'month' && (
        <CalendarGrid
          currentDate={currentDate}
          events={events}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
          isLoading={isLoading}
        />
      )}

      {isEventModalOpen && (
        <EventModal
          isOpen={isEventModalOpen}
          onClose={() => useCalendarStore.getState().closeEventModal()}
          selectedDate={selectedDate}
        />
      )}
    </div>
  );
}

export default CalendarView;
