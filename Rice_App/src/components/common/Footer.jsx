import React from "react";
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt, FaEnvelope, FaHome, FaClock } from "react-icons/fa";
import { TbMarquee } from "react-icons/tb";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3">
      <div className="container">
        <div className="row">
          
          {/* About Us */}
          <div className="col-12 col-md-3 mb-4">
            <h4 className="text-warning fw-bold mb-3">About Us</h4>
            <p>
              Rice World is dedicated to bringing the highest quality rice products to your home.
              Experience freshness and quality in every grain.
            </p>
            <p className="text-warning fw-bold cursor-pointer">Read More →</p>
            <div className="d-flex gap-2">
              <span className="bg-warning text-dark d-flex align-items-center justify-content-center rounded-circle p-2">
                <FaFacebookF />
              </span>
              <span className="bg-warning text-dark d-flex align-items-center justify-content-center rounded-circle p-2">
                <FaInstagram />
              </span>
              <span className="bg-warning text-dark d-flex align-items-center justify-content-center rounded-circle p-2">
                <FaTwitter />
              </span>
            </div>
          </div>

          {/* Useful Links */}
          <div className="col-12 col-md-3 mb-4">
            <h4 className="text-warning fw-bold mb-3">Useful Links</h4>
            <NavLink className="d-block text-light mb-2 text-decoration-none" to="/">Home</NavLink>
            <NavLink className="d-block text-light mb-2 text-decoration-none" to="/shop">Shop</NavLink>
            <NavLink className="d-block text-light mb-2 text-decoration-none" to="/contact">Contact</NavLink>
            <NavLink className="d-block text-light mb-2 text-decoration-none" to="/blog">Blog</NavLink>
          </div>

          {/* Help */}
          <div className="col-12 col-md-3 mb-4">
            <h4 className="text-warning fw-bold mb-3">Help</h4>
            <NavLink className="d-block text-light mb-2 text-decoration-none" to="/terms">Terms & Conditions</NavLink>
            <NavLink className="d-block text-light mb-2 text-decoration-none" to="/privacy">Privacy Policy</NavLink>
            <NavLink className="d-block text-light mb-2 text-decoration-none" to="/help">Help</NavLink>
          </div>

          {/* Contact Us */}
          <div className="col-12 col-md-3 mb-4">
            <h4 className="text-warning fw-bold mb-3">Contact Us</h4>
            <div className="d-flex gap-2 mb-2">
              <FaHome className="text-warning" /> 
              <span>500072 Kukatpally, Hyderabad</span>
            </div>
            <div className="d-flex gap-2 mb-2">
              <FaPhoneAlt className="text-warning" /> 
              <span>+91 7788990099</span>
            </div>
            <div className="d-flex gap-2 mb-2">
              <FaClock className="text-warning" /> 
              <span>9:30 AM - 7:30 PM</span>
            </div>
            <div className="d-flex gap-2 mb-2">
              <FaEnvelope className="text-warning" /> 
              <span>raju@riceworld.com</span>
            </div>
          </div>
        </div>

        <hr className="border-secondary" />
        <div className="text-center">
          <marquee>&copy; 2025 Owned by <span className="text-success fw-bold">@Rajasekhar_Gondu</span></marquee>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
