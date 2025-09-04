
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const ProductCard = ({ title, price, description, Percent, icon, gradient }) => {
  return (
    <div
      className="card border-0 h-100 text-white shadow-lg"
      style={{
        borderRadius: "18px",
        background: gradient,
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.2)";
      }}
    >
      <div className="card-body p-3">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h6 className="mb-0 fw-bold" style={{ fontSize: "1rem", letterSpacing: "0.5px" }}>
            {title}
          </h6>
          <div
            className="d-flex align-items-center justify-content-center rounded-circle shadow"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.25)",
              width: "44px",
              height: "44px"
            }}
          >
            <i className={`bi ${icon} fs-5`}></i>
          </div>
        </div>
        <h3 className="fw-bold">{price}</h3>
        {Percent && <p className="mb-0 text-warning fw-semibold">{Percent} this month</p>}
        {description && (
          <p className="small mt-2 text-light" style={{ opacity: 0.85 }}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
