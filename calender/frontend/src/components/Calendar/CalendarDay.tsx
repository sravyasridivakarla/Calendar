import { format } from 'date-fns';
import type { Event } from '@/types/event';
import './styles.css';

interface CalendarDayProps {
  day: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: Event[];
  onDateClick: (date: Date) => void;
  onEventClick: (eventId: string) => void;
}

/**
 * Individual calendar day cell
 * Displays the day number and associated events
 */
function CalendarDay({
  day,
  isCurrentMonth,
  isToday,
  events,
  onDateClick,
  onEventClick
}: CalendarDayProps) {
  const dayClasses = [
    'calendar-day',
    !isCurrentMonth && 'calendar-day--outside',
    isToday && 'calendar-day--today',
  ].filter(Boolean).join(' ');

  const handleDayClick = () => {
    onDateClick(day);
  };

  const handleEventClick = (e: React.MouseEvent, eventId: string) => {
    e.stopPropagation();
    onEventClick(eventId);
  };

  return (
    <div className={dayClasses} onClick={handleDayClick}>
      <div className="calendar-day__header">
        <span className="calendar-day__number">
          {format(day, 'd')}
        </span>
      </div>

      {events.length > 0 && (
        <div className="calendar-day__events">
          {events.slice(0, 3).map((event) => (
            <div
              key={event.id}
              className="calendar-day__event"
              style={{ backgroundColor: event.color || '#4f46e5' }}
              onClick={(e) => handleEventClick(e, event.id)}
              title={event.title}
            >
              <span className="calendar-day__event-title">
                {event.title}
              </span>
            </div>
          ))}
          {events.length > 3 && (
            <div className="calendar-day__event-more">
              +{events.length - 3} more
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default CalendarDay;
