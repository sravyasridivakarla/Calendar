import { useParams, useNavigate } from 'react-router-dom';
import { useEvent, useDeleteEvent } from '@/hooks/useEvents';
import { formatDateTime } from '@/utils/dateUtils';
import './styles.css';

/**
 * Event detail component
 * Displays full details of a single event
 */
function EventDetail() {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();

  const { data: event, isLoading, error } = useEvent(eventId!);
  const deleteEvent = useDeleteEvent();

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent.mutateAsync(eventId!);
        navigate('/events');
      } catch (error) {
        console.error('Failed to delete event:', error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="event-detail">
        <div className="event-detail__loading">Loading event...</div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="event-detail">
        <div className="event-detail__error">Event not found</div>
      </div>
    );
  }

  return (
    <div className="event-detail">
      <div className="event-detail__header">
        <button
          onClick={() => navigate(-1)}
          className="event-detail__back"
        >
          ← Back
        </button>
      </div>

      <div className="event-detail__card">
        <div
          className="event-detail__color-bar"
          style={{ backgroundColor: event.color || '#4f46e5' }}
        />

        <div className="event-detail__content">
          <h1 className="event-detail__title">{event.title}</h1>

          {event.description && (
            <p className="event-detail__description">{event.description}</p>
          )}

          <div className="event-detail__info">
            <div className="event-detail__info-item">
              <span className="event-detail__info-label">Start Time</span>
              <span className="event-detail__info-value">
                {formatDateTime(event.start_time)}
              </span>
            </div>

            <div className="event-detail__info-item">
              <span className="event-detail__info-label">End Time</span>
              <span className="event-detail__info-value">
                {formatDateTime(event.end_time)}
              </span>
            </div>

            {event.location && (
              <div className="event-detail__info-item">
                <span className="event-detail__info-label">Location</span>
                <span className="event-detail__info-value">
                  📍 {event.location}
                </span>
              </div>
            )}

            <div className="event-detail__info-item">
              <span className="event-detail__info-label">All Day</span>
              <span className="event-detail__info-value">
                {event.all_day ? 'Yes' : 'No'}
              </span>
            </div>
          </div>

          <div className="event-detail__actions">
            <button
              onClick={handleDelete}
              className="event-detail__button event-detail__button--danger"
              disabled={deleteEvent.isPending}
            >
              {deleteEvent.isPending ? 'Deleting...' : 'Delete Event'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetail;
