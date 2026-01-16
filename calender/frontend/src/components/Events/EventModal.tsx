import { useState, useEffect } from 'react';
import { useCreateEvent, useUpdateEvent, useEvent } from '@/hooks/useEvents';
import { useCalendarStore } from '@/store/calendarStore';
import type { CreateEventDTO } from '@/types/event';
import './styles.css';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date | null;
}

/**
 * Event modal component
 * Handles creating and editing events
 */
function EventModal({ isOpen, onClose, selectedDate }: EventModalProps) {
  const { selectedEventId } = useCalendarStore();
  const { data: existingEvent } = useEvent(selectedEventId || '');

  const createEvent = useCreateEvent();
  const updateEvent = useUpdateEvent();

  const [formData, setFormData] = useState<CreateEventDTO>({
    title: '',
    description: '',
    start_time: '',
    end_time: '',
    location: '',
    color: '#4f46e5',
    all_day: false,
  });

  // Initialize form with existing event or selected date
  useEffect(() => {
    if (existingEvent) {
      setFormData({
        title: existingEvent.title,
        description: existingEvent.description || '',
        start_time: existingEvent.start_time,
        end_time: existingEvent.end_time,
        location: existingEvent.location || '',
        color: existingEvent.color || '#4f46e5',
        all_day: existingEvent.all_day,
      });
    } else if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      setFormData((prev) => ({
        ...prev,
        start_time: `${dateStr}T09:00`,
        end_time: `${dateStr}T10:00`,
      }));
    }
  }, [existingEvent, selectedDate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (selectedEventId) {
        await updateEvent.mutateAsync({
          eventId: selectedEventId,
          eventData: formData,
        });
      } else {
        await createEvent.mutateAsync(formData);
      }
      onClose();
    } catch (error) {
      console.error('Failed to save event:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2 className="modal__title">
            {selectedEventId ? 'Edit Event' : 'Create Event'}
          </h2>
          <button onClick={onClose} className="modal__close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal__form">
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Event title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input form-textarea"
              placeholder="Event description"
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="start_time" className="form-label">
                Start Time *
              </label>
              <input
                type="datetime-local"
                id="start_time"
                name="start_time"
                value={formData.start_time}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="end_time" className="form-label">
                End Time *
              </label>
              <input
                type="datetime-local"
                id="end_time"
                name="end_time"
                value={formData.end_time}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="location" className="form-label">
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="form-input"
              placeholder="Event location"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="color" className="form-label">
                Color
              </label>
              <input
                type="color"
                id="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                className="form-input form-input--color"
              />
            </div>

            <div className="form-group">
              <label className="form-checkbox">
                <input
                  type="checkbox"
                  name="all_day"
                  checked={formData.all_day}
                  onChange={handleChange}
                />
                <span>All day event</span>
              </label>
            </div>
          </div>

          <div className="modal__actions">
            <button
              type="button"
              onClick={onClose}
              className="modal__button modal__button--secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="modal__button modal__button--primary"
              disabled={createEvent.isPending || updateEvent.isPending}
            >
              {createEvent.isPending || updateEvent.isPending
                ? 'Saving...'
                : selectedEventId
                ? 'Update'
                : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EventModal;
