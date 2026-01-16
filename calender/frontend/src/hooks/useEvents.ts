/**
 * Custom hook for managing calendar events with React Query
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  Event,
  CreateEventPayload,
  UpdateEventPayload,
  EventFilters,
} from '@/types';
import {
  fetchEvents,
  fetchEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  fetchEventsByDateRange,
} from '@/services/eventService';

/**
 * Query key factory for events
 */
export const eventKeys = {
  all: ['events'] as const,
  lists: () => [...eventKeys.all, 'list'] as const,
  list: (filters?: EventFilters) => [...eventKeys.lists(), filters] as const,
  details: () => [...eventKeys.all, 'detail'] as const,
  detail: (id: string) => [...eventKeys.details(), id] as const,
  dateRange: (start: Date, end: Date) =>
    [...eventKeys.all, 'range', start.toISOString(), end.toISOString()] as const,
};

/**
 * Hook to fetch all events with optional filters
 */
export const useEvents = (filters?: EventFilters) => {
  return useQuery({
    queryKey: eventKeys.list(filters),
    queryFn: () => fetchEvents(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

/**
 * Hook to fetch a single event by ID
 */
export const useEvent = (eventId: string) => {
  return useQuery({
    queryKey: eventKeys.detail(eventId),
    queryFn: () => fetchEventById(eventId),
    enabled: !!eventId,
  });
};

/**
 * Hook to fetch events within a date range
 */
export const useEventsByDateRange = (startDate: Date, endDate: Date) => {
  return useQuery({
    queryKey: eventKeys.dateRange(startDate, endDate),
    queryFn: () => fetchEventsByDateRange(startDate, endDate),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

/**
 * Hook to create a new event
 */
export const useCreateEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventData: CreateEventPayload) => createEvent(eventData),
    onSuccess: () => {
      // Invalidate all event queries to refetch
      queryClient.invalidateQueries({ queryKey: eventKeys.all });
    },
  });
};

/**
 * Hook to update an existing event
 */
export const useUpdateEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      eventId,
      eventData,
    }: {
      eventId: string;
      eventData: UpdateEventPayload;
    }) => updateEvent(eventId, eventData),
    onSuccess: (data) => {
      // Update the specific event in cache
      queryClient.setQueryData(eventKeys.detail(data.id), data);
      // Invalidate list queries to refetch
      queryClient.invalidateQueries({ queryKey: eventKeys.lists() });
    },
  });
};

/**
 * Hook to delete an event
 */
export const useDeleteEvent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => deleteEvent(eventId),
    onSuccess: (_, eventId) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: eventKeys.detail(eventId) });
      // Invalidate list queries to refetch
      queryClient.invalidateQueries({ queryKey: eventKeys.lists() });
    },
  });
};
