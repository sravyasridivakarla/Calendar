/**
 * CalendarPage - Main calendar view page
 */

import React, { useState, useMemo } from 'react';
import { eachDayOfInterval, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';
import { CalendarHeader } from '@/components/CalendarHeader';
import { CalendarGrid } from '@/components/CalendarGrid';
import { EventModal } from '@/components/EventModal';
import { EventForm } from '@/components/EventForm';
import { useCalendar } from '@/hooks/useCalendar';
import { useEventsByDateRange, useCreateEvent } from '@/hooks/useEvents';
import { CalendarView, CreateEventPayload } from '@/types';
import { WEEKDAY_SHORT_NAMES } from '@/utils/constants';
import './CalendarPage.css';

/**
 * Main calendar page component
 */
export const CalendarPage: React.FC = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  const { currentDate, view, setView, dateRange, goToNext, goToPrevious, goToToday } =
    useCalendar();

  const { data: events = [], isLoading } = useEventsByDateRange(
    dateRange.start,
    dateRange.end
  );

  const createEventMutation = useCreateEvent();

  /**
   * Get dates to display in the calendar grid
   */
  const calendarDates = useMemo(() => {
    if (view === CalendarView.MONTH) {
      const start = startOfWeek(startOfMonth(currentDate));
      const end = endOfWeek(endOfMonth(currentDate));
      return eachDayOfInterval({ start, end });
    }
    return [];
  }, [currentDate, view]);

  /**
   * Handle date click in calendar
   */
  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setIsCreateModalOpen(true);
  };

  /**
   * Handle create event
   */
  const handleCreateEvent = (data: CreateEventPayload) => {
    createEventMutation.mutate(data, {
      onSuccess: () => {
        setIsCreateModalOpen(false);
        setSelectedDate(undefined);
      },
    });
  };

  /**
   * Handle modal close
   */
  const handleCloseModal = () => {
    setIsCreateModalOpen(false);
    setSelectedDate(undefined);
  };

  return (
    <div className="calendar-page">
      <CalendarHeader
        currentDate={currentDate}
        view={view}
        onViewChange={setView}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onToday={goToToday}
        onCreateEvent={() => setIsCreateModalOpen(true)}
      />

      <div className="calendar-content">
        {view === CalendarView.MONTH && (
          <>
            <div className="weekday-headers">
              {WEEKDAY_SHORT_NAMES.map((day) => (
                <div key={day} className="weekday-header">
                  {day}
                </div>
              ))}
            </div>
            {isLoading ? (
              <div className="loading-state">Loading events...</div>
            ) : (
              <CalendarGrid
                dates={calendarDates}
                currentMonth={currentDate}
                events={events}
                onDateClick={handleDateClick}
              />
            )}
          </>
        )}

        {view !== CalendarView.MONTH && (
          <div className="view-placeholder">
            <p>{view} view coming soon!</p>
          </div>
        )}
      </div>

      <EventModal
        isOpen={isCreateModalOpen}
        onClose={handleCloseModal}
        title={selectedDate ? `New Event on ${selectedDate.toDateString()}` : 'New Event'}
      >
        <EventForm
          initialStartDate={selectedDate}
          onSubmit={handleCreateEvent}
          onCancel={handleCloseModal}
          isLoading={createEventMutation.isPending}
        />
      </EventModal>
    </div>
  );
};
