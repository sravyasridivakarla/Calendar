/**
 * Custom hook for calendar view state and navigation
 */

import { useState, useCallback, useMemo } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addMonths,
  addWeeks,
  addDays,
  subMonths,
  subWeeks,
  subDays,
} from 'date-fns';
import type { CalendarView } from '@/types';

interface UseCalendarOptions {
  initialDate?: Date;
  initialView?: CalendarView;
}

/**
 * Hook for managing calendar state and navigation
 */
export const useCalendar = (options: UseCalendarOptions = {}) => {
  const [currentDate, setCurrentDate] = useState<Date>(
    options.initialDate || new Date()
  );
  const [view, setView] = useState<CalendarView>(
    options.initialView || CalendarView.MONTH
  );

  /**
   * Calculate the date range for the current view
   */
  const dateRange = useMemo(() => {
    let start: Date;
    let end: Date;

    switch (view) {
      case CalendarView.DAY:
        start = new Date(currentDate);
        start.setHours(0, 0, 0, 0);
        end = new Date(currentDate);
        end.setHours(23, 59, 59, 999);
        break;

      case CalendarView.WEEK:
        start = startOfWeek(currentDate);
        end = endOfWeek(currentDate);
        break;

      case CalendarView.MONTH:
        // Include surrounding weeks to show complete calendar grid
        start = startOfWeek(startOfMonth(currentDate));
        end = endOfWeek(endOfMonth(currentDate));
        break;

      case CalendarView.YEAR:
        start = new Date(currentDate.getFullYear(), 0, 1);
        end = new Date(currentDate.getFullYear(), 11, 31, 23, 59, 59, 999);
        break;

      default:
        start = startOfMonth(currentDate);
        end = endOfMonth(currentDate);
    }

    return { start, end };
  }, [currentDate, view]);

  /**
   * Navigate to the next period
   */
  const goToNext = useCallback(() => {
    setCurrentDate((prev) => {
      switch (view) {
        case CalendarView.DAY:
          return addDays(prev, 1);
        case CalendarView.WEEK:
          return addWeeks(prev, 1);
        case CalendarView.MONTH:
          return addMonths(prev, 1);
        case CalendarView.YEAR:
          return new Date(prev.getFullYear() + 1, prev.getMonth(), prev.getDate());
        default:
          return prev;
      }
    });
  }, [view]);

  /**
   * Navigate to the previous period
   */
  const goToPrevious = useCallback(() => {
    setCurrentDate((prev) => {
      switch (view) {
        case CalendarView.DAY:
          return subDays(prev, 1);
        case CalendarView.WEEK:
          return subWeeks(prev, 1);
        case CalendarView.MONTH:
          return subMonths(prev, 1);
        case CalendarView.YEAR:
          return new Date(prev.getFullYear() - 1, prev.getMonth(), prev.getDate());
        default:
          return prev;
      }
    });
  }, [view]);

  /**
   * Navigate to today
   */
  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  /**
   * Navigate to a specific date
   */
  const goToDate = useCallback((date: Date) => {
    setCurrentDate(date);
  }, []);

  return {
    currentDate,
    view,
    setView,
    dateRange,
    goToNext,
    goToPrevious,
    goToToday,
    goToDate,
  };
};
