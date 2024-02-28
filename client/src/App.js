import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AboutPage from './AboutPage';
import ContactForm from './ContactForm';
import AdminPanel from './AdminPanel';
import LoginPage from './LoginPage';
import HomePage from './HomePage';
import Register from './Register';
import Newsletter from './NewsletterSignup'; // Make sure this file exists
import EmojiLogin from './EmojiLogin';
import Calendar from './Calendar';
import ParentPage from './ParentPage';
import './App.css'; // Make sure this file exists and is in the same directory as App.js
import './ContactUs.css';
import './Footer.css'; // Make sure you link the CSS file


function App() {
  useEffect(() => {
    document.title = "CHEER"; // This sets the tab title
  }, []);
  return (
    <Router>
      <div className="App">
        <header className="home-header">
          <img src="./1.png" alt="Company Logo" className="company-logo" />
          <h1 className="header-title">Ongoing Living & Learning Inc.</h1>
          <Link to="/"><button className="home-button-header">Home</button></Link>
          <Link to="/login"><button className="login-button-header">User Login</button></Link>
          <Link to="/register"><button className="signup-button-header">Sign Up</button></Link>
          <button className="donate-button-header">Donate</button>
        </header>
        <div className="main-content"> {/* This div wraps around Routes to allow flex styling */}
          <Routes>
            <Route path="/about" element={<AboutPage />} />
            <Route path="/Newsletter" element={<Newsletter />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/emoji-login" element={<EmojiLogin />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/register" element={<Register/>}/> 
            <Route path="/Calendar" element={<Calendar/>}/>   
            <Route path="/ParentPage" element={<ParentPage/>}/>   
            <Route path="/" element={<HomePage />} />
          </Routes>
        </div>


        <footer className="footer">
      <div className="footer-section">
        <h2>Ongoing Living & Learning Inc</h2>
      </div>
      <div className="footer-section facebook-section">
        <h3>Find us on Facebook</h3>
        <a href="https://www.facebook.com/cheer.2023">CHEER Facebook Page</a>
        <a href="https://www.facebook.com/familyconnectionscheer">CHEER Connections Facebook Page</a>
        <a href="https://www.facebook.com/people/Roxys-Mini-Golf-and-Cheer-Canteen/100057044577232/">CHEER Works Facebook Page</a>
      </div>
      <div className="footer-section contact-section">
        <h3>Contact Us</h3>
        <Link to="/contact" className="footer-button">Contact</Link>
      </div>
    </footer>
        

      </div>
    </Router>
  );
}

export default App;