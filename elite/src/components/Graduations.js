import React from 'react';
import { Navbar } from './Navbar';
import Footer from './Footer';

const images = [
  "https://images.unsplash.com/photo-1680733116587-3790d7c375c8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1758270703884-2bdf92250fb9?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1747836130964-a4e5e69ad619?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
]

const Graduations = () => (
  <>
  <Navbar />
  <section className="graduations-section">
    <h1 className="graduations-title">Elite Graduation Moments</h1>
    <p className="graduations-desc">
      Expertly organized graduation celebrations that honor achievements and create unforgettable milestones.
    </p>
    <div className="graduations-grid">
      {images.map((src, i) => (
        <div className="graduations-card" key={i}>
          <img src={src} alt={`graduations ${i + 1}`} className="graduations-img" />
        </div>
      ))}
    </div>
    <div className="graduations-details">
      <h2>Why Choose Us?</h2>
      <ul>
        <li>Personalized planning tailored to your vision</li>
        <li>Experienced coordinators to manage every detail</li>
        <li>Exclusive venue and vendor relationships</li>
        <li>Stress-free coordination on your big day</li>
        <li>Memorable moments captured beautifully</li>
      </ul>
    </div>
    {/* <div className="graduations-contact">
      <span className="graduations-phone-icon" role="img" aria-label="phone">📞</span>
      <span className="graduations-phone-number">
        Contact Us: <a href="tel:4155551234">(415) 555-1234</a>
      </span>
    </div> */}
  </section>
  <Footer />
  </>
);

export default Graduations;
