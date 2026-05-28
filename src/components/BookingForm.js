import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAvailableTimes, submitAPI } from '../utils/api';
import './BookingForm.css';

/**
 * BookingForm component
 *
 * Handles all booking form state, validation, and submission.
 * Receives `dispatch` prop if integrating with useReducer (optional).
 *
 * Validation rules:
 *  - Date: required, not in the past
 *  - Time: required
 *  - Guests: 1–10
 *  - Occasion: optional
 *  - Name: required, min 2 chars
 *  - Email: required, valid format
 *  - Phone: optional, valid format if provided
 *  - Seating: required
 */
function BookingForm({ availableTimes, dispatch }) {
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    date:      '',
    time:      '',
    guests:    2,
    occasion:  '',
    name:      '',
    email:     '',
    phone:     '',
    seating:   'indoor',
    requests:  '',
  });

  const [errors, setErrors]     = useState({});
  const [touched, setTouched]   = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Fetch available times when date changes
  useEffect(() => {
    if (formData.date && dispatch) {
      dispatch({ type: 'UPDATE_TIMES', payload: formData.date });
    }
  }, [formData.date, dispatch]);

  // ── Validation ──────────────────────────────────────────────────────────

  const validate = (data) => {
    const errs = {};

    if (!data.date) {
      errs.date = 'Please select a date.';
    } else if (data.date < today) {
      errs.date = 'Date cannot be in the past.';
    }

    if (!data.time) {
      errs.time = 'Please select a time slot.';
    }

    if (!data.guests || data.guests < 1 || data.guests > 10) {
      errs.guests = 'Number of guests must be between 1 and 10.';
    }

    if (!data.name || data.name.trim().length < 2) {
      errs.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email) {
      errs.email = 'Email address is required.';
    } else if (!emailRegex.test(data.email)) {
      errs.email = 'Please enter a valid email address.';
    }

    const phoneRegex = /^[\d\s\-().+]{7,20}$/;
    if (data.phone && !phoneRegex.test(data.phone)) {
      errs.phone = 'Please enter a valid phone number.';
    }

    if (!data.seating) {
      errs.seating = 'Please choose a seating preference.';
    }

    return errs;
  };

  const validateField = (name, value) => {
    const errs = validate({ ...formData, [name]: value });
    return errs[name];
  };

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Live-validate touched fields
    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    // Mark all fields touched
    const allTouched = Object.keys(formData).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Focus first error field
      const firstErrorField = document.querySelector('[aria-invalid="true"]');
      if (firstErrorField) firstErrorField.focus();
      return;
    }

    setSubmitting(true);

    try {
      const success = await submitAPI(formData);
      if (success) {
        navigate('/confirmation', { state: { booking: formData } });
      } else {
        setSubmitError('We could not complete your reservation. Please try again or call us at (312) 555-0123.');
      }
    } catch {
      setSubmitError('A network error occurred. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Helper: field has error and has been touched
  const showError = (field) => touched[field] && errors[field];

  const times = availableTimes || fetchAvailableTimes(formData.date);

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Table reservation form"
    >
      <h2 className="booking-form__title">Reserve a Table</h2>
      <p className="booking-form__subtitle">
        Fill in the details below and we'll confirm your reservation within 24 hours.
      </p>

      {/* ── Section: Date & Time ── */}
      <fieldset className="booking-form__section">
        <legend className="booking-form__legend">Date &amp; Time</legend>

        <div className="booking-form__row">
          {/* Date */}
          <div className="booking-form__group">
            <label htmlFor="booking-date" className="booking-form__label">
              Date <span aria-hidden="true" className="required-star">*</span>
            </label>
            <input
              type="date"
              id="booking-date"
              name="date"
              className={`booking-form__input ${showError('date') ? 'input--error' : ''}`}
              value={formData.date}
              min={today}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!showError('date')}
              aria-describedby={showError('date') ? 'date-error' : undefined}
            />
            {showError('date') && (
              <span id="date-error" className="booking-form__error" role="alert" aria-live="polite">
                {errors.date}
              </span>
            )}
          </div>

          {/* Time */}
          <div className="booking-form__group">
            <label htmlFor="booking-time" className="booking-form__label">
              Time <span aria-hidden="true" className="required-star">*</span>
            </label>
            <select
              id="booking-time"
              name="time"
              className={`booking-form__input ${showError('time') ? 'input--error' : ''}`}
              value={formData.time}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!showError('time')}
              aria-describedby={showError('time') ? 'time-error' : undefined}
              disabled={!formData.date}
            >
              <option value="">
                {formData.date ? '-- Select a time --' : '-- Select a date first --'}
              </option>
              {times.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {showError('time') && (
              <span id="time-error" className="booking-form__error" role="alert" aria-live="polite">
                {errors.time}
              </span>
            )}
          </div>
        </div>
      </fieldset>

      {/* ── Section: Party Details ── */}
      <fieldset className="booking-form__section">
        <legend className="booking-form__legend">Party Details</legend>

        <div className="booking-form__row">
          {/* Guests */}
          <div className="booking-form__group">
            <label htmlFor="booking-guests" className="booking-form__label">
              Number of Guests <span aria-hidden="true" className="required-star">*</span>
            </label>
            <input
              type="number"
              id="booking-guests"
              name="guests"
              className={`booking-form__input ${showError('guests') ? 'input--error' : ''}`}
              value={formData.guests}
              min="1"
              max="10"
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={!!showError('guests')}
              aria-describedby={showError('guests') ? 'guests-error' : 'guests-hint'}
            />
            <span id="guests-hint" className="booking-form__hint">Maximum 10 guests per reservation.</span>
            {showError('guests') && (
              <span id="guests-error" className="booking-form__error" role="alert" aria-live="polite">
                {errors.guests}
              </span>
            )}
          </div>

          {/* Occasion */}
          <div className="booking-form__group">
            <label htmlFor="booking-occasion" className="booking-form__label">
              Occasion <span className="optional-label">(optional)</span>
            </label>
            <select
              id="booking-occasion"
              name="occasion"
              className="booking-form__input"
              value={formData.occasion}
              onChange={handleChange}
              aria-describedby="occasion-hint"
            >
              <option value="">No special occasion</option>
              <option value="birthday">Birthday</option>
              <option value="anniversary">Anniversary</option>
              <option value="business">Business Dinner</option>
              <option value="date">Date Night</option>
              <option value="other">Other</option>
            </select>
            <span id="occasion-hint" className="booking-form__hint">Let us know so we can prepare something special!</span>
          </div>
        </div>

        {/* Seating preference */}
        <fieldset className="booking-form__group booking-form__radio-group">
          <legend className="booking-form__label">
            Seating Preference <span aria-hidden="true" className="required-star">*</span>
          </legend>
          <div className="radio-options" role="group">
            {[
              { value: 'indoor',  label: '🏠 Indoor',  desc: 'Air-conditioned comfort' },
              { value: 'outdoor', label: '🌿 Outdoor', desc: 'Terrace with garden view' },
              { value: 'bar',     label: '🍸 Bar Seating', desc: 'Counter seats at the bar' },
            ].map(opt => (
              <label key={opt.value} className={`radio-option ${formData.seating === opt.value ? 'radio-option--selected' : ''}`}>
                <input
                  type="radio"
                  name="seating"
                  value={opt.value}
                  checked={formData.seating === opt.value}
                  onChange={handleChange}
                  aria-describedby={`seating-${opt.value}-desc`}
                />
                <span className="radio-option__label">{opt.label}</span>
                <span id={`seating-${opt.value}-desc`} className="radio-option__desc">{opt.desc}</span>
              </label>
            ))}
          </div>
          {showError('seating') && (
            <span className="booking-form__error" role="alert">{errors.seating}</span>
          )}
        </fieldset>
      </fieldset>

      {/* ── Section: Contact Info ── */}
      <fieldset className="booking-form__section">
        <legend className="booking-form__legend">Your Contact Information</legend>

        {/* Name */}
        <div className="booking-form__group">
          <label htmlFor="booking-name" className="booking-form__label">
            Full Name <span aria-hidden="true" className="required-star">*</span>
          </label>
          <input
            type="text"
            id="booking-name"
            name="name"
            className={`booking-form__input ${showError('name') ? 'input--error' : ''}`}
            value={formData.name}
            placeholder="e.g. Maria Papadopoulos"
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!showError('name')}
            aria-describedby={showError('name') ? 'name-error' : undefined}
          />
          {showError('name') && (
            <span id="name-error" className="booking-form__error" role="alert" aria-live="polite">
              {errors.name}
            </span>
          )}
        </div>

        <div className="booking-form__row">
          {/* Email */}
          <div className="booking-form__group">
            <label htmlFor="booking-email" className="booking-form__label">
              Email Address <span aria-hidden="true" className="required-star">*</span>
            </label>
            <input
              type="email"
              id="booking-email"
              name="email"
              className={`booking-form__input ${showError('email') ? 'input--error' : ''}`}
              value={formData.email}
              placeholder="you@example.com"
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="email"
              aria-required="true"
              aria-invalid={!!showError('email')}
              aria-describedby={showError('email') ? 'email-error' : 'email-hint'}
            />
            <span id="email-hint" className="booking-form__hint">Your confirmation will be sent here.</span>
            {showError('email') && (
              <span id="email-error" className="booking-form__error" role="alert" aria-live="polite">
                {errors.email}
              </span>
            )}
          </div>

          {/* Phone */}
          <div className="booking-form__group">
            <label htmlFor="booking-phone" className="booking-form__label">
              Phone Number <span className="optional-label">(optional)</span>
            </label>
            <input
              type="tel"
              id="booking-phone"
              name="phone"
              className={`booking-form__input ${showError('phone') ? 'input--error' : ''}`}
              value={formData.phone}
              placeholder="(312) 555-0123"
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="tel"
              aria-invalid={!!showError('phone')}
              aria-describedby={showError('phone') ? 'phone-error' : undefined}
            />
            {showError('phone') && (
              <span id="phone-error" className="booking-form__error" role="alert" aria-live="polite">
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        {/* Special requests */}
        <div className="booking-form__group">
          <label htmlFor="booking-requests" className="booking-form__label">
            Special Requests <span className="optional-label">(optional)</span>
          </label>
          <textarea
            id="booking-requests"
            name="requests"
            className="booking-form__input booking-form__textarea"
            value={formData.requests}
            placeholder="Allergies, dietary restrictions, high chairs, accessibility needs..."
            onChange={handleChange}
            rows="3"
            maxLength={500}
            aria-describedby="requests-count"
          ></textarea>
          <span id="requests-count" className="booking-form__hint" aria-live="polite">
            {formData.requests.length}/500 characters
          </span>
        </div>
      </fieldset>

      {/* Required fields note */}
      <p className="booking-form__required-note" aria-hidden="true">
        <span className="required-star">*</span> Required fields
      </p>

      {/* Global submit error */}
      {submitError && (
        <div className="booking-form__submit-error" role="alert" aria-live="assertive">
          <strong>Reservation failed:</strong> {submitError}
        </div>
      )}

      <button
        type="submit"
        className="btn btn-primary booking-form__submit"
        disabled={submitting}
        aria-busy={submitting}
        aria-label={submitting ? 'Submitting your reservation, please wait...' : 'Confirm reservation'}
      >
        {submitting ? (
          <>
            <span className="spinner" aria-hidden="true"></span>
            Confirming…
          </>
        ) : (
          'Confirm Reservation'
        )}
      </button>
    </form>
  );
}

export default BookingForm;
