import { isSameDay } from 'date-fns';
import { getMonthViewDays, getWeekDays, isInMonth, isToday } from '@/utils/dateUtils';
import type { Event } from '@/types/event';
import CalendarDay from './CalendarDay';
import './styles.css';

interface CalendarGridProps {
  currentDate: Date;
  events: Event[];
  onDateClick: (date: Date) => void;
  onEventClick: (eventId: string) => void;
  isLoading: boolean;
}

/**
 * Calendar grid component
 * Displays the calendar days in a grid layout
 */
function CalendarGrid({ currentDate, events, onDateClick, onEventClick, isLoading }: CalendarGridProps) {
  const days = getMonthViewDays(currentDate);
  const weekDays = getWeekDays();

  const getEventsForDay = (day: Date): Event[] => {
    return events.filter((event) => {
      const eventStart = new Date(event.start_time);
      return isSameDay(eventStart, day);
    });
  };

  return (
    <div className="calendar-grid">
      {/* Week day headers */}
      <div className="calendar-grid__header">
        {weekDays.map((day) => (
          <div key={day} className="calendar-grid__weekday">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="calendar-grid__body">
        {isLoading ? (
          <div className="calendar-grid__loading">
            <p>Loading calendar...</p>
          </div>
        ) : (
          days.map((day) => (
            <CalendarDay
              key={day.toISOString()}
              day={day}
              isCurrentMonth={isInMonth(day, currentDate)}
              isToday={isToday(day)}
              events={getEventsForDay(day)}
              onDateClick={onDateClick}
              onEventClick={onEventClick}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default CalendarGrid;
