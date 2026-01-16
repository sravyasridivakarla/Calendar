import apiClient from './api';
import type { Event, CreateEventDTO, UpdateEventDTO, EventQueryParams } from '@/types/event';
import type { PaginatedResponse } from '@/types/api';

/**
 * Event service for managing calendar events
 */
class EventService {
  private readonly basePath = '/events';

  /**
   * Fetch all events with optional filters
   */
  async getEvents(params?: EventQueryParams): Promise<PaginatedResponse<Event>> {
    const response = await apiClient.get<PaginatedResponse<Event>>(this.basePath, {
      params,
    });
    return response.data;
  }

  /**
   * Fetch a single event by ID
   */
  async getEventById(eventId: string): Promise<Event> {
    const response = await apiClient.get<Event>(`${this.basePath}/${eventId}`);
    return response.data;
  }

  /**
   * Create a new event
   */
  async createEvent(eventData: CreateEventDTO): Promise<Event> {
    const response = await apiClient.post<Event>(this.basePath, eventData);
    return response.data;
  }

  /**
   * Update an existing event
   */
  async updateEvent(eventId: string, eventData: UpdateEventDTO): Promise<Event> {
    const response = await apiClient.put<Event>(`${this.basePath}/${eventId}`, eventData);
    return response.data;
  }

  /**
   * Delete an event
   */
  async deleteEvent(eventId: string): Promise<void> {
    await apiClient.delete(`${this.basePath}/${eventId}`);
  }

  /**
   * Get events for a specific date range
   */
  async getEventsByDateRange(startDate: Date, endDate: Date): Promise<Event[]> {
    const response = await apiClient.get<Event[]>(`${this.basePath}/range`, {
      params: {
        start_date: startDate.toISOString(),
        end_date: endDate.toISOString(),
      },
    });
    return response.data;
  }
}

export default new EventService();
