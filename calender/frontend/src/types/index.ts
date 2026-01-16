/**
 * Core type definitions for the Calendar application
 */

/**
 * Represents a calendar event
 */
export interface Event {
  id: string;
  title: string;
  description?: string;
  startDate: string; // ISO 8601 format
  endDate: string; // ISO 8601 format
  location?: string;
  attendees?: string[];
  isAllDay: boolean;
  category?: EventCategory;
  color?: string;
  reminders?: Reminder[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Event creation payload (without generated fields)
 */
export type CreateEventPayload = Omit<Event, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Event update payload (partial updates allowed)
 */
export type UpdateEventPayload = Partial<CreateEventPayload>;

/**
 * Event categories for organization
 */
export enum EventCategory {
  WORK = 'work',
  PERSONAL = 'personal',
  MEETING = 'meeting',
  BIRTHDAY = 'birthday',
  HOLIDAY = 'holiday',
  OTHER = 'other',
}

/**
 * Reminder configuration for events
 */
export interface Reminder {
  id: string;
  eventId: string;
  minutesBefore: number;
  method: ReminderMethod;
}

/**
 * Reminder delivery methods
 */
export enum ReminderMethod {
  EMAIL = 'email',
  NOTIFICATION = 'notification',
  SMS = 'sms',
}

/**
 * Calendar view modes
 */
export enum CalendarView {
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  YEAR = 'year',
  AGENDA = 'agenda',
}

/**
 * User profile information
 */
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  timezone: string;
  preferences: UserPreferences;
}

/**
 * User preferences for calendar display and behavior
 */
export interface UserPreferences {
  defaultView: CalendarView;
  weekStartsOn: number; // 0 = Sunday, 1 = Monday, etc.
  timeFormat: '12h' | '24h';
  theme: 'light' | 'dark' | 'auto';
  notifications: boolean;
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

/**
 * Error response from API
 */
export interface ApiError {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}

/**
 * Date range filter
 */
export interface DateRange {
  start: Date;
  end: Date;
}

/**
 * Event filter options
 */
export interface EventFilters {
  dateRange?: DateRange;
  category?: EventCategory;
  search?: string;
}
