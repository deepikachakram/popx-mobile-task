import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/hero.png'; 

function Home() {
  return (
    <div style={{ 
      padding: '40px 24px', 
      textAlign: 'left', 
      backgroundColor: '#FFFFFF', 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'flex-end', // Pushes all the elements to the bottom just like the design
      boxSizing: 'border-box'
    }}>
      
      {/* If your design has the image at the top, we can place it here. 
          If not, you can delete this img block! */}
      <img 
        src={heroImage} 
        alt="Hero Illustration" 
        style={{ width: '100%', height: 'auto', marginBottom: 'auto' }} // auto margin pushes text down
      />
      
      {/* 1. Main Heading */}
      <h1 style={{ 
        fontSize: '28px', 
        fontWeight: 'bold', 
        color: '#1D2226', 
        margin: '0 0 12px 0',
        fontFamily: 'sans-serif'
      }}>
        Welcome to PopX
      </h1>
      
      {/* 2. Small Description Paragraph */}
      <p style={{ 
        color: '#1D2226', 
        opacity: 0.6, 
        fontSize: '18px', 
        lineHeight: '1.5',
        margin: '0 0 32px 0',
        fontFamily: 'sans-serif'
      }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      
      {/* 3. Bright Purple Create Account Button */}
      <Link to="/signup" style={{
        display: 'block',
        backgroundColor: '#6C25FF', // Exact purple color from your screen
        color: '#FFFFFF',
        padding: '16px',
        borderRadius: '8px',
        textDecoration: 'none',
        fontWeight: '500',
        fontSize: '16px',
        textAlign: 'center',
        marginBottom: '12px',
        fontFamily: 'sans-serif'
      }}>
        Create Account
      </Link>
      
      {/* 4. Light Purple Login Button */}
      <Link to="/details" style={{
        display: 'block',
        backgroundColor: '#6C25FF4D', // Light purple tint translucent match
        color: '#1D2226',
        padding: '16px',
        borderRadius: '8px',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '16px',
        textAlign: 'center',
        fontFamily: 'sans-serif'
      }}>
        Already Registered? Login
      </Link>
      
    </div>
  );
}

export default Home;