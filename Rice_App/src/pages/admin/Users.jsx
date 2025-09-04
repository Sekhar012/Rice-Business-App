// import React from "react";
// import { FaUserCircle, FaEnvelope, FaPhone, FaCheck, FaTimes } from "react-icons/fa";

// const Users = () => {
//   const users = [
//     {
//       id: 1,
//       name: "Rajasekhar Gondu",
//       role: "Admin",
//       email: "rajasekhar@riceworld.com",
//       phone: "9876543210",
//       active: true,
//       avatar: "https://source.unsplash.com/120x120/?man,profile",
//     },
//     {
//       id: 2,
//       name: "Anusha Reddy",
//       role: "Manager",
//       email: "anusha@riceworld.com",
//       phone: "8765432109",
//       active: false,
//       avatar: "https://source.unsplash.com/120x120/?woman,profile",
//     },
//     {
//       id: 3,
//       name: "Ravi Kumar",
//       role: "Customer",
//       email: "ravi@riceworld.com",
//       phone: "9988776655",
//       active: true,
//       avatar: "https://source.unsplash.com/120x120/?man,business",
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
//       gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
//       gap: "20px",
//     },
//     card: {
//       border: "1px solid #ddd",
//       borderRadius: "12px",
//       padding: "16px",
//       backgroundColor: "#fdfdfd",
//       boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
//     },
//     avatar: {
//       width: "100%",
//       height: "140px",
//       borderRadius: "10px",
//       objectFit: "cover",
//       marginBottom: "12px",
//     },
//     name: {
//       fontSize: "18px",
//       fontWeight: "600",
//       color: "#2c3e50",
//       marginBottom: "4px",
//     },
//     role: {
//       fontSize: "14px",
//       color: "#7f8c8d",
//       marginBottom: "8px",
//     },
//     info: {
//       fontSize: "14px",
//       color: "#34495e",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//       marginBottom: "6px",
//     },
//     status: {
//       display: "flex",
//       alignItems: "center",
//       gap: "6px",
//       fontWeight: "bold",
//       fontSize: "14px",
//     },
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.title}>Rice App - Users</div>
//       <div style={styles.grid}>
//         {users.map((user) => (
//           <div key={user.id} style={styles.card}>
//             <img src={user.avatar} alt={user.name} style={styles.avatar} />
//             <div style={styles.name}>{user.name}</div>
//             <div style={styles.role}>{user.role}</div>
//             <div style={styles.info}>
//               <FaEnvelope /> {user.email}
//             </div>
//             <div style={styles.info}>
//               <FaPhone /> {user.phone}
//             </div>
//             <div style={styles.status}>
//               {user.active ? (
//                 <>
//                   <FaCheck color="#2ecc71" />
//                   <span style={{ color: "#2ecc71" }}>Active</span>
//                 </>
//               ) : (
//                 <>
//                   <FaTimes color="#e74c3c" />
//                   <span style={{ color: "#e74c3c" }}>Inactive</span>
//                 </>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Users;
