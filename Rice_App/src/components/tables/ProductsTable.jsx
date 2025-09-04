// ProductsTableTrending.jsx
import React from "react";
import { FaBoxOpen, FaEllipsisV } from "react-icons/fa";

/* sample data */
const PRODUCTS = [
  { id: 1, name: "Basmati Rice 5kg", sku: "BR-5000", volume: 54474, amount: "$892,328", sat: 90, stock: "In stock", trend: [54,60,58,62,69,72,70] },
  { id: 2, name: "Sona Masoori 1kg", sku: "SM-1000", volume: 26404, amount: "$244,546", sat: 78, stock: "Low", trend: [22,28,25,30,27,26,24] },
  { id: 3, name: "Organic Rice 3kg", sku: "OR-3000", volume: 25234, amount: "$97,255", sat: 88, stock: "In stock", trend: [40,42,44,46,48,50,52] },
  { id: 4, name: "Brown Rice 2kg", sku: "BRN-2000", volume: 9219, amount: "$49,934", sat: 62, stock: "Out", trend: [10,12,9,11,8,7,6] },
];

/* tiny sparkline SVG */
const Spark = ({ values = [], w = 90, h = 28, stroke = "#1976d2" }) => {
  const max = Math.max(...values), min = Math.min(...values);
  const range = max - min || 1;
  const step = w / (values.length - 1);
  const pts = values.map((v,i) => `${i*step},${h - ((v - min)/range)*h}`).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export default function ProductsTable(){
  return (
    <div style={wrap}>
      <div style={card}>
        <div style={head}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={logo}><FaBoxOpen/></div>
            <div>
              <div style={{fontSize:16,fontWeight:700}}>Top Products</div>
              <div style={{fontSize:12,color:"#7b8a94"}}>Trending this week — RiceWorld</div>
            </div>
          </div>
          <button style={more}><FaEllipsisV/></button>
        </div>

        <div style={{overflowX:"auto"}}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Product</th>
                <th style={th}>Trend</th>
                <th style={th}>Volume</th>
                <th style={th}>Amount</th>
                <th style={th}>Satisfaction</th>
                <th style={th}>Stock</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p,i) => (
                <tr key={p.id} style={{...row, animationDelay:`${i*100}ms`}} className="fade-row">
                  <td style={td}>
                    <div style={{display:"flex",gap:12,alignItems:"center"}}>
                      <div style={avatar}>{p.name.charAt(0)}</div>
                      <div>
                        <div style={{fontWeight:700}}>{p.name}</div>
                        <div style={{fontSize:12,color:"#90a4ae"}}>{p.sku}</div>
                      </div>
                    </div>
                  </td>

                  <td style={td}><Spark values={p.trend} /></td>
                  <td style={td}>{p.volume.toLocaleString()}</td>
                  <td style={td}>{p.amount}</td>

                  <td style={td}>
                    <div style={progWrap}>
                      <div style={{...progFill, width:`${p.sat}%`, background: p.sat>80 ? "linear-gradient(90deg,#66bb6a,#2e7d32)" : "linear-gradient(90deg,#ffb74d,#ff8a65)"}}/>
                    </div>
                    <span style={{marginLeft:8,color:"#607d8b"}}>{p.sat}%</span>
                  </td>

                  <td style={td}>
                    <span style={{...stockPill, background: p.stock==="In stock" ? "#eafaf1" : p.stock==="Low" ? "#fff8e6" : "#ffecec", color: p.stock==="In stock" ? "#2e7d32" : p.stock==="Low" ? "#ff8f00" : "#c62828"}}>
                      {p.stock}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* small CSS for animations (inline style tag) */}
      <style>{`
        .fade-row{ opacity:0; transform:translateY(8px); animation:fadeUp .36s ease forwards; }
        @keyframes fadeUp{ to{ opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  );
}

/* inline styles */
const wrap = { maxWidth:1100, margin:"18px auto", fontFamily:"Inter, Arial, sans-serif" };
const card = { background:"#fff", borderRadius:12, padding:14, boxShadow:"0 10px 30px rgba(10,20,40,0.06)" };
const head = { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 };
const logo = { width:44,height:44,borderRadius:10,display:"grid",placeItems:"center",background:"linear-gradient(135deg,#e8f4ff,#d7eaff)", color:"#0d47a1", fontWeight:800 };
const more = { border:0, background:"transparent", color:"#90a4ae", cursor:"pointer" };

const table = { width:"100%", borderCollapse:"collapse" };
const th = { textAlign:"left", padding:"12px 10px", fontSize:13, color:"#607d8b", background:"#fbfdff", borderBottom:"1px solid #f1f5f7" };
const td = { padding:"12px 10px", borderBottom:"1px solid #f8fafb", verticalAlign:"middle" };

const avatar = { width:44,height:44,borderRadius:8,display:"grid",placeItems:"center",background:"#eef7ff", color:"#0d47a1", fontWeight:800 };
const progWrap = { width:120, height:10, background:"#f1f5f7", borderRadius:20, overflow:"hidden", display:"inline-block", verticalAlign:"middle" };
const progFill = { height:"100%", transition:"width .6s ease" };
const stockPill = { padding:"6px 10px", borderRadius:999, fontWeight:700, fontSize:13, display:"inline-block" };
const row = { transition:"background .18s ease", cursor:"default" };
