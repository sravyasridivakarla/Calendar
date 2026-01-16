/**
 * Utility functions for event operations
 */

import type { Event, EventCategory } from '@/types';
import { isEventInRange, getStartOfDay, getEndOfDay } from './dateUtils';

/**
 * Category colors for event display
 */
export const categoryColors: Record<EventCategory, string> = {
  [EventCategory.WORK]: '#3b82f6', // blue
  [EventCategory.PERSONAL]: '#8b5cf6', // purple
  [EventCategory.MEETING]: '#10b981', // green
  [EventCategory.BIRTHDAY]: '#f59e0b', // amber
  [EventCategory.HOLIDAY]: '#ef4444', // red
  [EventCategory.OTHER]: '#6b7280', // gray
};

/**
 * Get color for an event based on category or custom color
 */
export const getEventColor = (event: Event): string => {
  if (event.color) {
    return event.color;
  }
  if (event.category) {
    return categoryColors[event.category];
  }
  return categoryColors[EventCategory.OTHER];
};

/**
 * Filter events by date range
 */
export const filterEventsByDateRange = (
  events: Event[],
  startDate: Date,
  endDate: Date
): Event[] => {
  return events.filter((event) =>
    isEventInRange(event.startDate, event.endDate, startDate, endDate)
  );
};

/**
 * Group events by date
 */
export const groupEventsByDate = (events: Event[]): Map<string, Event[]> => {
  const grouped = new Map<string, Event[]>();

  events.forEach((event) => {
    const dateKey = getStartOfDay(event.startDate).toISOString();
    const existing = grouped.get(dateKey) || [];
    grouped.set(dateKey, [...existing, event]);
  });

  // Sort events within each date by start time
  grouped.forEach((eventList) => {
    eventList.sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
  });

  return grouped;
};

/**
 * Sort events by start date
 */
export const sortEventsByStartDate = (events: Event[]): Event[] => {
  return [...events].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
};

/**
 * Check if an event is currently happening
 */
export const isEventHappening = (event: Event): boolean => {
  const now = new Date();
  const start = new Date(event.startDate);
  const end = new Date(event.endDate);
  return now >= start && now <= end;
};

/**
 * Check if an event is in the past
 */
export const isEventPast = (event: Event): boolean => {
  const now = new Date();
  const end = new Date(event.endDate);
  return end < now;
};

/**
 * Check if an event is in the future
 */
export const isEventFuture = (event: Event): boolean => {
  const now = new Date();
  const start = new Date(event.startDate);
  return start > now;
};

/**
 * Filter events by category
 */
export const filterEventsByCategory = (
  events: Event[],
  category: EventCategory
): Event[] => {
  return events.filter((event) => event.category === category);
};

/**
 * Search events by keyword (title or description)
 */
export const searchEvents = (events: Event[], query: string): Event[] => {
  const lowerQuery = query.toLowerCase();
  return events.filter(
    (event) =>
      event.title.toLowerCase().includes(lowerQuery) ||
      event.description?.toLowerCase().includes(lowerQuery) ||
      event.location?.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Check if two events overlap in time
 */
export const doEventsOverlap = (event1: Event, event2: Event): boolean => {
  const start1 = new Date(event1.startDate);
  const end1 = new Date(event1.endDate);
  const start2 = new Date(event2.startDate);
  const end2 = new Date(event2.endDate);

  return start1 < end2 && start2 < end1;
};

/**
 * Find overlapping events for a given event
 */
export const findOverlappingEvents = (
  event: Event,
  allEvents: Event[]
): Event[] => {
  return allEvents.filter(
    (otherEvent) =>
      otherEvent.id !== event.id && doEventsOverlap(event, otherEvent)
  );
};

/**
 * Calculate event position for day/week view (to handle overlapping)
 */
export const calculateEventPositions = (
  events: Event[]
): Array<Event & { column: number; columnCount: number }> => {
  const sortedEvents = sortEventsByStartDate(events);
  const positioned: Array<Event & { column: number; columnCount: number }> = [];

  sortedEvents.forEach((event) => {
    const overlapping = positioned.filter((e) => doEventsOverlap(event, e));
    const usedColumns = new Set(overlapping.map((e) => e.column));

    // Find first available column
    let column = 0;
    while (usedColumns.has(column)) {
      column++;
    }

    const columnCount = Math.max(column + 1, ...overlapping.map((e) => e.columnCount));

    // Update column count for all overlapping events
    overlapping.forEach((e) => {
      e.columnCount = Math.max(e.columnCount, columnCount);
    });

    positioned.push({ ...event, column, columnCount });
  });

  return positioned;
};
