import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AboutPage from './AboutPage'; // Make sure this file exists
import Newsletter from './NewsletterSignup'
import EmojiLogin from './EmojiLogin'
import ContactForm from './ContactForm'; // Make sure this file exists
import AdminPanel from './AdminPanel'; // Make sure this file exists
import LoginPage from './LoginPage'; // Make sure this file exists
import HomePage from './HomePage'; // Make sure this file exists
import Register from './Register';
import './App.css'; // Make sure this file exists and is in the same directory as App.js
import './ContactUs.css';

function App() {
  return (
    <Router>
      <div className="App">
      <header className="home-header">
          <img src="./1.png" alt="Company Logo" className="company-logo" />
          <h1 className="header-title">Ongoing Living & Learning Inc.</h1>
          <Link to="/"><button className="home-button-header">Home</button></Link>
          <button className="login-button-header">User Login</button>
          <button className="signup-button-header">Sign Up</button>
          <button className="donate-button-header">Donate</button>
        </header>
        <Routes>
          <Route path="/about" element={<AboutPage />} />
          <Route path="/Newsletter" element={<Newsletter />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/emoji-login" element={<EmojiLogin />} />
          {/* Replace 'PrivateRoute' with your own logic to handle authentication */}
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/register" element={<Register/>} />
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
