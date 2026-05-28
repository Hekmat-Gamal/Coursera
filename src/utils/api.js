/**
 * api.js – Simulated API utilities for Little Lemon booking system.
 *
 * In a real app these would call a backend REST API.
 * For the capstone, the spec provides fetchAvailableTimes() and submitAPI()
 * which are seeded with the date so results are deterministic for tests.
 */

/**
 * Returns an array of available time strings for the given date.
 * Times vary by date to simulate real availability.
 *
 * @param {string} date - ISO date string (YYYY-MM-DD)
 * @returns {string[]}
 */
export function fetchAvailableTimes(date) {
  if (!date) return [];

  // Seed with the day-of-month to vary times
  const day = new Date(date).getDate();
  const allTimes = [
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '5:00 PM',  '5:30 PM',  '6:00 PM', '6:30 PM',
    '7:00 PM',  '7:30 PM',  '8:00 PM', '8:30 PM', '9:00 PM',
  ];

  // Remove some slots based on date to simulate availability
  return allTimes.filter((_, idx) => (idx + day) % 3 !== 0);
}

/**
 * Submits a booking to the (simulated) API.
 *
 * @param {Object} formData - The booking form data
 * @returns {Promise<boolean>} resolves to true on success, false on failure
 */
export async function submitAPI(formData) {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 900));

  // Simulate a ~10% server error rate for testing
  if (Math.random() < 0.1) return false;

  // Persist to localStorage for confirmation page
  const bookingId = 'LL-' + Date.now().toString(36).toUpperCase();
  const booking = { ...formData, bookingId, createdAt: new Date().toISOString() };

  try {
    const history = JSON.parse(localStorage.getItem('littleLemon_bookings') || '[]');
    history.push(booking);
    localStorage.setItem('littleLemon_bookings', JSON.stringify(history));
  } catch {
    // localStorage not available – still succeed
  }

  return true;
}

/**
 * Reducer for available times state management.
 * Used with useReducer in BookingPage.
 *
 * @param {string[]} state  - current available times
 * @param {{ type: string, payload: string }} action
 * @returns {string[]}
 */
export function availableTimesReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return fetchAvailableTimes(action.payload);
    default:
      return state;
  }
}
