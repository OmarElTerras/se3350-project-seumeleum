import React from 'react';
import './HomePage.css'; // Ensure this file is in your src directory

function HomePage() {
  return (
    <div className="home">
      <header className="home-header">
        <img src="./cheer connections .png" alt="Company Logo" className="company-logo" />
        <button className="login-button-header">User Login</button>
      </header>
      <div className="login-banner">
        <button className="login-button-main">LOGIN</button>
      </div>
      <div className="content-section">
        <section className="about-us">
          <h2>About Us</h2>
          <p>"Founded with a mission to empower and support individuals with higher functioning intellectual disabilities, the CHEER Group is a vibrant community initiative that brings families together to provide affordable and effective support. By pooling resources, we offer a 4:1 support worker ratio, ensuring personalized attention while maintaining cost-efficiency, made possible through the Passport funding program. Our full-time and part-time staff, supplemented by dedicated high school volunteers, engage our attendees in a diverse range of activities at our clubhouse located at the scenic Rock Glen Family Resort. Here, members enjoy access to various facilities and participate in projects that integrate with the wider community, including special monthly outings. Our focus lies in fostering life, social, and leisure skills, with a strong emphasis on community inclusion. In 2023, we expanded our scope with the launch of Cheer Canteen and Roxy’s Putter Golf course, providing a nurturing workplace for our members to develop job skills in a supportive environment. Additionally, our caregiver support group, Cheer Connections, established in 2021, offers a network of support, sharing knowledge and resources to tackle common challenges like ODSP, housing, and social opportunities. Funded by the Ontario Caregivers Association and supported by community donors, we are a close-knit group dedicated to creating an inclusive community where every individual and caregiver thrives. Join us in our journey towards joy, inclusion, and empowerment."
</p>
        </section>
        <img src="./cheerpic.jpg" alt="About Us" className="about-image" />
      </div>
      <div className="store-section">
        <section className="store-location">
          <h3>Store Location</h3>
          <p>1234 Street Address, City, Country</p>
        </section>
        <section className="store-hours">
          <h3>Store Hours</h3>
          <p>Mon-Fri: 9am - 5pm</p>
        </section>
      </div>
      <footer className="home-footer">
        <p>Contact us at info@yourcompany.com</p>
      </footer>
    </div>
  );
}

export default HomePage;
