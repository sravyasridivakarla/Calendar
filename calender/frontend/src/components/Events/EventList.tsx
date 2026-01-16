import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '@/hooks/useEvents';
import { formatDateTime } from '@/utils/dateUtils';
import './styles.css';

/**
 * Event list component
 * Displays all events in a list format
 */
function EventList() {
  const [params] = useState({ limit: 50, offset: 0 });
  const { data, isLoading, error } = useEvents(params);

  if (isLoading) {
    return (
      <div className="event-list">
        <div className="event-list__loading">Loading events...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="event-list">
        <div className="event-list__error">Error loading events</div>
      </div>
    );
  }

  const events = data?.items || [];

  return (
    <div className="event-list">
      <div className="event-list__header">
        <h1 className="event-list__title">All Events</h1>
        <p className="event-list__count">
          {data?.total || 0} {data?.total === 1 ? 'event' : 'events'}
        </p>
      </div>

      {events.length === 0 ? (
        <div className="event-list__empty">
          <p>No events found</p>
          <p className="event-list__empty-hint">
            Create your first event using the calendar view
          </p>
        </div>
      ) : (
        <div className="event-list__grid">
          {events.map((event) => (
            <Link
              key={event.id}
              to={`/events/${event.id}`}
              className="event-card"
            >
              <div
                className="event-card__color"
                style={{ backgroundColor: event.color || '#4f46e5' }}
              />
              <div className="event-card__content">
                <h3 className="event-card__title">{event.title}</h3>
                {event.description && (
                  <p className="event-card__description">{event.description}</p>
                )}
                <div className="event-card__details">
                  <span className="event-card__time">
                    📅 {formatDateTime(event.start_time)}
                  </span>
                  {event.location && (
                    <span className="event-card__location">
                      📍 {event.location}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default EventList;
