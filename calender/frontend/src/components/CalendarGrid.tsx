/**
 * CalendarGrid component - Displays the main calendar grid view
 */

import React from 'react';
import { format, isSameMonth, isSameDay } from 'date-fns';
import type { Event } from '@/types';
import { isDateToday, isSameDayCheck } from '@/utils/dateUtils';
import { getEventColor, groupEventsByDate } from '@/utils/eventUtils';
import './CalendarGrid.css';

interface CalendarGridProps {
  /** Array of dates to display in the grid */
  dates: Date[];
  /** Current month reference date */
  currentMonth: Date;
  /** Events to display */
  events: Event[];
  /** Callback when a date is clicked */
  onDateClick?: (date: Date) => void;
  /** Callback when an event is clicked */
  onEventClick?: (event: Event) => void;
}

/**
 * Renders a calendar grid with dates and events
 */
export const CalendarGrid: React.FC<CalendarGridProps> = ({
  dates,
  currentMonth,
  events,
  onDateClick,
  onEventClick,
}) => {
  const eventsByDate = groupEventsByDate(events);

  const handleDateClick = (date: Date) => {
    onDateClick?.(date);
  };

  const handleEventClick = (event: Event, e: React.MouseEvent) => {
    e.stopPropagation();
    onEventClick?.(event);
  };

  const getEventsForDate = (date: Date): Event[] => {
    const dateKey = format(date, 'yyyy-MM-dd');
    return eventsByDate.get(new Date(dateKey + 'T00:00:00').toISOString()) || [];
  };

  return (
    <div className="calendar-grid">
      {dates.map((date, index) => {
        const isCurrentMonth = isSameMonth(date, currentMonth);
        const isToday = isDateToday(date);
        const dayEvents = getEventsForDate(date);

        return (
          <div
            key={index}
            className={`calendar-day ${!isCurrentMonth ? 'other-month' : ''} ${
              isToday ? 'today' : ''
            }`}
            onClick={() => handleDateClick(date)}
          >
            <div className="day-header">
              <span className="day-number">{format(date, 'd')}</span>
            </div>
            <div className="day-events">
              {dayEvents.slice(0, 3).map((event) => (
                <div
                  key={event.id}
                  className="event-item"
                  style={{ backgroundColor: getEventColor(event) }}
                  onClick={(e) => handleEventClick(event, e)}
                  title={event.title}
                >
                  <span className="event-title">{event.title}</span>
                </div>
              ))}
              {dayEvents.length > 3 && (
                <div className="event-more">+{dayEvents.length - 3} more</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
