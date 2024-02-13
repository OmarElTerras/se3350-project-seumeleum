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
      <button className="login-button-main" onClick={() => navigate('/emoji-login')}>LOGIN</button>
            </div>
   <div className="login-banner">
  <button className="login-button-main">
    <img src="./loginpic.png" alt="Login" className="login-icon" />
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
        <section className="about-us">
          <h2>About Us</h2>
          <p>"Founded with a mission to empower and support individuals with higher functioning intellectual disabilities, the CHEER Group is a vibrant community initiative that brings families together to provide affordable and effective support. By pooling resources, we offer a 4:1 support worker ratio, ensuring personalized attention while maintaining cost-efficiency, made possible through the Passport funding program. Our full-time and part-time staff, supplemented by dedicated high school volunteers, engage our attendees in a diverse range of activities at our clubhouse located at the scenic Rock Glen Family Resort. Here, members enjoy access to various facilities and participate in projects that integrate with the wider community, including special monthly outings. Our focus lies in fostering life, social, and leisure skills, with a strong emphasis on community inclusion. In 2023, we expanded our scope with the launch of Cheer Canteen and Roxy’s Putter Golf course, providing a nurturing workplace for our members to develop job skills in a supportive environment. Additionally, our caregiver support group, Cheer Connections, established in 2021, offers a network of support, sharing knowledge and resources to tackle common challenges like ODSP, housing, and social opportunities. Funded by the Ontario Caregivers Association and supported by community donors, we are a close-knit group dedicated to creating an inclusive community where every individual and caregiver thrives. Join us in our journey towards joy, inclusion, and empowerment."</p>
        </section>
      </div>
      <div className="store-section">
      <section className="store-location">
          <h3>Store Location</h3>
          <p>8685 Rock Glen Rd, Arkona, ON, Canada, Ontario</p>
          {/* Google Maps Iframe - Replace 'YOUR_IFRAME_SRC' with the actual src from Google Maps */}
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

        </section>  <section className="store-hours">
          <h3>Store Hours</h3>
          <p>Mon-Fri: 9am - 5pm</p>
        </section>
      </div>
    </div>
  );
}

export default HomePage;
