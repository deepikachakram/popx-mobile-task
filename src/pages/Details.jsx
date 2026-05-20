import React from 'react';
import { Link } from 'react-router-dom';

function Details() {
  return (
    <div style={{ 
      padding: '40px 24px', 
      backgroundColor: '#FFFFFF', 
      height: '100%', 
      boxSizing: 'border-box',
      fontFamily: 'sans-serif',
      textAlign: 'left',
      display: 'flex',
      flexDirection: 'column'
    }}>
      
      {/* 1. Main Login Header */}
      <h1 style={{ 
        fontSize: '28px', 
        fontWeight: 'bold', 
        color: '#1D2226', 
        margin: '0 0 12px 0',
        lineHeight: '1.3'
      }}>
        Signin to your <br /> PopX account
      </h1>
      
      {/* Description Sentence */}
      <p style={{ 
        color: '#1D2226', 
        opacity: 0.5, 
        fontSize: '18px', 
        margin: '0 0 36px 0',
        lineHeight: '1.4'
      }}>
        Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
      </p>

      {/* 2. Floating-Label Input Boxes */}
      {/* Email Input Field */}
      <div style={{ marginBottom: '24px', position: 'relative' }}>
        <label style={{ 
          position: 'absolute', 
          top: '-10px', 
          left: '12px', 
          backgroundColor: '#FFFFFF',
          padding: '0 6px', 
          fontSize: '13px', 
          color: '#6C25FF', // Purple text for the active look
          fontWeight: '500'
        }}>
          Email Address
        </label>
        <input 
          type="email" 
          placeholder="Enter email address" 
          style={{ 
            width: '100%', 
            padding: '16px', 
            borderRadius: '8px', 
            border: '1px solid #CBC3E3', // Soft lavender border color
            boxSizing: 'border-box', 
            fontSize: '16px', 
            outline: 'none' 
          }} 
        />
      </div>

      {/* Password Input Field */}
      <div style={{ marginBottom: '32px', position: 'relative' }}>
        <label style={{ 
          position: 'absolute', 
          top: '-10px', 
          left: '12px', 
          backgroundColor: '#FFFFFF',
          padding: '0 6px', 
          fontSize: '13px', 
          color: '#6C25FF', 
          fontWeight: '500'
        }}>
          Password
        </label>
        <input 
          type="password" 
          placeholder="Enter password" 
          style={{ 
            width: '100%', 
            padding: '16px', 
            borderRadius: '8px', 
            border: '1px solid #CBC3E3', 
            boxSizing: 'border-box', 
            fontSize: '16px', 
            outline: 'none' 
          }} 
        />
      </div>

      {/* 3. Solid Light Grey Login Button */}
      {/* 3. Solid Light Grey Login Button */}
      <Link to="/profile" style={{
        display: 'block',
        textDecoration: 'none',
        textAlign: 'center',
        width: '100%',
        backgroundColor: '#CBC3E3',
        color: '#FFFFFF',
        padding: '16px',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '500',
        boxSizing: 'border-box'
      }}>
        Login
      </Link>

      {/* 4. Navigation Link Back to Welcome Screen */}

      {/* 4. Navigation Link Back to Welcome Screen */}
      <div style={{ textAlign: 'center', marginTop: 'auto' }}>
        <Link to="/" style={{ color: '#6C25FF', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
          ← Back to Welcome Page
        </Link>
      </div>

    </div>
  );
}

export default Details;