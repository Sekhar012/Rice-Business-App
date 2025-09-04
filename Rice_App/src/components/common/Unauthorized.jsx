import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons'; // Ant Design icon

const Unauthorized = () => {
  const navigate = useNavigate();

  const handleLoginRedirect = () => {
    navigate('/login'); // redirect to login page
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(to bottom right, #fef3c7, #fdba74)',
        padding: '24px',
      }}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          padding: '40px',
          textAlign: 'center',
          maxWidth: '400px',
          width: '100%',
        }}
      >
        <div style={{ marginBottom: '16px' }}>
          <ExclamationCircleOutlined style={{ fontSize: 48, color: '#ff4d4f' }} />
        </div>
        <h1 style={{ fontSize: '24px', marginBottom: '12px', color: '#1f2937' }}>
          Access Denied
        </h1>
        <p style={{ color: '#6b7280', marginBottom: '24px' }}>
          You are not authorized to view this page. Please login with the correct credentials.
        </p>
        <Button type="primary" danger size="large" onClick={handleLoginRedirect}>
          Go to Login
        </Button>
      </div>
    </div>
  );
};

export default Unauthorized;
