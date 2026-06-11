import React from 'react'
import { Navbar } from './Navbar'
import Footer from './Footer'


export const Login = () => {
  
  
  return (
    <>
      <Navbar />
    <section className="contact-section" id="contact">
      <h1 className="contact-title">Fill Your Details</h1>
      <p className="contact-desc">
        Ready to create something extraordinary? Get in touch with our team today.
      </p>
      <form className="contact-form" >
        <div className="form-row">
          <div className="form-group">
            <label>Your Name </label>
            <input type="text" placeholder="John Cena" required />
          </div>
          <div className="form-group">
            <label>Email Address </label>
            <input type="email" placeholder="john@gmail.com" required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="(123) 456-7890" required />
          </div>
          <div className="form-group">
            <label>Place </label>
            <select required>
              <option value="" disabled hidden>Select an option</option>
              <option value="Calicut">Calicut</option>
              <option value="Ernakulam">Ernakulam</option>
              <option value="Malapuram">Malapuram</option>
              <option value="Thrissur">Thrissur</option>
              <option value="Trivandrum">Trivandrum</option>
              <option value="Kazargod">Kazargod</option>
              <option value="Palakkad">Palakkad</option>
              <option value="Idukki">Idukki</option>
              <option value="Kannur">Kannur</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group full-width">
            <label>Your Message </label>
            <textarea rows="4" placeholder="Tell us about your event..." required />
          </div>
        </div>

        <button type="submit" className="contact-btn">Submit</button>
      </form>

      {/* Toast container for popup messages */}
      
    </section>
      <Footer />
    </>
  )
}
export default Login