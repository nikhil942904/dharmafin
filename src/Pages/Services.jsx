import React from "react";

function Services() {
  return (
    <div className="services-container">

      <div className="services-heading">
        <h1>Our Services</h1>
        <p>
          We provide financial solutions to help you
          plan your future.
        </p>
      </div>

      <div className="services-grid">

        <div className="service-card">
          <h2>💰</h2>
          <h3>Financial Planning</h3>
          <p>
            Plan your financial future with suitable
            financial planning services.
          </p>
        </div>

        <div className="service-card">
          <h2>📈</h2>
          <h3>Investment Services</h3>
          <p>
            Explore investment options based on
            your financial goals and risk profile.
          </p>
        </div>

        <div className="service-card">
          <h2>🛡️</h2>
          <h3>Insurance Services</h3>
          <p>
            Understand insurance options to help
            protect your family and assets.
          </p>
        </div>

        <div className="service-card">
          <h2>📊</h2>
          <h3>Tax Planning</h3>
          <p>
            Get assistance with tax planning
            and tax-related financial matters.
          </p>
        </div>

        <div className="service-card">
          <h2>🏦</h2>
          <h3>Loan Services</h3>
          <p>
            Explore loan options for your personal
            and business requirements.
          </p>
        </div>

        <div className="service-card">
          <h2>🎯</h2>
          <h3>Retirement Planning</h3>
          <p>
            Prepare for your retirement with
            long-term financial planning.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Services;