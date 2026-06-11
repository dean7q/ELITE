import React from 'react';
import { Navbar } from './Navbar';
import Footer from './Footer';

// Dynamic premium concert imagery assets
const images = [
  "https://images.unsplash.com/photo-1656450552703-83ea08a43263?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1723795341972-5b06b40936bf?q=80&w=1195&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1576419840119-bddd76d62bbc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
]

const Concertsandfestivals = () => (
  <>
  <Navbar />
  {/* ✅ Reusing the working layout styling classes from your CSS system */}
  <section className="weddings-section">
    <h1 className="weddings-title">Concerts & Festivals</h1>
    <p className="weddings-desc">
      Vibrant concerts and festivals crafted to thrill audiences and leave lasting impressions.
    </p>
    <div className="weddings-grid">
      {images.map((src, i) => (
        <div className="weddings-card" key={i}>
          <img src={src} alt={`Concert Scene ${i + 1}`} className="weddings-img" />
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
  </section>
  <Footer />
  </>
);

export default Concertsandfestivals;