import React, { useReducer } from 'react';
import BookingForm from '../components/BookingForm';
import { availableTimesReducer, fetchAvailableTimes } from '../utils/api';
import './BookingPage.css';

/**
 * BookingPage
 *
 * Manages the `availableTimes` state via useReducer (as per Coursera spec).
 * The reducer is initialised by calling fetchAvailableTimes with today's date.
 */
function BookingPage() {
  const todayString = new Date().toISOString().split('T')[0];

  const [availableTimes, dispatch] = useReducer(
    availableTimesReducer,
    todayString,
    fetchAvailableTimes,
  );

  return (
    <div className="booking-page">
      {/* Page header */}
      <div className="booking-page__hero" aria-label="Reservation page header">
        <div className="container">
          <h1 className="booking-page__title">Reserve Your Table</h1>
          <p className="booking-page__subtitle">
            Experience authentic Mediterranean flavours — book your visit today.
          </p>
        </div>
      </div>

      {/* Form area */}
      <div className="booking-page__content">
        <div className="container">
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
          />
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
