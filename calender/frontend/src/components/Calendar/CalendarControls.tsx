import { useCalendarStore } from '@/store/calendarStore';
import './styles.css';

/**
 * Calendar navigation controls
 * Handles navigation between time periods and view changes
 */
function CalendarControls() {
  const { goToPreviousPeriod, goToNextPeriod, goToToday, openEventModal } = useCalendarStore();

  return (
    <div className="calendar-controls">
      <div className="calendar-controls__navigation">
        <button
          onClick={goToPreviousPeriod}
          className="calendar-controls__button"
          aria-label="Previous period"
        >
          ‹
        </button>

        <button
          onClick={goToToday}
          className="calendar-controls__button calendar-controls__button--today"
        >
          Today
        </button>

        <button
          onClick={goToNextPeriod}
          className="calendar-controls__button"
          aria-label="Next period"
        >
          ›
        </button>
      </div>

      <button
        onClick={openEventModal}
        className="calendar-controls__button calendar-controls__button--primary"
      >
        + New Event
      </button>
    </div>
  );
}

export default CalendarControls;
