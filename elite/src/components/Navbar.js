import React from 'react';
import { useLocation } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';

export const Navbar = () => {
  const location = useLocation();
  
  const isHome = location.pathname === '/';
  const isServices = location.pathname === '/';
  const isPortfolio = location.pathname === '/';
  const isAbout = location.pathname === '/';

  return (
    <>
      <div className="Navbar">
        <div className="heading">
          <span role="img" aria-label="events" style={{ fontSize: '1.5rem', marginRight: '10px' }}>🥂</span>
          <span style={{ fontWeight: 'bold', fontSize: '1.3rem' }}>Elite Events</span>
        </div>
        <div className="subheading">
          <ul>
            <li>
              {isHome ? (
                <ScrollLink to="home" smooth={true} duration={500} offset={-80} spy={true}>Home</ScrollLink>
              ) : (
                <RouterLink to="/">Home</RouterLink>
              )}
            </li>
            <li>
              {isServices ? (
                <ScrollLink to="services" smooth={true} duration={500} offset={-80} spy={true}>Services</ScrollLink>
              ): (
                <RouterLink to="/">Services</RouterLink>
              )}
            </li>
            <li>
              {isPortfolio ? (
              <ScrollLink to="portfolio" smooth={true} duration={500} offset={-40} spy={true}>Portfolio</ScrollLink>
              ) : (
                <RouterLink to="/">Portfolio</RouterLink>
              )}
            </li>
            <li>
              {isAbout ? (
              <ScrollLink to="about" smooth={true} duration={500} offset={-40} spy={true}>About</ScrollLink>
              ) : (
                <RouterLink to="/">About</RouterLink>
              )}
            </li>
          </ul>
        </div>
        {/* <div className='loginbutton'>
        <RouterLink to="/login">Login </RouterLink>
        

      </div> */}
      </div>
      
    </>
  );
};
