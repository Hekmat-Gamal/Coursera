/**
 * BookingForm.test.js
 *
 * Unit tests covering:
 * - Rendering all form fields
 * - Accessibility attributes (aria-required, aria-invalid, labels)
 * - Validation: required fields, invalid inputs, edge cases
 * - Dynamic time-slot availability based on date
 * - Successful form submission
 * - Submission error handling
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import * as api from '../utils/api';

// ── Mocks ──────────────────────────────────────────────────────────────────

jest.mock('../utils/api', () => ({
  fetchAvailableTimes: jest.fn(() => ['5:00 PM', '6:00 PM', '7:00 PM']),
  submitAPI: jest.fn(),
}));

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

// ── Helpers ────────────────────────────────────────────────────────────────

const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

function renderForm(props = {}) {
  const defaultProps = {
    availableTimes: ['5:00 PM', '6:00 PM', '7:00 PM'],
    dispatch: jest.fn(),
    ...props,
  };
  return render(
    <MemoryRouter>
      <BookingForm {...defaultProps} />
    </MemoryRouter>,
  );
}

// ── Tests ──────────────────────────────────────────────────────────────────

describe('BookingForm – Rendering', () => {
  test('renders the form with correct heading', () => {
    renderForm();
    expect(screen.getByRole('heading', { name: /reserve a table/i })).toBeInTheDocument();
  });

  test('renders all required fields', () => {
    renderForm();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
  });

  test('renders optional fields', () => {
    renderForm();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/special requests/i)).toBeInTheDocument();
  });

  test('renders seating preference radio buttons', () => {
    renderForm();
    expect(screen.getByDisplayValue('indoor')).toBeInTheDocument();
    expect(screen.getByDisplayValue('outdoor')).toBeInTheDocument();
    expect(screen.getByDisplayValue('bar')).toBeInTheDocument();
  });

  test('renders the submit button', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /confirm reservation/i })).toBeInTheDocument();
  });

  test('submit button is enabled by default', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /confirm reservation/i })).not.toBeDisabled();
  });
});

// ── Accessibility ──────────────────────────────────────────────────────────

describe('BookingForm – Accessibility', () => {
  test('date input has aria-required="true"', () => {
    renderForm();
    expect(screen.getByLabelText(/date/i)).toHaveAttribute('aria-required', 'true');
  });

  test('time input has aria-required="true"', () => {
    renderForm();
    expect(screen.getByLabelText(/time/i)).toHaveAttribute('aria-required', 'true');
  });

  test('name input has aria-required="true"', () => {
    renderForm();
    expect(screen.getByLabelText(/full name/i)).toHaveAttribute('aria-required', 'true');
  });

  test('email input has aria-required="true"', () => {
    renderForm();
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute('aria-required', 'true');
  });

  test('each input has an associated label', () => {
    renderForm();
    const inputs = ['date', 'time', 'guests', 'name', 'email'];
    inputs.forEach(field => {
      const input = screen.getByLabelText(new RegExp(field, 'i'));
      expect(input).toBeInTheDocument();
    });
  });

  test('form has accessible name via aria-label', () => {
    renderForm();
    expect(screen.getByRole('form', { name: /table reservation form/i })).toBeInTheDocument();
  });
});

// ── Available Times ────────────────────────────────────────────────────────

describe('BookingForm – Available Times', () => {
  test('renders available time options passed as props', () => {
    renderForm({ availableTimes: ['5:30 PM', '7:30 PM', '9:00 PM'] });
    const select = screen.getByLabelText(/time/i);
    expect(select).toHaveDisplayValue('-- Select a date first --');
  });

  test('time slot select is disabled when no date selected', () => {
    renderForm();
    expect(screen.getByLabelText(/time/i)).toBeDisabled();
  });

  test('time slot select is enabled after date is selected', async () => {
    renderForm();
    const dateInput = screen.getByLabelText(/date/i);
    fireEvent.change(dateInput, { target: { value: tomorrow() } });
    await waitFor(() => {
      expect(screen.getByLabelText(/time/i)).not.toBeDisabled();
    });
  });

  test('dispatch is called with UPDATE_TIMES when date changes', async () => {
    const dispatch = jest.fn();
    renderForm({ dispatch });
    const dateInput = screen.getByLabelText(/date/i);
    const date = tomorrow();
    fireEvent.change(dateInput, { target: { value: date } });
    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({ type: 'UPDATE_TIMES', payload: date });
    });
  });
});

// ── Validation ─────────────────────────────────────────────────────────────

describe('BookingForm – Validation on Submit', () => {
  test('shows error messages when submitting empty form', async () => {
    renderForm();
    fireEvent.click(screen.getByRole('button', { name: /confirm reservation/i }));
    await waitFor(() => {
      expect(screen.getByText(/please select a date/i)).toBeInTheDocument();
      expect(screen.getByText(/please select a time slot/i)).toBeInTheDocument();
      expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
      expect(screen.getByText(/email address is required/i)).toBeInTheDocument();
    });
  });

  test('shows error for past date', async () => {
    renderForm();
    const dateInput = screen.getByLabelText(/date/i);
    fireEvent.change(dateInput, { target: { value: '2020-01-01' } });
    fireEvent.blur(dateInput);
    await waitFor(() => {
      expect(screen.getByText(/date cannot be in the past/i)).toBeInTheDocument();
    });
  });

  test('shows error for invalid email', async () => {
    renderForm();
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.blur(emailInput);
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    });
  });

  test('shows error for guests below 1', async () => {
    renderForm();
    const guestsInput = screen.getByLabelText(/number of guests/i);
    fireEvent.change(guestsInput, { target: { value: '0' } });
    fireEvent.blur(guestsInput);
    await waitFor(() => {
      expect(screen.getByText(/between 1 and 10/i)).toBeInTheDocument();
    });
  });

  test('shows error for guests above 10', async () => {
    renderForm();
    const guestsInput = screen.getByLabelText(/number of guests/i);
    fireEvent.change(guestsInput, { target: { value: '11' } });
    fireEvent.blur(guestsInput);
    await waitFor(() => {
      expect(screen.getByText(/between 1 and 10/i)).toBeInTheDocument();
    });
  });

  test('shows error for invalid phone number', async () => {
    renderForm();
    const phoneInput = screen.getByLabelText(/phone number/i);
    fireEvent.change(phoneInput, { target: { value: 'not-a-phone' } });
    fireEvent.blur(phoneInput);
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid phone number/i)).toBeInTheDocument();
    });
  });

  test('shows error for name shorter than 2 chars', async () => {
    renderForm();
    const nameInput = screen.getByLabelText(/full name/i);
    fireEvent.change(nameInput, { target: { value: 'A' } });
    fireEvent.blur(nameInput);
    await waitFor(() => {
      expect(screen.getByText(/at least 2 characters/i)).toBeInTheDocument();
    });
  });

  test('clears error when field is corrected', async () => {
    renderForm();
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'bad' } });
    fireEvent.blur(emailInput);
    await waitFor(() => expect(screen.getByText(/valid email/i)).toBeInTheDocument());

    fireEvent.change(emailInput, { target: { value: 'good@example.com' } });
    await waitFor(() => expect(screen.queryByText(/valid email/i)).not.toBeInTheDocument());
  });

  test('sets aria-invalid on field with error', async () => {
    renderForm();
    const nameInput = screen.getByLabelText(/full name/i);
    fireEvent.change(nameInput, { target: { value: '' } });
    fireEvent.blur(nameInput);
    await waitFor(() => {
      expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    });
  });
});

// ── Submission ─────────────────────────────────────────────────────────────

describe('BookingForm – Submission', () => {
  beforeEach(() => {
    api.submitAPI.mockClear();
    mockNavigate.mockClear();
  });

  async function fillAndSubmit() {
    renderForm();
    const date = tomorrow();

    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: date } });
    await waitFor(() => expect(screen.getByLabelText(/time/i)).not.toBeDisabled());

    fireEvent.change(screen.getByLabelText(/time/i), { target: { value: '5:00 PM' } });
    fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Maria Papadopoulos' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'maria@test.com' } });

    fireEvent.click(screen.getByRole('button', { name: /confirm reservation/i }));
  }

  test('calls submitAPI with correct form data on valid submission', async () => {
    api.submitAPI.mockResolvedValue(true);
    await fillAndSubmit();
    await waitFor(() => {
      expect(api.submitAPI).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Maria Papadopoulos',
          email: 'maria@test.com',
          guests: '2',
        }),
      );
    });
  });

  test('navigates to /confirmation on successful submission', async () => {
    api.submitAPI.mockResolvedValue(true);
    await fillAndSubmit();
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        '/confirmation',
        expect.objectContaining({ state: expect.objectContaining({ booking: expect.any(Object) }) }),
      );
    });
  });

  test('shows error message when submitAPI returns false', async () => {
    api.submitAPI.mockResolvedValue(false);
    await fillAndSubmit();
    await waitFor(() => {
      expect(screen.getByText(/could not complete your reservation/i)).toBeInTheDocument();
    });
  });

  test('shows error message on network failure', async () => {
    api.submitAPI.mockRejectedValue(new Error('Network error'));
    await fillAndSubmit();
    await waitFor(() => {
      expect(screen.getByText(/network error occurred/i)).toBeInTheDocument();
    });
  });

  test('button shows loading state during submission', async () => {
    api.submitAPI.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(true), 200)));
    await fillAndSubmit();
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /submitting/i })).toBeDisabled();
    });
  });
});
