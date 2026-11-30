import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const services = [
    {
      icon: "📋",
      title: "Financial Planning",
      description:
        "Plan your finances and achieve your future financial goals."
    },
    {
      icon: "📊",
      title: "Investment Advisory",
      description:
        "Get expert guidance to make smart investment decisions."
    },
    {
      icon: "🛡️",
      title: "Insurance Coverage",
      description:
        "Protect yourself and your family with suitable insurance."
    },
    {
      icon: "👥",
      title: "Mutual Funds",
      description:
        "Explore mutual fund options for long-term wealth creation."
    }
  ];

  return (
    <div className="home-container">

      {/* HERO SECTION */}

      <section className="hero-section">
        <center>
           <h1>Welcome to Dharma fin solution </h1>

           <p>
             We help you grow your wealth through smart financial planning,
            <br />
            investment advisory, insurance coverage, and mutual funds.
           </p>
        

        <Link to="/contact" className="hero-btn"><button>
          <Link to="/contact" className="hero-btn">🚀 Get in Touch</Link>
        </button>
        </Link>
        </center>
      </section>


      {/* CORE SERVICES SECTION */}

      <section className="core-services">

        <h2>Our Core Services</h2>

        <div className="home-services-grid">

          {services.map((service, index) => (
            <div className="home-service-card" key={index}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

            </div>
          ))}

        </div>

      </section>


      {/* MARKET ANALYSIS SECTION */}

      <section className="market-section">


        <div className="market-content">

          <h2>📊 We Analyze Markets For You</h2>
        <center>
          <p>
            Our team stays updated with market trends and provides
            useful insights to help you make informed investment
            decisions.
          </p>

          <p>
            We believe in smart financial planning, transparency,
            and helping our clients achieve their financial goals.
          </p>
        </center>
        </div>

      </section>


      {/* JOIN OUR NETWORK SECTION */}

      <section className="network-section">

        <h2>
          🤝 Join the Dharma fin solution 🤝
        </h2>

        <p>
          Be part of a growing legacy of financial empowerment.
        </p>

        <p>
          Start your journey with Dharma fin solution and help others
          grow their wealth confidently.
        </p>


        {/* TRUSTED PARTNERS */}

        <div className="partners-section">

          <h2>Our Trusted Partners</h2>

          <div className="partners-grid">

            <div className="partner-name">
              TATA AIA
            </div>

            <div className="partner-name">
              Policybazaar
            </div>

            <div className="partner-name">
              Angel One
            </div>

            <div className="partner-name">
              IIFL FINANCE
            </div>

          </div>

        </div>

        <Link to="/contact" className="investment-btn">
          📅 Start Investment
        </Link>

      </section>

    </div>
  );
}

export default Home;