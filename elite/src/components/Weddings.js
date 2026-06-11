import React from 'react';
import { Navbar } from './Navbar';
import Footer from './Footer';

const images = [
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?q=80&w=1295&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1706306611197-a01fa4d923ce?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
]

const Weddings = () => (
  <>
  <Navbar />
  <section className="weddings-section">
    <h1 className="weddings-title"> Wedding Planning</h1>
    <p className="weddings-desc">
      Expertly crafted wedding experiences to make your special day unforgettable.
    </p>
    <div className="weddings-grid">
      {images.map((src, i) => (
        <div className="weddings-card" key={i}>
          <img src={src} alt={`Wedding Scene ${i + 1}`} className="weddings-img" />
        </div>
      ))}
    </div>
    <div className="weddings-details">
      <h2>Why Choose Us?</h2>
      <ul>
        <li>Personalized planning tailored to your vision</li>
        <li>Experienced coordinators to manage every detail</li>
        <li>Exclusive venue and vendor relationships</li>
        <li>Stress-free coordination on your big day</li>
        <li>Memorable moments captured beautifully</li>
      </ul>
    </div>
    {/* <div className="weddings-contact">
      <span className="weddings-phone-icon" role="img" aria-label="phone">📞</span>
      <span className="weddings-phone-number">
        Contact Us: <a href="tel:4155551234">(415) 555-1234</a>
      </span>
    </div> */}
  </section>
  <Footer />
  </>
);


export default Weddings;
