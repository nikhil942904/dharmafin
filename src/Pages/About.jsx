import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about-container">

      {/* ABOUT HEADING */}
      <div className="about-heading">
        <h1>About Us</h1>
        <h2>Karma Financial Solutions</h2>
        <p>
          Helping You Grow & Protect Your Wealth With Confidence
        </p>
      </div>

      {/* ABOUT CONTENT */}
      <div className="about-content">

        {/* LEFT SIDE */}
        <div className="about-left">

          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f"
            alt="Financial Services"
            className="about-image"
          />

          <div className="why-choose">
            <h2>💡 Why Choose Us?</h2>

            <p>✅ Transparent, honest advice</p>
            <p>✅ Real-time data & insights</p>
            <p>✅ Beginner to pro educational content</p>
            <p>✅ Trusted financial guidance</p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">

          <p>
            At Karma Financial Solutions, we believe that
            <strong> financial freedom isn't just a goal—it's your right.</strong>
            Whether you're just starting your investment journey
            or planning for long-term wealth, we're here to guide
            you every step of the way.
          </p>

          <p>
            With a passion for <strong>transparency, trust, and results</strong>,
            we offer expert-backed services to meet your unique goals.
          </p>

          {/* CONTACT BOX */}
          <div className="about-contact-box">
            <h3>💬 Let's Talk</h3>

            <p>
              Your wealth. Your goals. Our mission.
            </p>

            <Link to="/contact" className="about-contact-btn">
              📅 Book Your Free Consultation
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default About;