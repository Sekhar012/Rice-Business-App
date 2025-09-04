import React, { useState } from "react";
import {
  FaHome, FaBoxOpen, FaShoppingCart, FaUsers, FaFileInvoiceDollar, FaBars
} from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar({ onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("Home");

  const menu = [
    { id: "Home", icon: <FaHome />, badge: null },
    { id: "Products", icon: <FaBoxOpen />, badge: 8 },
    { id: "Orders", icon: <FaShoppingCart />, badge: 2 },
    { id: "Users", icon: <FaUsers />, badge: null },
    { id: "Billings", icon: <FaFileInvoiceDollar />, badge: null },
  ];

  const onClick = (id) => {
    setActive(id);
    if (onNavigate) onNavigate(id);
  };

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <button className="collapse-btn" onClick={() => setCollapsed(s => !s)} aria-label="Toggle menu">
        <FaBars />
      </button>

      <div className="brand" onClick={() => onClick("Home")}>
        <div className="logo-mark">RW</div>
        <div className="brand-text">RiceWorld</div>
      </div>

      <nav className="menu">
        {menu.map((m) => (
          <div
            key={m.id}
            className={`menu-item ${active === m.id ? "active" : ""}`}
            onClick={() => onClick(m.id)}
            title={collapsed ? m.id : ""}
          >
            <div className="icon">{m.icon}</div>
            <div className="label">{m.id}</div>
            {m.badge ? <div className="badge">{m.badge}</div> : null}
          </div>
        ))}
      </nav>

      <div className="bottom">
        <div className="help">Need help?</div>
      </div>
    </aside>
  );
}
