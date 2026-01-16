/**
 * Event type definitions for calendar application
 */

/**
 * Represents a calendar event
 */
export interface Event {
  id: string;
  title: string;
  description?: string;
  start_time: string; // ISO 8601 format
  end_time: string; // ISO 8601 format
  location?: string;
  color?: string;
  all_day: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * Data required to create a new event
 */
export interface CreateEventDTO {
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  location?: string;
  color?: string;
  all_day?: boolean;
}

/**
 * Data for updating an existing event
 */
export interface UpdateEventDTO extends Partial<CreateEventDTO> {}

/**
 * Query parameters for fetching events
 */
export interface EventQueryParams {
  start_date?: string;
  end_date?: string;
  limit?: number;
  offset?: number;
}
