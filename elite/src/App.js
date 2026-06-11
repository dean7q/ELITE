import React, { Children } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from './components/Homepage'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Aboutus from './components/Aboutus'
import Form from './components/Form'
import Footer from './components/Footer'
import Todaysdeal from './components/Todaysdeal'
import Corporateevents from './components/Corporateevents'
import Weddings from './components/Weddings'
import Socialgatherings from './components/Socialgatherings'
import Graduations from './components/Graduations'
import Concertsandfestivals from './components/Concertsandfestivals'
import Cateringservices from './components/Cateringservices'
import Viewmoreevents from './components/Viewmoreevents'
import { createBrowserRouter } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Login } from './components/Login'
const App = () => (
  <Router>
    {/* <Homepage/> */} 
    <Routes>
  <Route
    path="/"
    element={
      <>
        <Homepage />
        <Services />
        <Portfolio />
        <Aboutus />
        <Form />
        <Footer />
      </>
    }
  />
  <Route path="/todaysdeal" element={<Todaysdeal />} />
  <Route path="/corporateevents" element={<Corporateevents />} /> 
  <Route path="/weddings" element={<Weddings />} />
  <Route path="/graduations" element={<Graduations />} />
  <Route path="/cateringservices" element={<Cateringservices />} />
  <Route path="/viewmoreevents" element={<Viewmoreevents />} />
  <Route path="/Login" element={<Login />} />

  {/* ✅ 1. Concerts & Festivals Route using fixed styles */}
  <Route path="/concertsandfestivals" element={<Concertsandfestivals />} />

  {/* 🎯 ADD THIS NEW LINE RIGHT HERE TO MATCH THE DYNAMIC URL: */}
<Route path="/concerts&festivals" element={<Concertsandfestivals />} />

  {/* ✅ 2. Private Parties Route pointing to your updated Socialgatherings file */}
  <Route path="/privateparties" element={<Socialgatherings />} />
</Routes>
  </Router>
)


export default App