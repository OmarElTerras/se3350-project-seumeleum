import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
    </Router>
  );
}

export default App;
