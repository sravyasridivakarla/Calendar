/**
 * Event service for managing calendar events
 */

import apiClient from './api';
import type {
  Event,
  CreateEventPayload,
  UpdateEventPayload,
  ApiResponse,
  PaginatedResponse,
  EventFilters,
} from '@/types';

/**
 * Fetch all events with optional filters
 */
export const fetchEvents = async (
  filters?: EventFilters
): Promise<Event[]> => {
  const params = new URLSearchParams();

  if (filters?.dateRange) {
    params.append('start', filters.dateRange.start.toISOString());
    params.append('end', filters.dateRange.end.toISOString());
  }

  if (filters?.category) {
    params.append('category', filters.category);
  }

  if (filters?.search) {
    params.append('search', filters.search);
  }

  const response = await apiClient.get<ApiResponse<Event[]>>(
    `/events?${params.toString()}`
  );
  return response.data.data;
};

/**
 * Fetch a single event by ID
 */
export const fetchEventById = async (eventId: string): Promise<Event> => {
  const response = await apiClient.get<ApiResponse<Event>>(`/events/${eventId}`);
  return response.data.data;
};

/**
 * Create a new event
 */
export const createEvent = async (
  eventData: CreateEventPayload
): Promise<Event> => {
  const response = await apiClient.post<ApiResponse<Event>>('/events', eventData);
  return response.data.data;
};

/**
 * Update an existing event
 */
export const updateEvent = async (
  eventId: string,
  eventData: UpdateEventPayload
): Promise<Event> => {
  const response = await apiClient.patch<ApiResponse<Event>>(
    `/events/${eventId}`,
    eventData
  );
  return response.data.data;
};

/**
 * Delete an event
 */
export const deleteEvent = async (eventId: string): Promise<void> => {
  await apiClient.delete(`/events/${eventId}`);
};

/**
 * Fetch events for a specific date range (optimized for calendar views)
 */
export const fetchEventsByDateRange = async (
  startDate: Date,
  endDate: Date
): Promise<Event[]> => {
  const response = await apiClient.get<ApiResponse<Event[]>>('/events/range', {
    params: {
      start: startDate.toISOString(),
      end: endDate.toISOString(),
    },
  });
  return response.data.data;
};

/**
 * Search events by keyword
 */
export const searchEvents = async (
  query: string,
  page = 1,
  pageSize = 20
): Promise<PaginatedResponse<Event>> => {
  const response = await apiClient.get<PaginatedResponse<Event>>('/events/search', {
    params: { q: query, page, pageSize },
  });
  return response.data;
};

/**
 * Bulk delete multiple events
 */
export const bulkDeleteEvents = async (eventIds: string[]): Promise<void> => {
  await apiClient.post('/events/bulk-delete', { eventIds });
};
