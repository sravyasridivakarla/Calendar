/**
 * Application-wide constants
 */

import { EventCategory, CalendarView, ReminderMethod } from '@/types';

/**
 * Default calendar view options
 */
export const CALENDAR_VIEWS = [
  { value: CalendarView.DAY, label: 'Day' },
  { value: CalendarView.WEEK, label: 'Week' },
  { value: CalendarView.MONTH, label: 'Month' },
  { value: CalendarView.YEAR, label: 'Year' },
  { value: CalendarView.AGENDA, label: 'Agenda' },
];

/**
 * Event category options
 */
export const EVENT_CATEGORIES = [
  { value: EventCategory.WORK, label: 'Work' },
  { value: EventCategory.PERSONAL, label: 'Personal' },
  { value: EventCategory.MEETING, label: 'Meeting' },
  { value: EventCategory.BIRTHDAY, label: 'Birthday' },
  { value: EventCategory.HOLIDAY, label: 'Holiday' },
  { value: EventCategory.OTHER, label: 'Other' },
];

/**
 * Reminder method options
 */
export const REMINDER_METHODS = [
  { value: ReminderMethod.EMAIL, label: 'Email' },
  { value: ReminderMethod.NOTIFICATION, label: 'Notification' },
  { value: ReminderMethod.SMS, label: 'SMS' },
];

/**
 * Common reminder time options (in minutes)
 */
export const REMINDER_TIMES = [
  { value: 0, label: 'At time of event' },
  { value: 5, label: '5 minutes before' },
  { value: 15, label: '15 minutes before' },
  { value: 30, label: '30 minutes before' },
  { value: 60, label: '1 hour before' },
  { value: 120, label: '2 hours before' },
  { value: 1440, label: '1 day before' },
  { value: 10080, label: '1 week before' },
];

/**
 * Weekday names
 */
export const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

/**
 * Short weekday names
 */
export const WEEKDAY_SHORT_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Month names
 */
export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Short month names
 */
export const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/**
 * Time format options
 */
export const TIME_FORMATS = [
  { value: '12h', label: '12-hour (AM/PM)' },
  { value: '24h', label: '24-hour' },
];

/**
 * Theme options
 */
export const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'auto', label: 'Auto (System)' },
];

/**
 * Week start day options
 */
export const WEEK_START_OPTIONS = [
  { value: 0, label: 'Sunday' },
  { value: 1, label: 'Monday' },
];
