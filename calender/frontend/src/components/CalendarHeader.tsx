/**
 * CalendarHeader component - Navigation and view controls for calendar
 */

import React from 'react';
import { format } from 'date-fns';
import type { CalendarView } from '@/types';
import { CALENDAR_VIEWS } from '@/utils/constants';
import './CalendarHeader.css';

interface CalendarHeaderProps {
  /** Current date being displayed */
  currentDate: Date;
  /** Current calendar view */
  view: CalendarView;
  /** Callback to change view */
  onViewChange: (view: CalendarView) => void;
  /** Callback to navigate to previous period */
  onPrevious: () => void;
  /** Callback to navigate to next period */
  onNext: () => void;
  /** Callback to navigate to today */
  onToday: () => void;
  /** Callback to create new event */
  onCreateEvent?: () => void;
}

/**
 * Header component with navigation controls and view selector
 */
export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  view,
  onViewChange,
  onPrevious,
  onNext,
  onToday,
  onCreateEvent,
}) => {
  /**
   * Format the title based on current view
   */
  const getTitle = (): string => {
    switch (view) {
      case CalendarView.DAY:
        return format(currentDate, 'MMMM d, yyyy');
      case CalendarView.WEEK:
        return format(currentDate, 'MMMM yyyy');
      case CalendarView.MONTH:
        return format(currentDate, 'MMMM yyyy');
      case CalendarView.YEAR:
        return format(currentDate, 'yyyy');
      case CalendarView.AGENDA:
        return 'Agenda';
      default:
        return format(currentDate, 'MMMM yyyy');
    }
  };

  return (
    <div className="calendar-header">
      <div className="header-left">
        <button className="btn-today" onClick={onToday}>
          Today
        </button>
        <div className="navigation-buttons">
          <button className="btn-nav" onClick={onPrevious} aria-label="Previous">
            &#8249;
          </button>
          <button className="btn-nav" onClick={onNext} aria-label="Next">
            &#8250;
          </button>
        </div>
        <h1 className="calendar-title">{getTitle()}</h1>
      </div>

      <div className="header-right">
        <div className="view-selector">
          {CALENDAR_VIEWS.map((viewOption) => (
            <button
              key={viewOption.value}
              className={`view-button ${view === viewOption.value ? 'active' : ''}`}
              onClick={() => onViewChange(viewOption.value)}
            >
              {viewOption.label}
            </button>
          ))}
        </div>
        {onCreateEvent && (
          <button className="btn-create" onClick={onCreateEvent}>
            + New Event
          </button>
        )}
      </div>
    </div>
  );
};
