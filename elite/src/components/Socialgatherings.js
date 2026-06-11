import React from 'react';
import { Navbar } from './Navbar';
import Footer from './Footer';

// Dynamic premium imagery assets for personal private celebrations
const images = [
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop"
];

const Socialgatherings = () => (
  <>
  <Navbar />
  {/* ✅ Reusing the working layout styling classes from your CSS system */}
  <section className="weddings-section">
    <h1 className="weddings-title">Private Parties</h1>
    <p className="weddings-desc">
      Exclusive, high-energy personal celebrations featuring custom layouts for milestone birthdays and elegant galas.
    </p>
    <div className="weddings-grid">
      {images.map((src, i) => (
        <div className="weddings-card" key={i}>
          <img src={src} alt={`Private Party Scene ${i + 1}`} className="weddings-img" />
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

export default Socialgatherings;