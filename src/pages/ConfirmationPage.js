import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import './ConfirmationPage.css';

/**
 * ConfirmationPage
 *
 * Displays a booking confirmation summary.
 * Receives booking data via router state.
 * Redirects to home if accessed directly without state.
 */
function ConfirmationPage() {
  const location = useLocation();
  const booking  = location.state?.booking;

  // Guard: no booking data means user navigated here directly
  if (!booking) {
    return <Navigate to="/" replace />;
  }

  const {
    name, date, time, guests, occasion,
    seating, email, phone, requests,
  } = booking;

  const formattedDate = new Date(date + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const seatingLabel = { indoor: '🏠 Indoor', outdoor: '🌿 Outdoor', bar: '🍸 Bar Seating' }[seating] || seating;
  const occasionLabel = {
    birthday: '🎂 Birthday', anniversary: '💍 Anniversary',
    business: '💼 Business Dinner', date: '💑 Date Night', other: '🎉 Special Occasion',
  }[occasion] || null;

  return (
    <div className="confirmation-page" role="main" aria-labelledby="confirmation-title">
      {/* Success banner */}
      <div className="confirmation-banner" aria-live="polite">
        <div className="container confirmation-banner__inner">
          <div className="confirmation-icon" aria-hidden="true">✅</div>
          <div>
            <h1 id="confirmation-title" className="confirmation-banner__title">
              You're all set, {name.split(' ')[0]}!
            </h1>
            <p className="confirmation-banner__subtitle">
              Your table has been reserved. A confirmation email has been sent to{' '}
              <strong>{email}</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Booking summary */}
      <div className="container">
        <section className="confirmation-card" aria-label="Reservation summary">
          <h2 className="confirmation-card__title">Reservation Summary</h2>

          <dl className="confirmation-details">
            <div className="confirmation-detail">
              <dt>👤 Guest Name</dt>
              <dd>{name}</dd>
            </div>
            <div className="confirmation-detail">
              <dt>📅 Date</dt>
              <dd>{formattedDate}</dd>
            </div>
            <div className="confirmation-detail">
              <dt>⏰ Time</dt>
              <dd>{time}</dd>
            </div>
            <div className="confirmation-detail">
              <dt>👥 Party Size</dt>
              <dd>{guests} {guests === 1 ? 'guest' : 'guests'}</dd>
            </div>
            <div className="confirmation-detail">
              <dt>🪑 Seating</dt>
              <dd>{seatingLabel}</dd>
            </div>
            {occasionLabel && (
              <div className="confirmation-detail">
                <dt>🎉 Occasion</dt>
                <dd>{occasionLabel}</dd>
              </div>
            )}
            {phone && (
              <div className="confirmation-detail">
                <dt>📞 Phone</dt>
                <dd>{phone}</dd>
              </div>
            )}
            {requests && (
              <div className="confirmation-detail confirmation-detail--full">
                <dt>📝 Special Requests</dt>
                <dd>{requests}</dd>
              </div>
            )}
          </dl>
        </section>

        {/* What's next */}
        <section className="whats-next" aria-label="Next steps">
          <h2 className="whats-next__title">What Happens Next?</h2>
          <ol className="whats-next__list" role="list">
            <li>
              <span aria-hidden="true">📧</span>
              <div>
                <strong>Check your email</strong>
                <p>A confirmation with all your details has been sent to {email}.</p>
              </div>
            </li>
            <li>
              <span aria-hidden="true">🕐</span>
              <div>
                <strong>Arrive on time</strong>
                <p>We hold your table for 15 minutes past your reservation time.</p>
              </div>
            </li>
            <li>
              <span aria-hidden="true">🍋</span>
              <div>
                <strong>Enjoy your meal!</strong>
                <p>Our team will be ready to welcome you. We look forward to seeing you!</p>
              </div>
            </li>
          </ol>
        </section>

        {/* CTA buttons */}
        <div className="confirmation-actions">
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/booking" className="btn confirmation-btn-new">Make Another Reservation</Link>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationPage;
