import React from 'react'
import { Link } from 'react-router-dom'

const images = [
  "https://media.istockphoto.com/id/479977238/photo/table-setting-for-an-event-party-or-wedding-reception.jpg?s=612x612&w=0&k=20&c=yIKLzW7wMydqmuItTTtUGS5cYTmrRGy0rXk81AltdTA=",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZXZlbnR8ZW58MHx8MHx8fDA%3D"
]

const Portfolio = () => (
  <section className="portfolio-section" id="portfolio">
    <h1 className="portfolio-title">Our Event Portfolio</h1>
    <p className="portfolio-desc">
      A glimpse into some of our most memorable events.
    </p>
    <div className="portfolio-grid">
      {images.map((src, i) => (
        <div className="portfolio-card" key={i}>
          <img src={src} alt={`Event ${i + 1}`} className="portfolio-img" />
        </div>
      ))}
    </div>
    <div className="portfolio-btn-wrap">
      <Link to="/viewmoreevents" style={{ textDecoration: 'none' }}>
      <button className="portfolio-btn">View More Events</button>
      </Link>
    </div>
  </section>
)

export default Portfolio