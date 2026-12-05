import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DateTime } from 'luxon';

import { compareEventTieBreak } from '../src/utils/eventOrder.ts';
import { layoutEventsByDay } from '../src/utils/allDayEventLayout.ts';

function makeEvent(overrides = {}) {
  return {
    id: '1',
    title: 'Event',
    description: '',
    location: '',
    from: DateTime.fromISO('2026-12-04T10:00:00'),
    to: DateTime.fromISO('2026-12-04T11:00:00'),
    calendar: 'work',
    ...overrides,
  };
}

test('compareEventTieBreak orders deterministically by calendar, then title, then id', () => {
  const events = [
    makeEvent({ id: 'b', calendar: 'Work', title: 'Standup' }),
    makeEvent({ id: 'a', calendar: 'Work', title: 'Standup' }),
    makeEvent({ id: 'c', calendar: 'Work', title: 'alpha' }),
    makeEvent({ id: 'd', calendar: 'personal', title: 'Zebra' }),
  ];

  const forward = [...events].sort(compareEventTieBreak).map((e) => e.id);
  const reversed = [...events]
    .reverse()
    .sort(compareEventTieBreak)
    .map((e) => e.id);

  assert.deepEqual(forward, ['d', 'c', 'a', 'b']);
  assert.deepEqual(reversed, forward);
});

test('layoutEventsByDay assigns identical rows regardless of input order', () => {
  const dayStart = DateTime.fromISO('2026-12-04T00:00:00');
  const dayEnd = DateTime.fromISO('2026-12-05T00:00:00');

  const events = [
    makeEvent({ id: '2', calendar: 'work', title: 'Beta', from: dayStart, to: dayEnd }),
    makeEvent({ id: '1', calendar: 'personal', title: 'Zebra', from: dayStart, to: dayEnd }),
    makeEvent({ id: '3', calendar: 'work', title: 'Alpha', from: dayStart, to: dayEnd }),
  ];

  const forward = layoutEventsByDay(events, dayStart, 7).map((item) => [item.event.id, item.row]);
  const reversed = layoutEventsByDay([...events].reverse(), dayStart, 7).map((item) => [item.event.id, item.row]);

  assert.deepEqual(forward, [
    ['1', 1],
    ['3', 2],
    ['2', 3],
  ]);
  assert.deepEqual(reversed, forward);
});
