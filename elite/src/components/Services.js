import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ServiceCard from './Servicecard';

// 🎯 1. THIS IS YOUR IMAGE DICTIONARY
// Make sure the names on the left match your database category names exactly!
const imageMap = {
  "Weddings": "https://images.pexels.com/photos/962350/pexels-photo-962350.jpeg",
  "Catering Services": "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=600&auto=format&fit=crop",
  "Graduations": "https://images.pexels.com/photos/8106679/pexels-photo-8106679.jpeg",
  "Concerts & Festivals": "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop",
  "Private Parties": "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=600&auto=format&fit=crop",
  "Corporate Events": "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop",
  "default": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop"
};

const Services = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/categories');
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories for website:", err);
      }
    };
    fetchCategories();
  }, []);

  return (
    <section style={{ padding: '100px 20px', backgroundImage: "url('https://images.pexels.com/photos/35344829/pexels-photo-35344829.jpeg')", backgroundSize: 'cover', backgroundPosition: 'center', textAlign: 'center' }} id="services">
      <h1 style={{ color: '#ffffff', fontSize: '3rem', fontWeight: '800', marginBottom: '10px' }}>
        Our Event Services
      </h1>
      <p style={{ color: '#ffffff', marginBottom: '60px', maxWidth: '700px', margin: '0 auto 60px', opacity: 0.9 }}>
        From intimate gatherings to large-scale celebrations, we handle every detail with precision and creativity.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '40px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {categories.map((cat) => (
          <Link
            key={cat._id}
            to={`/${cat.name.toLowerCase().replace(/\s+/g, '')}`}
            style={{ textDecoration: 'none' }}
          >
            <ServiceCard
              title={cat.name}
              description={cat.desp}
              // 🎯 2. LOOK UP THE IMAGE URL AND PASS IT AS A PROP
              bgImage={imageMap[cat.name.trim()] || imageMap["default"]}
              images={[]}
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Services;