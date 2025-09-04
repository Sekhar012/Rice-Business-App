
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Home.css';
import { Footer } from 'antd/es/layout/layout';

const products = [
  { id: 1, name: 'Sona Masoori', image: './src/assets/h3.jpg', desc: 'Lightweight, aromatic rice for daily meals.' },
  { id: 2, name: 'Basmati Rice', image: './src/assets/h4.jpg', desc: 'Perfect long-grain rice for biryani & pulao.' },
  { id: 3, name: 'Brown Rice', image: './src/assets/h5.jpg', desc: 'High in fiber, ideal for a healthy lifestyle.' },
  { id: 4, name: 'Red Rice', image: './src/assets/h6.jpg', desc: 'Rich in antioxidants and natural minerals.' },
  { id: 5, name: 'Black Rice', image: './src/assets/h7.jpg', desc: 'Exotic rice, nutrient-packed and flavorful.' },
  { id: 6, name: 'Matta Rice', image: './src/assets/h8.jpg', desc: 'Kerala’s favorite nutty and flavorful rice.' },
  { id: 7, name: 'Jeera Samba', image: './src/assets/h9.webp', desc: 'Short-grain aromatic rice for traditional dishes.' },
  { id: 8, name: 'Idly Rice', image: './src/assets/h10.webp', desc: 'Specially processed for soft and fluffy idlis.' },
  { id: 9, name: 'Ponni Rice', image: './src/assets/h11.webp', desc: 'South Indian staple rice variety for daily meals.' },
  { id: 10, name: 'Wild Rice', image: './src/assets/h12.jpg', desc: 'Unique grain, rich in protein and fiber.' },
  { id: 11, name: 'Sticky Rice', image: './src/assets/h13.webp', desc: 'Perfect for Asian desserts and sushi rolls.' },
  { id: 12, name: 'Organic Rice', image: './src/assets/h14.webp', desc: '100% chemical-free and naturally cultivated.' }
];

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>Welcome to <span>RiceWorld</span></h1>
          <p>
            Experience the finest quality rice directly from trusted farmers. 
            Our commitment to freshness and sustainability ensures your family enjoys healthy and tasty meals every day.
          </p>
          <NavLink to="/shop" className="btn-primary">Shop Now</NavLink>
        </div>
        <div className="hero-image">
          <img src="./src/assets/h1.avif" alt="Rice" />
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-image">
          <img src="./src/assets/h2.jpg" alt="Rice Grain" />
        </div>
        <div className="about-text">
          <h2>Why Choose Us?</h2>
          <p>
            We have been delivering top-quality rice since 2016. Our mission is to bring 
            naturally grown rice varieties to your kitchen while supporting local farmers 
            and practicing sustainable agriculture.
          </p>
        </div>
      </section>

      {/* Product Section */}
      <section className="products-section">
        <h2>Our Rice Collections</h2>
        <div className="product-cards">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p>{product.desc}</p>
                <NavLink to="/shop" className="btn-secondary">Buy Now</NavLink>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};



export default Home;
