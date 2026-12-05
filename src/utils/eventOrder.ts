import type { CalendarEvent } from '@/types/core';

function compareText(a = '', b = ''): number {
  return a.localeCompare(b, undefined, { sensitivity: 'base' }) || (a < b ? -1 : a > b ? 1 : 0);
}

function compareCodeUnits(a = '', b = ''): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function compareEventTieBreak(a: CalendarEvent, b: CalendarEvent): number {
  return (
    compareText(a.calendar, b.calendar) ||
    compareText(a.title, b.title) ||
    compareCodeUnits(a.id, b.id) ||
    compareCodeUnits(a.parentId, b.parentId)
  );
}
