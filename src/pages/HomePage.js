import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

/** Static data for weekly specials */
const SPECIALS = [
  {
    id: 1,
    title: 'Greek Salad',
    price: '$12.99',
    desc: 'The famous Greek salad of crispy lettuce, peppers, olives, and our Chicago style feta cheese — garnished with crunchy garlic croutons.',
    emoji: '🥗',
  },
  {
    id: 2,
    title: 'Bruchetta',
    price: '$5.99',
    desc: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    emoji: '🥖',
  },
  {
    id: 3,
    title: 'Lemon Dessert',
    price: '$5.00',
    desc: 'This comes straight from a recipe my grandmother made every Sunday morning. Light and creamy with a citrus punch.',
    emoji: '🍋',
  },
];

/** Testimonials */
const REVIEWS = [
  { id: 1, name: 'Sofia M.', rating: 5, text: 'Absolutely divine food. The moussaka was the best I've had outside Greece. Highly recommend the lemon dessert!', avatar: '👩' },
  { id: 2, name: 'James T.', rating: 5, text: 'Wonderful ambiance and exceptional service. Our anniversary dinner was unforgettable. Will definitely return.', avatar: '👨' },
  { id: 3, name: 'Priya K.', rating: 4, text: 'Fresh ingredients and authentic Mediterranean flavors. The Greek salad was huge and delicious!', avatar: '👩‍🦱' },
];

/**
 * HomePage component
 * Renders hero, specials, about, and testimonials sections.
 */
function HomePage() {
  return (
    <div className="home-page">
      {/* ── Hero ── */}
      <section className="hero" aria-label="Welcome to Little Lemon">
        <div className="container hero__inner">
          <div className="hero__content">
            <h1 className="hero__title">Little Lemon</h1>
            <h2 className="hero__location">Chicago</h2>
            <p className="hero__desc">
              We are a family-owned Mediterranean restaurant, focused on traditional recipes
              served with a modern twist. Taste the sun-kissed flavors of the Mediterranean
              right here in Chicago.
            </p>
            <Link
              to="/booking"
              className="btn btn-primary hero__cta"
              aria-label="Reserve a table at Little Lemon"
            >
              Reserve a Table
            </Link>
          </div>

          <div className="hero__image" aria-hidden="true">
            <div className="hero__image-frame">
              <span className="hero__emoji">🫒</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Weekly Specials ── */}
      <section className="specials section" aria-labelledby="specials-heading">
        <div className="container">
          <div className="section__header">
            <h2 id="specials-heading" className="section__title">This Week's Specials</h2>
            <Link to="#menu" className="btn btn-secondary specials__menu-btn">Online Menu</Link>
          </div>

          <ul className="specials__grid" role="list" aria-label="Weekly specials">
            {SPECIALS.map(special => (
              <li key={special.id} className="special-card">
                <div className="special-card__image" aria-hidden="true">
                  <span className="special-card__emoji">{special.emoji}</span>
                </div>
                <div className="special-card__body">
                  <div className="special-card__header">
                    <h3 className="special-card__title">{special.title}</h3>
                    <span className="special-card__price" aria-label={`Price: ${special.price}`}>
                      {special.price}
                    </span>
                  </div>
                  <p className="special-card__desc">{special.desc}</p>
                  <a href="#menu" className="special-card__order" aria-label={`Order ${special.title} for delivery`}>
                    Order a delivery 🛵
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="testimonials section" aria-labelledby="testimonials-heading">
        <div className="container">
          <h2 id="testimonials-heading" className="section__title section__title--center">
            What Our Guests Say
          </h2>

          <ul className="testimonials__grid" role="list" aria-label="Customer testimonials">
            {REVIEWS.map(review => (
              <li key={review.id} className="review-card">
                <div className="review-card__rating" aria-label={`Rating: ${review.rating} out of 5 stars`}>
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
                <div className="review-card__author">
                  <span className="review-card__avatar" aria-hidden="true">{review.avatar}</span>
                  <strong className="review-card__name">{review.name}</strong>
                </div>
                <blockquote className="review-card__text">
                  <p>"{review.text}"</p>
                </blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── About ── */}
      <section className="about section" id="about" aria-labelledby="about-heading">
        <div className="container about__inner">
          <div className="about__content">
            <h2 id="about-heading" className="section__title">About Little Lemon</h2>
            <p>
              Little Lemon was founded in 1995 by brothers Mario and Adrian, who moved from a small
              Greek island to pursue their dream of sharing Mediterranean cuisine with Chicago.
            </p>
            <p>
              Every dish we serve is inspired by generations of family recipes — using only the freshest,
              locally-sourced ingredients to bring you an authentic taste of the Mediterranean coast.
            </p>
          </div>

          <div className="about__images" aria-hidden="true">
            <div className="about__img about__img--main">
              <span className="about__emoji">👨‍🍳</span>
            </div>
            <div className="about__img about__img--secondary">
              <span className="about__emoji">🏛️</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
