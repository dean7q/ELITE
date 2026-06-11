import React from 'react'

const Footer = () => (
  <footer>
    <div className="footer-cta">
      <h2>Ready to Create Your Perfect Event?</h2>
      <p>Contact us today for a free consultation and let's bring your vision to life.</p>
      <button className="footer-cta-btn">Get Started Now</button>
    </div>
    <div className="footer-main">
      <div className="footer-col brand">
        <div className="footer-logo">
          <span role="img" aria-label="events" style={{ fontSize: '2.2rem', color: '#ffd700', marginRight: '10px' }}>🥂</span>
          <span className="footer-brand">Elite Events</span>
        </div>
        <div className="footer-desc">
          Creating unforgettable experiences since 2021.
        </div>
        <div className="footer-social">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </div>
      <div className="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Portfolio</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Services</h4>
        <ul>
          <li ><a href="#">Wedding Planning</a></li>
          <li><a href="#">Corporate Events</a></li>
          <li><a href="#">Social Gatherings</a></li>
          <li><a href="#">Venue Selection</a></li>
          <li><a href="#">Full Catering</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Newsletter</h4>
        <p>Subscribe to get event planning tips and special offers.</p>
        {/* <form className="footer-newsletter">
          <input type="email" placeholder="Your Email" />
          <button type="submit" className="footer-send-btn">
            <span role="img" aria-label="send">📤</span>
          </button>
        </form> */}
      </div>
    </div>
    <div className="footer-bottom">
      <hr />
      <p>© 2021 Elite Events. All rights reserved.</p>
    </div>
  </footer>
)

export default Footer