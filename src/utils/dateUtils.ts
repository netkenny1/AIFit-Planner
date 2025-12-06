import { format, isToday, isSameDay, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';

export const getTodayString = (): string => {
  return new Date().toISOString();
};

export const isTodayDate = (date: Date | string): boolean => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return isToday(d);
};

export const isSameDate = (date1: Date | string, date2: Date | string): boolean => {
  const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
  const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
  return isSameDay(d1, d2);
};

export const formatDateShort = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'MMM d');
};

export const formatDateLong = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'EEEE, MMMM d, yyyy');
};

export const getWeekDates = (date: Date = new Date()): Date[] => {
  const start = startOfWeek(date, { weekStartsOn: 1 });
  const end = endOfWeek(date, { weekStartsOn: 1 });
  return eachDayOfInterval({ start, end });
};

export const addDaysToDate = (date: Date | string, days: number): Date => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return addDays(d, days);
};

