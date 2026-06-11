import React from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { Link } from 'react-router-dom'
import { Navbar } from './Navbar'

const Homepage = () => {
  return (
    <>
      <Navbar />
      {/* hero-section remains but background is controlled via CSS */}
      <div className='hero-section' id="home">
        <div className="hero-inner">
          <h1 className='quote1'>Creating Unforgettable Events</h1>
          <p className='quote2'>We design and execute extraordinary experiences that leave lasting impressions.</p>
          <div className='buttons'>
            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              offset={-40}
              className="btn1"
            >
              Book now
            </ScrollLink>
            <Link to="/todaysdeal" className="btn2">
              Today's deal
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Homepage