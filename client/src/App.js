import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AboutPage from './AboutPage'; // Make sure this file exists
import ContactForm from './ContactForm'; // Make sure this file exists
import NewsletterSignup from './NewsletterSignup'; // Make sure this file exists
import AdminPanel from './AdminPanel'; // Make sure this file exists
import LoginPage from './LoginPage'; // Make sure this file exists
import HomePage from './HomePage'; // Make sure this file exists
import Register from './Register';
import './App.css'; // Make sure this file exists and is in the same directory as App.js

function App() {
  return (
    <Router>
      <div className="App">
      <header className="home-header">
      <img src="./1.png" alt="Company Logo" className="company-logo" />
        <h1 className="header-title">Ongoing Living & Learning Inc.</h1> {/* Title after the logo */}
        <button className="login-button-header">User Login</button>
        <button className="signup-button-header">Sign Up</button> {/* Added Sign Up button */}
        <button className="donate-button-header">Donate</button> {/* Added Donate button */}
      </header>
        <Routes>
        <Route path="/newsletter" element={<NewsLetter />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/signup" element={<NewsletterSignup />} />
          <Route path="/login" element={<LoginPage />} />
          {/* Replace 'PrivateRoute' with your own logic to handle authentication */}
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </div>
      <footer className="home-footer">
        <p>Contact us here</p>
<Link to="/contact">        <button 
          className="contact-button" 
          style={{ backgroundColor: 'var(--button-donate)', color: 'white' }} // Inline styles for the button
>Contact
        </button ></Link>
      </footer>
    </Router>

    
  );
}

export default App;
