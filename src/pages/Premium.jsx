import React from 'react';
import { Link } from 'react-router-dom';

const Premium = () => {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <span className="badge bg-premium-gold text-dark mb-2 px-3 py-2 rounded-pill shadow-sm" style={{ backgroundColor: 'gold', fontWeight: 'bold' }}>
          👑 CHRONICLE PREMIUM
        </span>
        <h1 className="fw-bold display-5 mb-3 text-dark-theme">Unlock the Full Story</h1>
        <p className="text-muted lead mx-auto" style={{ maxWidth: '600px' }}>
          Get unlimited access to exclusive longform articles, deep-dive analyses, and ad-free browsing.
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {/* Basic Tier */}
        <div className="col-12 col-md-6 col-lg-4 d-flex">
          <div className="card border-0 shadow-sm rounded-4 w-100 flex-column d-flex p-4" style={{ backgroundColor: 'var(--bg-card)' }}>
            <div className="mb-4">
              <h3 className="fs-5 fw-bold text-dark-theme mb-1">Basic</h3>
              <p className="text-muted small">For casual readers</p>
              <div className="mt-3 mb-2">
                <span className="fs-1 fw-bold text-dark-theme">$4.99</span>
                <span className="text-muted"> / month</span>
              </div>
            </div>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-4 flex-grow-1 text-dark-theme">
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Unlimited standard articles
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> 5 Premium articles/month
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Weekly Newsletter
              </li>
            </ul>
            <button className="btn btn-outline-danger w-100 rounded-pill fw-bold py-2 mt-auto">
              Subscribe Basic
            </button>
          </div>
        </div>

        {/* Pro Tier (Popular) */}
        <div className="col-12 col-md-6 col-lg-4 d-flex">
          <div className="card border-danger shadow-lg rounded-4 w-100 flex-column d-flex p-4 position-relative" style={{ backgroundColor: 'var(--bg-card)', borderWidth: '2px' }}>
            <div className="position-absolute top-0 start-50 translate-middle badge bg-danger rounded-pill px-3 py-2">
              MOST POPULAR
            </div>
            <div className="mb-4 mt-2">
              <h3 className="fs-5 fw-bold text-dark-theme mb-1">Professional</h3>
              <p className="text-muted small">For news enthusiasts</p>
              <div className="mt-3 mb-2">
                <span className="fs-1 fw-bold text-danger">$9.99</span>
                <span className="text-muted"> / month</span>
              </div>
            </div>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-4 flex-grow-1 text-dark-theme">
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Unlimited Premium articles
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Completely Ad-Free
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Daily briefings
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Comment & engage
              </li>
            </ul>
            <button className="btn btn-danger w-100 rounded-pill fw-bold py-2 mt-auto">
              Subscribe Pro
            </button>
          </div>
        </div>

        {/* Annual Tier */}
        <div className="col-12 col-md-6 col-lg-4 d-flex">
          <div className="card border-0 shadow-sm rounded-4 w-100 flex-column d-flex p-4" style={{ backgroundColor: 'var(--bg-card)' }}>
            <div className="mb-4">
              <h3 className="fs-5 fw-bold text-dark-theme mb-1">Annual VIP</h3>
              <p className="text-muted small">Best value for power readers</p>
              <div className="mt-3 mb-2">
                <span className="fs-1 fw-bold text-dark-theme">$89.99</span>
                <span className="text-muted"> / year</span>
              </div>
              <div className="badge bg-success bg-opacity-25 text-success rounded-pill mt-1">
                Save 25% annually
              </div>
            </div>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-4 flex-grow-1 text-dark-theme">
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Everything in Pro
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Exclusive webinars
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> VIP support
              </li>
              <li className="d-flex align-items-center gap-2">
                <span className="text-success">✓</span> Gift 1 sub to a friend
              </li>
            </ul>
            <button className="btn btn-outline-danger w-100 rounded-pill fw-bold py-2 mt-auto">
              Subscribe Annual
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;
