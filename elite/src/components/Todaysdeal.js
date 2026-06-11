import React from 'react'
import { Navbar } from './Navbar'
import Footer from './Footer'

const Todaysdeal = () => (
  <>
    <Navbar />

    <section className="todaysdeal-section">
      <h1 className="todaysdeal-title">Today's Best Deals</h1>
      <p className="todaysdeal-desc">Check out our exclusive offers available today!</p>

      <div className="todaysdeal-grid">

        <div className="todaysdeal-card">
          <img
            src="https://plus.unsplash.com/premium_photo-1663076211121-36754a46de8d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
            alt="Wedding Package - 20% Off"
            className="todaysdeal-img"
          />
          <h2 className="todaysdeal-heading">Wedding Package - 20% Off</h2>
          <p className="todaysdeal-text">Book your wedding event this month and get 20% off on venue and catering.</p>
        </div>

        <div className="todaysdeal-card">
          <img
            src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0"
            alt="Corporate Event Special"
            className="todaysdeal-img"
          />
          <h2 className="todaysdeal-heading">Corporate Event Special</h2>
          <p className="todaysdeal-text">Free event planning consultation for all corporate bookings made this week.</p>
        </div>

        <div className="todaysdeal-card">
          <img
            src="https://plus.unsplash.com/premium_photo-1691688120469-b03c249e7158?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0"
            alt="Birthday Bash Deal"
            className="todaysdeal-img"
          />
          <h2 className="todaysdeal-heading">Birthday Bash Deal</h2>
          <p className="todaysdeal-text">Get a complimentary cake and decor for birthday parties above 50 guests.</p>
        </div>

      </div>
    </section>

    <Footer />
  </>
)

export default Todaysdeal
