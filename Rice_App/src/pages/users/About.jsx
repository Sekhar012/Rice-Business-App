
import React from 'react';
import './About.css';

const teamMembers = [
  {
    name: 'Olivia Martinez',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    description: 'Expert in global trade and quality assurance for premium rice varieties.'
  },
  {
    name: 'James Wilson',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    description: 'Specializes in sustainable farming practices and supply chain management.'
  },
  {
    name: 'Sophia Johnson',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    description: 'Leads product innovation and ensures fresh, nutritious rice for every family.'
  },
  {
    name: 'Benjamin Davis',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
    description: 'Responsible for partnerships with local farmers and market expansion.'
  }
];

const About = () => {
  return (
    <div className="about-wrapper">
      {/* Header */}
      <div className="about-header">
        <h1>From Farm to Table</h1>
        <h3>About RiceWorld</h3>
        <p className="header-subtext">
          We bring the freshest, premium-quality rice directly from trusted farmers to your kitchen.
        </p>
      </div>
        
      {/* Images and Text */}
      <div className="about-content">
        <div className="image-grid">
          <img src="src/assets/img1.webp" alt="farm" />
          <img src="src/assets/img2.avif" alt="harvest" />
          <img src="src/assets/img3.jpg" alt="rice bowl" />
          <img src="src/assets/img4.webp" alt="team" />
        </div>
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Since 2016, <strong>RiceWorld</strong> has connected local farmers with modern consumers, 
            offering naturally grown rice varieties that are both nutritious and affordable. 
            We take pride in delivering authentic taste and freshness from the fields to your plate.
          </p>
          <p>
            <strong>Our Promise</strong><br />
            We are committed to sustainable agriculture, fair trade, and uncompromised quality.
            Every grain of rice you cook carries our dedication to purity and excellence.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <section className="values-section">
        <h2>What Makes Us Different?</h2>
        <div className="values-grid">
          <div className="value-card">
            <img src="https://cdn-icons-png.flaticon.com/512/3471/3471404.png" alt="Quality" />
            <h4>Premium Quality</h4>
            <p>Each grain is handpicked and processed with international quality standards.</p>
          </div>
          <div className="value-card">
            <img src="https://cdn-icons-png.flaticon.com/512/888/888879.png" alt="Farmers" />
            <h4>Empowering Farmers</h4>
            <p>We work directly with farmers to ensure fair pricing and sustainable practices.</p>
          </div>
          <div className="value-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2917/2917995.png" alt="Sustainability" />
            <h4>Sustainable Farming</h4>
            <p>Our eco-friendly approach ensures safe and chemical-free farming methods.</p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <div className="team-section">
        <h4>Meet Our Experts</h4>
        <div className="team-carousel">
          {teamMembers.map((member, index) => (
            <div className="team-card" key={index}>
              <img src={member.image} alt={member.name} />
              <h5>{member.name}</h5>
              <p>{member.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat">
          <h2>5,000+</h2>
          <p>Farmers Connected</p>
        </div>
        <div className="stat">
          <h2>2M+</h2>
          <p>Kitchens Served</p>
        </div>
        <div className="stat">
          <h2>9+</h2>
          <p>Years in Business</p>
        </div>
        <div className="stat">
          <h2>4.9</h2>
          <p>Customer Rating</p>
        </div>
      </div>
    </div>
  );
};


export default About;
