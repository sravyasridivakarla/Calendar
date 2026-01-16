import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import eventService from '@/services/eventService';
import type { Event, CreateEventDTO, UpdateEventDTO, EventQueryParams } from '@/types/event';

/**
 * Query key factory for events
 */
export const eventKeys = {
  all: ['events'] as const,
  lists: () => [...eventKeys.all, 'list'] as const,
  list: (params?: EventQueryParams) => [...eventKeys.lists(), params] as const,
  details: () => [...eventKeys.all, 'detail'] as const,
  detail: (id: string) => [...eventKeys.details(), id] as const,
  dateRange: (startDate: Date, endDate: Date) =>
    [...eventKeys.all, 'range', startDate.toISOString(), endDate.toISOString()] as const,
};

/**
 * Hook to fetch all events with optional filters
 */
export function useEvents(params?: EventQueryParams) {
  return useQuery({
    queryKey: eventKeys.list(params),
    queryFn: () => eventService.getEvents(params),
  });
}

/**
 * Hook to fetch a single event by ID
 */
export function useEvent(eventId: string) {
  return useQuery({
    queryKey: eventKeys.detail(eventId),
    queryFn: () => eventService.getEventById(eventId),
    enabled: !!eventId,
  });
}

/**
 * Hook to fetch events by date range
 */
export function useEventsByDateRange(startDate: Date, endDate: Date) {
  return useQuery({
    queryKey: eventKeys.dateRange(startDate, endDate),
    queryFn: () => eventService.getEventsByDateRange(startDate, endDate),
  });
}

/**
 * Hook to create a new event
 */
export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventData: CreateEventDTO) => eventService.createEvent(eventData),
    onSuccess: () => {
      // Invalidate and refetch events
      queryClient.invalidateQueries({ queryKey: eventKeys.lists() });
    },
  });
}

/**
 * Hook to update an existing event
 */
export function useUpdateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ eventId, eventData }: { eventId: string; eventData: UpdateEventDTO }) =>
      eventService.updateEvent(eventId, eventData),
    onSuccess: (_, { eventId }) => {
      // Invalidate specific event and lists
      queryClient.invalidateQueries({ queryKey: eventKeys.detail(eventId) });
      queryClient.invalidateQueries({ queryKey: eventKeys.lists() });
    },
  });
}

/**
 * Hook to delete an event
 */
export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => eventService.deleteEvent(eventId),
    onSuccess: () => {
      // Invalidate all event lists
      queryClient.invalidateQueries({ queryKey: eventKeys.lists() });
    },
  });
}
