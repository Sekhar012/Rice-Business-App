// import React from "react";
// import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

// const Products = () => {
//   const products = [
//     {
//       id: "P-101",
//       name: "Basmati Rice",
//       type: "Premium Long Grain",
//       price: 180,
//       stock: true,
//       image: "https://source.unsplash.com/120x120/?basmati-rice",
//     },
//     {
//       id: "P-102",
//       name: "Sona Masoori",
//       type: "Medium Grain",
//       price: 150,
//       stock: false,
//       image: "https://source.unsplash.com/120x120/?sona-masoori",
//     },
//     {
//       id: "P-103",
//       name: "Idly Rice",
//       type: "Short Grain",
//       price: 120,
//       stock: true,
//       image: "https://source.unsplash.com/120x120/?idly-rice",
//     },
//   ];

//   const styles = {
//     container: {
//       maxWidth: "1000px",
//       margin: "30px auto",
//       padding: "20px",
//       fontFamily: "Segoe UI, sans-serif",
//     },
//     title: {
//       fontSize: "26px",
//       fontWeight: "bold",
//       color: "#2c3e50",
//       textAlign: "center",
//       marginBottom: "25px",
//     },
//     grid: {
//       display: "grid",
//       gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
//       gap: "20px",
//     },
//     card: {
//       border: "1px solid #ddd",
//       borderRadius: "12px",
//       padding: "16px",
//       backgroundColor: "#ffffff",
//       boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
//       transition: "transform 0.2s",
//     },
//     image: {
//       width: "100%",
//       height: "140px",
//       objectFit: "cover",
//       borderRadius: "10px",
//       marginBottom: "12px",
//     },
//     name: {
//       fontSize: "18px",
//       fontWeight: "600",
//       color: "#34495e",
//     },
//     type: {
//       fontSize: "14px",
//       color: "#7f8c8d",
//       marginBottom: "8px",
//     },
//     price: {
//       fontSize: "16px",
//       fontWeight: "bold",
//       color: "#27ae60",
//       marginBottom: "6px",
//     },
//     stock: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       fontSize: "14px",
//     },
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.title}>Rice Products - RiceWorld</div>
//       <div style={styles.grid}>
//         {products.map((product) => (
//           <div key={product.id} style={styles.card}>
//             <img src={product.image} alt={product.name} style={styles.image} />
//             <div style={styles.name}>{product.name}</div>
//             <div style={styles.type}>{product.type}</div>
//             <div style={styles.price}>₹{product.price}/kg</div>
//             <div style={styles.stock}>
//               {product.stock ? (
//                 <>
//                   <FaCheckCircle color="#2ecc71" />
//                   <span style={{ color: "#2ecc71" }}>In Stock</span>
//                 </>
//               ) : (
//                 <>
//                   <FaTimesCircle color="#e74c3c" />
//                   <span style={{ color: "#e74c3c" }}>Out of Stock</span>
//                 </>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Products;
