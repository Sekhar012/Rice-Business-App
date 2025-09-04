import React, { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";

const dataRevenue = [
  { name: "Tue", value: 1000 },
  { name: "Wed", value: 800 },
  { name: "Thu", value: 950 },
  { name: "Fri", value: 900 },
  { name: "Sat", value: 1100 },
  { name: "Sun", value: 1050 },
  { name: "Mon", value: 1080 },
];

const dataOrders = [
  { name: "Tue", value: 40 },
  { name: "Wed", value: 38 },
  { name: "Thu", value: 42 },
  { name: "Fri", value: 50 },
  { name: "Sat", value: 48 },
  { name: "Sun", value: 47 },
  { name: "Mon", value: 45 },
];

const dataCustomers = [
  { name: "Tue", value: 20 },
  { name: "Wed", value: 28 },
  { name: "Thu", value: 23 },
  { name: "Fri", value: 26 },
  { name: "Sat", value: 22 },
  { name: "Sun", value: 25 },
  { name: "Mon", value: 27 },
];

const Charts = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 992);

  // ✅ Update on window resize
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
  <div 
  className="container-fluid mt-3"
  style={{
    paddingLeft: window.innerWidth > 992 ? "270px" : "15px", // ✅ Responsive padding
    paddingRight: "15px"
  }}
>

      {/* Heading */}
      <h2
        className="fw-bold mb-4 d-flex align-items-center flex-wrap"
        style={{
          fontSize: "1.8rem",
          letterSpacing: "1px",
          textTransform: "uppercase",
          textShadow: "1px 1px 2px rgba(0,0,0,0.15)",
          gap: "8px"
        }}
      >
        <span>📊</span>
        <span
          style={{
            background: "linear-gradient(90deg, #ea1212ff, #ea1212ff, #e2132fb0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}
        >
          Business Performance Analytics
        </span>
      </h2>

      {/* Charts Grid */}
      <div className="row g-4 mt-2">
        {/* Daily Revenue */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card border-0 shadow-lg p-3 h-100"
            style={{
              borderRadius: "16px",
              background: "linear-gradient(135deg, #f9f9f9, #e9ecef)"
            }}
          >
            <h6 className="fw-bold text-primary mb-3">Daily Revenue</h6>
            <ResponsiveContainer width="100%" height={isDesktop ? 200 : 250}>
              <LineChart data={dataRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                <XAxis dataKey="name" stroke="#555" />
                <YAxis stroke="#555" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#1e3c72" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Orders */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card border-0 shadow-lg p-3 h-100"
            style={{
              borderRadius: "16px",
              background: "linear-gradient(135deg, #f9f9f9, #e9ecef)"
            }}
          >
            <h6 className="fw-bold text-success mb-3">Daily Orders</h6>
            <ResponsiveContainer width="100%" height={isDesktop ? 200 : 250}>
              <BarChart data={dataOrders}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                <XAxis dataKey="name" stroke="#555" />
                <YAxis stroke="#555" />
                <Tooltip />
                <Bar dataKey="value" fill="#2a9d8f" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* New Customers */}
        <div className="col-12 col-md-6 col-lg-4">
          <div
            className="card border-0 shadow-lg p-3 h-100"
            style={{
              borderRadius: "16px",
              background: "linear-gradient(135deg, #f9f9f9, #e9ecef)"
            }}
          >
            <h6 className="fw-bold text-warning mb-3">New Customers</h6>
            <ResponsiveContainer width="100%" height={isDesktop ? 200 : 250}>
              <BarChart data={dataCustomers}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                <XAxis dataKey="name" stroke="#555" />
                <YAxis stroke="#555" />
                <Tooltip />
                <Bar dataKey="value" fill="#f4a261" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Charts;