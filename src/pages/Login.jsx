import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card border-0 shadow-lg p-4 p-md-5 rounded-4" style={{ backgroundColor: 'var(--bg-card)' }}>
            <div className="text-center mb-4">
              <h2 className="fw-bold mb-2 text-dark-theme">Welcome Back</h2>
              <p className="text-muted small">Sign in to access premium content and bookmarks.</p>
            </div>
            
            <form>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-dark-theme">Email address</label>
                <input type="email" className="form-control form-control-lg bg-light border-0" placeholder="name@example.com" required style={{ fontSize: '0.9rem' }} />
              </div>
              <div className="mb-4">
                <label className="form-label small fw-semibold text-dark-theme d-flex justify-content-between">
                  Password
                  <a href="#" className="text-danger text-decoration-none small">Forgot?</a>
                </label>
                <input type="password" className="form-control form-control-lg bg-light border-0" placeholder="••••••••" required style={{ fontSize: '0.9rem' }} />
              </div>
              <div className="mb-4 form-check">
                <input type="checkbox" className="form-check-input" id="rememberMe" />
                <label className="form-check-label small text-muted" htmlFor="rememberMe">Remember me</label>
              </div>
              
              <button type="submit" className="btn btn-danger btn-lg w-100 fw-bold mb-3 rounded-pill" style={{ fontSize: '0.9rem' }}>
                Sign In
              </button>
            </form>
            
            <div className="text-center position-relative my-4">
              <hr className="text-muted" />
              <span className="position-absolute top-50 start-50 translate-middle px-3 small text-muted" style={{ backgroundColor: 'var(--bg-card)' }}>
                OR
              </span>
            </div>
            
            <div className="d-flex flex-column gap-2">
              <button className="btn btn-outline-secondary w-100 rounded-pill d-flex align-items-center justify-content-center gap-2" style={{ fontSize: '0.9rem' }}>
                <span>🌐</span> Continue with Google
              </button>
              <button className="btn btn-outline-secondary w-100 rounded-pill d-flex align-items-center justify-content-center gap-2" style={{ fontSize: '0.9rem' }}>
                <span>🍎</span> Continue with Apple
              </button>
            </div>
            
            <div className="text-center mt-4 pt-2">
              <p className="small text-muted mb-0">
                Don't have an account? <a href="#" className="text-danger fw-semibold text-decoration-none">Sign up</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
