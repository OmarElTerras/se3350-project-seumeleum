import React from 'react';
import Slider from 'react-slick'; // Import the Slider component
import './HomePage.css'; // Ensure this file is in your src directory
import { useNavigate } from 'react-router-dom'; // Import useNavigate from 'react-router-dom'
import 'slick-carousel/slick/slick.css'; 
import 'slick-carousel/slick/slick-theme.css';

function HomePage() {
    const navigate = useNavigate();

    // Handler for navigating to the App component
    const navigateToApp = () => {
      navigate('/'); // Assuming your App component is at the root route
    };
  

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  };
  return (
    <div className="home">

   <div className="login-banner">
  <button className="login-button-main" onClick={() => navigate('/emoji-login')}> 
    <img src="./loginpic.png" alt="Login" className="login-icon"/>
    LOGIN
  </button>
</div>

      <div className="slider-container"> {/* Wrap Slider in this div */}
        <Slider {...sliderSettings}>
          <div>
            <img src="./pic1.jpg" alt="Slide 1" className="slide-image" />
          </div>
          <div>
            <img src="./pic2.jpg" alt="Slide 2" className="slide-image" />
          </div>
          <div>
            <img src="./pic3.jpg" alt="Slide 3" className="slide-image" />
          </div>
          <div>
            <img src="./pic4.jpg" alt="Slide 4" className="slide-image" />
          </div>
        </Slider>
      </div>
      

      <div className="content-section">

      <div className="about-us-container">
        <h2 className="about-us-title">About Us</h2> {/* Title for the About Us section */}
        <div className="about-us-section">
        <div className="about-us-section">
                <div className="about-column">
                    <img src="./cheer11.jpg" alt="Caregiver Social Support" className="about-image"/>
                    <h3>Caregiver Social Support</h3>
                    <p>Group creators and administrators of C.H.E.E.R., a social, recreation, and leisure program for young adults with intellectual disabilities.</p>
                </div>
                <div className="about-column">
                    <img src="./cheer12.jpg" alt="Assisted Employment" className="about-image"/>
                    <h3>Assisted Employment</h3>
                    <p>Providing CHEER Group members with job skill development opportunities and a variety of employment options.</p>
                </div>
                <div className="about-column">
                    <img src="./cheer13.jpg" alt="Vision Statement" className="about-image"/>
                    <h3>Vision Statement</h3>
                    <p>Building a community of inclusion and a circle of friendship to support and enhance the lives of individuals with intellectual disabilities and their families.</p>
                </div>
            </div>
        </div>
    </div>
      </div>

      
      <div className="store-section">
      <section className="store-location">
          <iframe
  title="Store Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12626.65432313307!2d-81.833122015055!3d43.08007152067046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882f13a841b4229b%3A0x66f06e35c9ded4ab!2s8685%20Rock%20Glen%20Rd%2C%20Arkona%2C%20ON%20N0M%201B0!5e0!3m2!1sen!2sca!4v1706908833034!5m2!1sen!2sca"
  width="600"
  height="450"
  style={{ border: 0 }} // Corrected style application
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>

        </section> 
        <section className="store-info">
          <div className="store-container">
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
            <h3>Store Location</h3>
            <p>8685 Rock Glen Rd, Arkona, ON, Canada, Ontario</p>
            <br></br>            
            <br></br>
            <h3>Store Hours</h3>
            <p>Mon-Fri: 9am - 5pm</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
