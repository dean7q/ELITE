import React from 'react';
import { Navbar } from './Navbar';
import Footer from './Footer';

const images = [
  "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1592868859049-dfdcd6c07c29?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1638704890058-841a4a376654?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
]

const Cateringservices = () => (
  <>
  <Navbar />
  
  <section className="cateringservices-section">
    <h1 className="cateringservices-title">Elite Catering Creations</h1>
    <p className="cateringservices-desc">
      Deliciously curated catering experiences that elevate every event with taste and elegance.
    </p>
    <div className="cateringservices-grid">
      {images.map((src, i) => (
        <div className="cateringservices-card" key={i}>
          <img src={src} alt={`cateringservices ${i + 1}`} className="cateringservices-img" />
        </div>
      ))}
    </div>
    <div className="cateringservices-details">
      <h2>Why Choose Us?</h2>
      <ul>
        <li>Personalized planning tailored to your vision</li>
        <li>Experienced coordinators to manage every detail</li>
        <li>Exclusive venue and vendor relationships</li>
        <li>Stress-free coordination on your big day</li>
        <li>Memorable moments captured beautifully</li>
      </ul>
    </div>
    {/* <div className="cateringservices-contact">
      <span className="cateringservices-phone-icon" role="img" aria-label="phone">📞</span>
      <span className="cateringservices-phone-number">
        Contact Us: <a href="tel:4155551234">(415) 555-1234</a>
      </span>
    </div> */}
  </section>
  <Footer />
  </>
);

export default Cateringservices;
