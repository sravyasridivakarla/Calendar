/**
 * Service exports
 */

export { default as apiClient, handleApiError } from './api';
export {
  fetchEvents,
  fetchEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  fetchEventsByDateRange,
  searchEvents,
  bulkDeleteEvents,
} from './eventService';
export {
  fetchCurrentUser,
  updateUserProfile,
  updateUserPreferences,
  loginUser,
  registerUser,
  logoutUser,
} from './userService';
