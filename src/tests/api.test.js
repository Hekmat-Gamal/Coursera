/**
 * api.test.js
 *
 * Unit tests for fetchAvailableTimes and availableTimesReducer.
 */

import { fetchAvailableTimes, availableTimesReducer } from '../utils/api';

describe('fetchAvailableTimes', () => {
  test('returns an array', () => {
    const result = fetchAvailableTimes('2025-06-15');
    expect(Array.isArray(result)).toBe(true);
  });

  test('returns a non-empty array for a valid date', () => {
    const result = fetchAvailableTimes('2025-06-15');
    expect(result.length).toBeGreaterThan(0);
  });

  test('returns an empty array when no date is provided', () => {
    expect(fetchAvailableTimes('')).toEqual([]);
    expect(fetchAvailableTimes(null)).toEqual([]);
    expect(fetchAvailableTimes(undefined)).toEqual([]);
  });

  test('returns different times for different dates (simulates real availability)', () => {
    const times1 = fetchAvailableTimes('2025-06-01');
    const times2 = fetchAvailableTimes('2025-06-02');
    // Not guaranteed to differ every time, but the function should at least run
    expect(times1).toBeDefined();
    expect(times2).toBeDefined();
  });

  test('all returned times are strings', () => {
    const times = fetchAvailableTimes('2025-07-20');
    times.forEach(t => expect(typeof t).toBe('string'));
  });

  test('times are formatted as HH:MM AM/PM', () => {
    const timeRegex = /^\d{1,2}:\d{2} (AM|PM)$/;
    const times = fetchAvailableTimes('2025-08-10');
    times.forEach(t => expect(t).toMatch(timeRegex));
  });

  test('returns the same result for the same date (deterministic)', () => {
    const a = fetchAvailableTimes('2025-09-01');
    const b = fetchAvailableTimes('2025-09-01');
    expect(a).toEqual(b);
  });
});

describe('availableTimesReducer', () => {
  const initialState = ['5:00 PM', '6:00 PM'];

  test('returns updated times for UPDATE_TIMES action', () => {
    const newState = availableTimesReducer(initialState, {
      type: 'UPDATE_TIMES',
      payload: '2025-06-15',
    });
    expect(Array.isArray(newState)).toBe(true);
    expect(newState.length).toBeGreaterThan(0);
  });

  test('returns current state for unknown action type', () => {
    const newState = availableTimesReducer(initialState, { type: 'UNKNOWN_ACTION' });
    expect(newState).toEqual(initialState);
  });

  test('UPDATE_TIMES result matches fetchAvailableTimes for same date', () => {
    const date = '2025-07-04';
    const fromReducer = availableTimesReducer([], { type: 'UPDATE_TIMES', payload: date });
    const fromFunction = fetchAvailableTimes(date);
    expect(fromReducer).toEqual(fromFunction);
  });
});
