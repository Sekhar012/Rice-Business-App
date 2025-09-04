
import React from 'react';
import { Button, Dropdown } from 'antd';
import { NavLink } from 'react-router-dom';
import { ShoppingCartOutlined, UserOutlined } from '@ant-design/icons';

const items = [
  { key: '1', label: <a href="#">Profile</a> },
  { key: '2', label: <a href="#">Orders</a> },
  { key: '3', label: <a href="#">Logout</a> },
];

function Navbar() {
  return (
    <nav
      style={{
        background: 'linear-gradient(90deg, #4b2c98, #6a4fc4, #00d4d8)',
        height: '100px',
        padding: '10px 20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '100%',
        }}
      >
        {/* Logo */}
        <div>
          <img
            src="/src/assets/img.jpeg"
            alt="Logo"
            style={{
              height: '100px',
              width: '90px',
              borderRadius: '10px',
              border: '2px solid #9a4eff',
            }}
          />
        </div>

        {/* Title */}
        <div>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              background: 'linear-gradient(180deg, #ff6ec4, #7873f5, #00d4d8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% auto',
            }}
          >
            Welcome to <span>RiceWorld</span>
          </h2>
        </div>

        {/* Links */}
        <div
          className="navbar-links"
          style={{ display: 'flex', gap: '20px', fontWeight: '600' }}
        >
          {['Home', 'Shop', 'About', 'Contact', 'Blog'].map((text) => (
            <NavLink
              key={text}
              to={`/${text.toLowerCase()}`}
              style={{
                textDecoration: 'none',
                color: '#e3e3ff',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.target.style.color = '#ff6ec4')}
              onMouseLeave={(e) => (e.target.style.color = '#e3e3ff')}
            >
              {text}
            </NavLink>
          ))}
        </div>

        {/* Dealers Button */}
        <Button
          type="primary"
          shape="round"
          style={{
            background: 'linear-gradient(45deg, #ff6ec4, #7873f5)',
            border: 'none',
            color: '#fff',
            fontWeight: 'bold',
          }}
        >
          DEALERS
        </Button>

        {/* Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <NavLink to="/cart">
            <ShoppingCartOutlined
              style={{ fontSize: '2.5rem', color: '#e3e3ff' }}
            />
          </NavLink>
          <NavLink to ="/Profile">
          <Dropdown menu={{ items }}>
            <UserOutlined
              style={{
                fontSize: '2.5rem',
                color: '#e3e3ff',
                cursor: 'pointer',
              }}
            />
          </Dropdown></NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
