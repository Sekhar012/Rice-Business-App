// OrdersTable.jsx
import React from "react";
import { FaEye, FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";

const ORDERS = [
  { id: 1001, product: "Basmati Rice 5kg", customer: "A. Kumar", date: "2025-08-01", qty: 12, amount: "$1,200", status: "Delivered" },
  { id: 1002, product: "Sona Masoori 1kg", customer: "R. Sharma", date: "2025-08-02", qty: 5, amount: "$220", status: "Pending" },
  { id: 1003, product: "Organic Rice 3kg", customer: "L. Iyer", date: "2025-08-03", qty: 8, amount: "$520", status: "Cancelled" },
  { id: 1004, product: "Brown Rice 2kg", customer: "M. Patel", date: "2025-08-04", qty: 3, amount: "$90", status: "Processing" },
];

const statusStyle = (s) => {
  if (s === "Delivered") return { color: "#2e7d32", bg: "#e6f4ea", icon: <FaCheckCircle /> };
  if (s === "Pending") return { color: "#ff8f00", bg: "#fff7e6", icon: <FaClock /> };
  if (s === "Cancelled") return { color: "#c62828", bg: "#ffecec", icon: <FaTimesCircle /> };
  return { color: "#1976d2", bg: "#e8f4ff", icon: <FaClock /> };
};

export default function OrdersTable() {
  return (
    <div style={wrap}>
      <div style={headerRow}>
        <h3 style={{ margin: 0 }}>Recent Orders</h3>
        <div style={muted}>Showing latest 10</div>
      </div>

      <table style={table}>
        <thead>
          <tr>
            <th style={th}>#</th>
            <th style={th}>Product</th>
            <th style={th}>Customer</th>
            <th style={th}>Date</th>
            <th style={th}>Qty</th>
            <th style={th}>Amount</th>
            <th style={th}>Status</th>
            <th style={th}></th>
          </tr>
        </thead>

        <tbody>
          {ORDERS.map(o => {
            const st = statusStyle(o.status);
            return (
              <tr key={o.id} style={row}>
                <td style={td}>{o.id}</td>
                <td style={td}>{o.product}</td>
                <td style={td}>{o.customer}</td>
                <td style={td}>{o.date}</td>
                <td style={td}>{o.qty}</td>
                <td style={td}>{o.amount}</td>
                <td style={td}>
                  <span style={{ display: "inline-flex", gap: 8, alignItems: "center", padding: "6px 10px", borderRadius: 999, background: st.bg, color: st.color, fontWeight: 700, fontSize: 13 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{st.icon}</span>
                    {o.status}
                  </span>
                </td>
                <td style={td}>
                  <button title="View" style={iconBtn}><FaEye /></button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div style={footer}>
        <div style={muted}>Total Orders: {ORDERS.length}</div>
        <div>
          <button style={smallBtn}>Prev</button>
          <button style={{ ...smallBtn, marginLeft: 8, background: "#1976d2", color: "#fff" }}>Next</button>
        </div>
      </div>
    </div>
  );
}

/* Inline styles (move to CSS if preferred) */
const wrap = { maxWidth: 980, margin: "20px auto", padding: 16, fontFamily: "Inter, Arial, sans-serif" };
const headerRow = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 };
const muted = { color: "#78909c", fontSize: 13 };
const table = { width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 8, boxShadow: "0 8px 24px rgba(10,20,40,0.06)" };
const th = { textAlign: "left", padding: "12px 14px", color: "#607d8b", fontSize: 13, borderBottom: "1px solid #f1f5f7" };
const td = { padding: "12px 14px", borderBottom: "1px solid #f8fafb", verticalAlign: "middle" };
const row = {};
const iconBtn = { border: "none", background: "transparent", padding: 8, borderRadius: 8, cursor: "pointer", color: "#1976d2" };
const footer = { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 };
const smallBtn = { padding: "8px 12px", borderRadius: 8, border: "1px solid #e3e9ef", background: "#fff", cursor: "pointer" };
