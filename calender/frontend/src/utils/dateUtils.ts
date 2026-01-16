/**
 * Date utility functions for calendar operations
 */

import {
  format,
  parseISO,
  isToday,
  isSameDay,
  isSameMonth,
  startOfDay,
  endOfDay,
  isWithinInterval,
} from 'date-fns';

/**
 * Format date for display
 */
export const formatDate = (date: Date | string, formatStr = 'PPP'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

/**
 * Format time for display
 */
export const formatTime = (date: Date | string, use24Hour = false): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, use24Hour ? 'HH:mm' : 'h:mm a');
};

/**
 * Format date and time together
 */
export const formatDateTime = (
  date: Date | string,
  use24Hour = false
): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const timeFormat = use24Hour ? 'HH:mm' : 'h:mm a';
  return format(dateObj, `PPP 'at' ${timeFormat}`);
};

/**
 * Format date range for display
 */
export const formatDateRange = (
  startDate: Date | string,
  endDate: Date | string,
  use24Hour = false
): string => {
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;

  if (isSameDay(start, end)) {
    // Same day: "Jan 1, 2024, 9:00 AM - 5:00 PM"
    const timeFormat = use24Hour ? 'HH:mm' : 'h:mm a';
    return `${format(start, 'PPP')}, ${format(start, timeFormat)} - ${format(
      end,
      timeFormat
    )}`;
  } else {
    // Different days: "Jan 1, 2024, 9:00 AM - Jan 2, 2024, 5:00 PM"
    return `${formatDateTime(start, use24Hour)} - ${formatDateTime(end, use24Hour)}`;
  }
};

/**
 * Check if date is today
 */
export const isDateToday = (date: Date | string): boolean => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isToday(dateObj);
};

/**
 * Check if two dates are the same day
 */
export const isSameDayCheck = (
  date1: Date | string,
  date2: Date | string
): boolean => {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return isSameDay(d1, d2);
};

/**
 * Check if date is in the same month as reference date
 */
export const isSameMonthCheck = (
  date: Date | string,
  referenceDate: Date | string
): boolean => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  const ref = typeof referenceDate === 'string' ? parseISO(referenceDate) : referenceDate;
  return isSameMonth(d, ref);
};

/**
 * Check if an event falls within a date range
 */
export const isEventInRange = (
  eventStart: Date | string,
  eventEnd: Date | string,
  rangeStart: Date,
  rangeEnd: Date
): boolean => {
  const start = typeof eventStart === 'string' ? parseISO(eventStart) : eventStart;
  const end = typeof eventEnd === 'string' ? parseISO(eventEnd) : eventEnd;

  // Check if event overlaps with the range
  return (
    isWithinInterval(start, { start: rangeStart, end: rangeEnd }) ||
    isWithinInterval(end, { start: rangeStart, end: rangeEnd }) ||
    (start < rangeStart && end > rangeEnd)
  );
};

/**
 * Get the start of day for a date
 */
export const getStartOfDay = (date: Date | string): Date => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return startOfDay(dateObj);
};

/**
 * Get the end of day for a date
 */
export const getEndOfDay = (date: Date | string): Date => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return endOfDay(dateObj);
};

/**
 * Calculate duration between two dates in minutes
 */
export const getEventDurationMinutes = (
  startDate: Date | string,
  endDate: Date | string
): number => {
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  return Math.floor((end.getTime() - start.getTime()) / (1000 * 60));
};

/**
 * Format duration in a human-readable way
 */
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) {
    return `${mins} min`;
  } else if (mins === 0) {
    return `${hours} hr`;
  } else {
    return `${hours} hr ${mins} min`;
  }
};
