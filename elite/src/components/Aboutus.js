import React from 'react'

const stats = [
  { value: '200+', label: 'Events Per Year' },
  { value: '97%', label: 'Client Satisfaction' },
  { value: '50+', label: 'Professional Staff' },
  { value: '12+', label: 'Years Experience' }
]

const Aboutus = () => (
  <section className="about-section" id="about">
    <div className="about-content">
      <div className="about-left">
        <h1 className="about-title">Our Story & Experience</h1>
        <p className="about-desc">
          Founded in 2010, Elite Events has grown from a small local business to one of the most trusted names in event management across the region.<br /><br />
          Our team of passionate professionals combines creativity with meticulous planning to deliver events that exceed expectations. We believe every occasion is unique and deserves a personalized approach.
        </p>
        <div className="about-stats">
          {stats.map((s, i) => (
            <div className="about-stat" key={i}>
              <span className="about-stat-value">{s.value}</span>
              <span className="about-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="about-right">
        <div className="about-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80"
            alt="Elite Events Team"
            className="about-img"
          />
          <div className="about-quote">
            "Creating memorable experiences is not just our job, it's our passion."<br />
            <span className="about-quote-author">— Hamdan Ashiq, Founder</span>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Aboutus