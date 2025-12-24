import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-us-container">
      <div className="about-us-content">
        <h1>About Paradise Nursery</h1>

        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Welcome to Paradise Nursery, your premier destination for beautiful houseplants!
            Founded with a passion for bringing nature indoors, we have been helping plant
            enthusiasts transform their spaces into green paradises since 2020.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            At Paradise Nursery, our mission is to make the joy of plant ownership accessible
            to everyone. We believe that every home deserves a touch of nature, and we're
            committed to providing high-quality, healthy plants at affordable prices.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Offer</h2>
          <ul>
            <li>Wide variety of indoor and outdoor plants</li>
            <li>Expert plant care advice and support</li>
            <li>Sustainable and eco-friendly practices</li>
            <li>Quality guarantee on all our plants</li>
            <li>Fast and secure delivery</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Our Promise</h2>
          <p>
            We carefully nurture each plant in our collection, ensuring they arrive at your
            doorstep healthy and ready to thrive. Our team of plant experts is always available
            to help you choose the perfect plant and provide care tips to keep it flourishing.
          </p>
        </section>

        <section className="about-section">
          <h2>Contact Us</h2>
          <p>
            Have questions? We'd love to hear from you!<br />
            Email: info@paradisenursery.com<br />
            Phone: (555) 123-4567<br />
            Address: 123 Green Street, Plant City, FL 33563
          </p>
        </section>

        <div className="about-buttons">
          <Link to="/products" className="shop-now-btn">Shop Now</Link>
          <Link to="/" className="home-btn">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
