 
import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import "bootstrap-icons/font/bootstrap-icons.css";

const ProductList = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 992);

  useEffect(() => {
    const handleResize = () => setIsLargeScreen(window.innerWidth >= 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const products = [
    {
      id: 1,
      title: "Today's Sales",
      price: "$1,200",
      Percent: "90%",
      icon: "bi-currency-dollar",
      gradient: "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)"
    },
    {
      id: 2,
      title: "Today's Users",
      price: "920",
      Percent: "60%",
      icon: "bi-people-fill",
      gradient: "linear-gradient(135deg, #ff6a00 0%, #ee0979 100%)"
    },
    {
      id: 3,
      title: "New Vendors",
      price: "500",
      Percent: "25%",
      icon: "bi-shop",
      gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)"
    },
    {
      id: 4,
      title: "New Orders",
      price: "845",
      Percent: "43%",
      icon: "bi-bag-check-fill",
      gradient: "linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)"
    }
  ];

  return (
    <div
      className="container-fluid py-4"
      style={{
        paddingLeft: isLargeScreen ? "270px" : "15px",
        paddingRight: "15px",
        overflowX: "hidden"
      }}
    >
      {/* Heading */}
      <div className="d-flex align-items-center mb-4 flex-wrap">
        <span style={{ fontSize: "2rem", marginRight: "10px" }}>📊</span>
        <h2
          className="fw-bold mb-0"
          style={{
            background: "linear-gradient(90deg, #ff512f, #dd2476)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "2rem",
            letterSpacing: "1px",
            textTransform: "uppercase"
          }}
        >
          RiceWorld Overview
        </h2>
      </div>

      {/* Cards */}
      <div className="row justify-content-center g-4">
        {products.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <ProductCard {...product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
