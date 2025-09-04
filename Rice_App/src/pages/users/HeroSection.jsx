import React from 'react';
import { NavLink } from 'react-router-dom';
// import './HeroSection.css'; // Optional for extra styles

const HeroSection = () => {
  return (
<div className="container-fluid hero-bg d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
  <div className="text-center text-white">
    <h1 className="display-4 fw-bold">
      <span className="text-light">Welcome to</span> <span className="text-warning">Rice World</span>
    </h1>
    <p className="lead mt-3 ">
      Bringing premium, farm-fresh rice <br />
      directly to your kitchen with love and care. 🌾
    </p>
    <NavLink to="/shop" className="btn btn-warning btn-lg mt-3">Explore Products <i className="bi bi-arrow-right-circle"></i></NavLink>
  </div>
</div>

  );
};

export default HeroSection;