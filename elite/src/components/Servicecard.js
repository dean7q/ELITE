import React, { useState } from 'react';

// 🎯 1. Notice we added 'bgImage' to the incoming properties here!
const ServiceCard = ({ title, description, bgImage }) => {
  const [hovered, setHovered] = useState(false);

  const cardStyle = {
    // 🎯 2. This layers a semi-transparent dark tint overlay over your custom background image URL
    backgroundImage: `linear-gradient(${hovered ? 'rgba(0, 0, 0, 0.65)' : 'rgba(0, 0, 0, 0.55)'}, ${hovered ? 'rgba(0, 0, 0, 0.75)' : 'rgba(0, 0, 0, 0.65)'}), url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',

    borderRadius: '60px',
    padding: '70px 40px',
    textAlign: 'center',
    transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)', // Smooth hover movement
    border: hovered ? '2px solid #ffd700' : '2px solid rgba(255, 255, 255, 0.1)',
    cursor: 'pointer',
    transform: hovered ? 'translateY(-10px) scale(1.02)' : 'none',
    boxShadow: hovered ? '0 25px 50px rgba(0,0,0,0.4)' : '0 4px 15px rgba(0,0,0,0.05)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden'
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 🎯 3. Text colors are flipped to crisp white so they pop off the image backgrounds perfectly */}
      <h3 style={{
        color: '#ffffff',
        marginBottom: '20px',
        fontSize: '1.75rem',
        fontWeight: '700',
        letterSpacing: '-0.3px',
        textShadow: '0 2px 4px rgba(0,0,0,0.5)' // Soft drop shadow so text stands out on any image texture
      }}>
        {title}
      </h3>

      <p style={{
        color: hovered ? '#ffffff' : '#e2e8f0',
        fontSize: '0.95rem',
        lineHeight: '1.7',
        maxWidth: '280px',
        margin: 0,
        textShadow: '0 1px 3px rgba(0,0,0,0.5)'
      }}>
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;