import React from 'react'
import { Navbar } from './Navbar';
import Footer from './Footer';

const images = [
  "https://images.unsplash.com/photo-1561489396-888724a1543d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
]

const Corporateevents = () => (
  <>
  <Navbar />
  <section className="corporate-section">
    <h1 className="corporate-title">Elite Corporate Events</h1>
    <p className="corporate-desc">
      Discover our best-in-class corporate event experiences, from conferences and seminars to product launches and award ceremonies.
    </p>
    <div className="corporate-grid">
      {images.map((src, i) => (
        <div className="corporate-card" key={i}>
          <img src={src} alt={`Corporate Event ${i + 1}`} className="corporate-img" />
        </div>
      ))}
    </div>
    <div className="corporate-details">
      <h2>Why Choose Us?</h2>
      <ul>
        <li>Expert planning and seamless execution</li>
        <li>Modern venues and state-of-the-art technology</li>
        <li>Custom branding and decor</li>
        <li>Professional staff and catering</li>
        <li>Memorable experiences for your guests</li>
      </ul>
      </div>
      {/* <div className="corporate-contact">
        <span className="corporate-phone-icon" role="img" aria-label="phone">📞</span>
        <span className="corporate-phone-number">Contact Us: <a href="tel:4155551234"> (415) 555-1234</a></span>
      </div> */}
    
  </section>
  <Footer />
  </>
);

export default Corporateevents;