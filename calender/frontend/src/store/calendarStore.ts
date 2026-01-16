import { create } from 'zustand';
import { addMonths, subMonths, startOfMonth, endOfMonth } from 'date-fns';

/**
 * Calendar view types
 */
export type CalendarView = 'month' | 'week' | 'day' | 'list';

/**
 * Calendar state interface
 */
interface CalendarState {
  currentDate: Date;
  view: CalendarView;
  selectedEventId: string | null;
  isEventModalOpen: boolean;

  // Actions
  setCurrentDate: (date: Date) => void;
  setView: (view: CalendarView) => void;
  goToToday: () => void;
  goToNextPeriod: () => void;
  goToPreviousPeriod: () => void;
  setSelectedEventId: (id: string | null) => void;
  openEventModal: () => void;
  closeEventModal: () => void;
}

/**
 * Zustand store for calendar state management
 */
export const useCalendarStore = create<CalendarState>((set, get) => ({
  currentDate: new Date(),
  view: 'month',
  selectedEventId: null,
  isEventModalOpen: false,

  setCurrentDate: (date) => set({ currentDate: date }),

  setView: (view) => set({ view }),

  goToToday: () => set({ currentDate: new Date() }),

  goToNextPeriod: () => {
    const { currentDate, view } = get();
    let newDate: Date;

    switch (view) {
      case 'month':
        newDate = addMonths(currentDate, 1);
        break;
      case 'week':
        newDate = new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000);
        break;
      case 'day':
        newDate = new Date(currentDate.getTime() + 24 * 60 * 60 * 1000);
        break;
      default:
        newDate = addMonths(currentDate, 1);
    }

    set({ currentDate: newDate });
  },

  goToPreviousPeriod: () => {
    const { currentDate, view } = get();
    let newDate: Date;

    switch (view) {
      case 'month':
        newDate = subMonths(currentDate, 1);
        break;
      case 'week':
        newDate = new Date(currentDate.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'day':
        newDate = new Date(currentDate.getTime() - 24 * 60 * 60 * 1000);
        break;
      default:
        newDate = subMonths(currentDate, 1);
    }

    set({ currentDate: newDate });
  },

  setSelectedEventId: (id) => set({ selectedEventId: id }),

  openEventModal: () => set({ isEventModalOpen: true }),

  closeEventModal: () => set({ isEventModalOpen: false, selectedEventId: null }),
}));
