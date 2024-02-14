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
import './App.css'; // Make sure this file exists and is in the same directory as App.js
import './ContactUs.css';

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
            <Route path="/" element={<HomePage />} />
          </Routes>
        </div>
        <footer className="home-footer">
          <p>Contact us here</p>
          <Link to="/contact">
            <button className="contact-button" style={{ backgroundColor: 'var(--button-donate)', color: 'white' }}>Contact</button>
          </Link>
        </footer>
      </div>
    </Router>
  );
}

export default App;