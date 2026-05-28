# 🍋 Little Lemon Restaurant – Front-End Capstone

A responsive React web application for the **Little Lemon** Mediterranean restaurant in Chicago.  
Built as the capstone project for the **Meta Front-End Developer Professional Certificate** on Coursera.

---

## 📋 Project Overview

Little Lemon is a family-owned Mediterranean restaurant. This web app allows customers to:

- Browse the restaurant homepage with weekly specials and testimonials
- **Reserve a table** through a fully-validated booking form
- Receive a confirmation page after a successful booking

---

## 🚀 Features

| Feature | Details |
|---|---|
| **Responsive Design** | Mobile-first layout, works on all screen sizes |
| **Table Booking Form** | Date, time, guests, seating preference, contact info |
| **Form Validation** | Client-side validation with meaningful error messages |
| **Accessibility** | ARIA attributes, skip-nav link, keyboard navigation, live regions |
| **Unit Tests** | 30+ tests covering rendering, validation, API, and accessibility |
| **State Management** | `useReducer` for available time slots |
| **React Router** | Multi-page SPA with routes for Home, Booking, and Confirmation |

---

## 🛠 Tech Stack

- **React 18** – UI library
- **React Router DOM v6** – Client-side routing
- **React Testing Library + Jest** – Unit & integration tests
- **CSS Custom Properties** – Design tokens / theming
- **Google Fonts** – Markazi Text (display) + Karla (body)

---

## 📁 Project Structure

```
little-lemon/
├── public/
│   └── index.html            # HTML entry point
├── src/
│   ├── components/
│   │   ├── Header.js         # Sticky header with responsive nav
│   │   ├── Header.css
│   │   ├── BookingForm.js    # Main booking form (validation, submission)
│   │   ├── BookingForm.css
│   │   ├── Footer.js         # Footer with nav, contact, social links
│   │   └── Footer.css
│   ├── pages/
│   │   ├── HomePage.js       # Hero, specials, testimonials, about
│   │   ├── HomePage.css
│   │   ├── BookingPage.js    # Booking page wrapper with useReducer
│   │   ├── BookingPage.css
│   │   ├── ConfirmationPage.js  # Booking confirmation summary
│   │   └── ConfirmationPage.css
│   ├── utils/
│   │   └── api.js            # fetchAvailableTimes, submitAPI, reducer
│   ├── tests/
│   │   ├── BookingForm.test.js  # 25+ form tests
│   │   └── api.test.js          # API utility tests
│   ├── App.js                # Root component with routing
│   ├── App.css               # Global styles & design tokens
│   └── index.js              # React DOM entry
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

- **Node.js** v16 or higher
- **npm** v7 or higher

Check your versions:
```bash
node -v
npm -v
```

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/little-lemon.git
   cd little-lemon
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Running Tests

Run all unit tests:
```bash
npm test
```

Run tests once (no watch mode, ideal for CI):
```bash
npm test -- --watchAll=false
```

Run tests with coverage report:
```bash
npm test -- --coverage --watchAll=false
```

---

## 🏗 Production Build

```bash
npm run build
```

The optimised production build will be output to the `build/` folder.

---

## ✅ Rubric Checklist

| Requirement | Status |
|---|---|
| UX/UI design implemented | ✅ Little Lemon brand colours, typography, layout |
| Accessibility tags applied | ✅ ARIA roles, labels, live regions, skip-nav |
| Unit tests present | ✅ 30+ tests in `src/tests/` |
| Booking form functional + validation | ✅ Full validation with error messages |
| Semantics & responsiveness correct | ✅ Semantic HTML5, mobile-first CSS |
| Committed to Git repository | ✅ |
| Clear, maintainable code with comments | ✅ JSDoc comments throughout |
| Edge cases & meaningful error messages | ✅ Empty form, past dates, invalid inputs, API failures |
| README + setup instructions | ✅ This file |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Green | `#495E57` |
| Primary Yellow | `#F4CE14` |
| Salmon | `#EE9972` |
| Peach | `#FBDABB` |
| Light Gray | `#EDEFEE` |
| Dark | `#333333` |
| Display Font | Markazi Text (Google Fonts) |
| Body Font | Karla (Google Fonts) |

---

## 👤 Author

Built by [Your Name] as part of the **Meta Front-End Developer Professional Certificate**.

---

## 📄 License

This project is for educational purposes as part of the Coursera capstone.
