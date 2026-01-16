/**
 * EventForm component - Form for creating and editing events
 */

import React, { useState, useEffect } from 'react';
import type { Event, CreateEventPayload, EventCategory } from '@/types';
import { EVENT_CATEGORIES } from '@/utils/constants';
import './EventForm.css';

interface EventFormProps {
  /** Event to edit (undefined for new event) */
  event?: Event;
  /** Initial start date (for new events) */
  initialStartDate?: Date;
  /** Callback when form is submitted */
  onSubmit: (data: CreateEventPayload) => void;
  /** Callback when form is cancelled */
  onCancel: () => void;
  /** Whether the form is in loading state */
  isLoading?: boolean;
}

/**
 * Form component for creating and editing calendar events
 */
export const EventForm: React.FC<EventFormProps> = ({
  event,
  initialStartDate,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<CreateEventPayload>({
    title: event?.title || '',
    description: event?.description || '',
    startDate: event?.startDate || initialStartDate?.toISOString() || new Date().toISOString(),
    endDate: event?.endDate || new Date(Date.now() + 3600000).toISOString(),
    location: event?.location || '',
    isAllDay: event?.isAllDay || false,
    category: event?.category || EventCategory.OTHER,
    color: event?.color || '',
    attendees: event?.attendees || [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  /**
   * Validate form data
   */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (new Date(formData.startDate) >= new Date(formData.endDate)) {
      newErrors.endDate = 'End date must be after start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  /**
   * Handle input changes
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  /**
   * Format date for datetime-local input
   */
  const formatDateTimeLocal = (isoString: string): string => {
    return new Date(isoString).toISOString().slice(0, 16);
  };

  return (
    <form onSubmit={handleSubmit} className="event-form">
      <div className="form-group">
        <label htmlFor="title">
          Title <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={errors.title ? 'error' : ''}
          placeholder="Event title"
          required
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Event description"
          rows={3}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="startDate">
            Start Date <span className="required">*</span>
          </label>
          <input
            type="datetime-local"
            id="startDate"
            name="startDate"
            value={formatDateTimeLocal(formData.startDate)}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                startDate: new Date(e.target.value).toISOString(),
              }))
            }
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate">
            End Date <span className="required">*</span>
          </label>
          <input
            type="datetime-local"
            id="endDate"
            name="endDate"
            value={formatDateTimeLocal(formData.endDate)}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                endDate: new Date(e.target.value).toISOString(),
              }))
            }
            className={errors.endDate ? 'error' : ''}
            required
          />
          {errors.endDate && <span className="error-message">{errors.endDate}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isAllDay"
            checked={formData.isAllDay}
            onChange={handleChange}
          />
          <span>All day event</span>
        </label>
      </div>

      <div className="form-group">
        <label htmlFor="location">Location</label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Event location"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {EVENT_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="color">Custom Color</label>
          <input
            type="color"
            id="color"
            name="color"
            value={formData.color || '#3b82f6'}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn btn-secondary" disabled={isLoading}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? 'Saving...' : event ? 'Update Event' : 'Create Event'}
        </button>
      </div>
    </form>
  );
};
