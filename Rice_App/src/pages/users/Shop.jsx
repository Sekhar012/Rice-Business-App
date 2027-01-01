// import React, { useState } from 'react'

// // const Shop = () => {
  
// //   return (
// //     <div>
// //       <h2> WELCOME TO SHOP PAGE </h2>
// //     </div>
// //   )
// // }

// const Shop =()=>{

//   const handleproduct=(e)=>
//   {
//     console.log(e.target)
//   }

//   const [products, setproduct]=useState(name:"",price:0,quantity:0)
//   console.log(products)

  
//   return (
//     <div>
//       <h2> {products.name} </h2>
//       <h2> {products.price} </h2>
//       <h2> {products.quantity} </h2>
//       <button onClick={()=>setproducts} > submit </button>
//     </div>
//   )

// }

// export default Shop

import { useState } from "react";

const Shop = () => {
  const [product, setProduct] = useState({
    name: "",
    price: 0,
    quantity: 0,
  });

  const handleProduct = (e) => {
   console.log(e.target.name)
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Product Name: {product.name}</h2>
      <h2>Price: ₹{product.price}</h2>
      <h2>Quantity: {product.quantity}</h2>

      <button onClick={setProduct}>Submit</button>
    </div>
  );
};

export default Shop;
