import React from 'react';
import { Link } from 'react-router-dom';

function Profile() {
  return (
    <div style={{ 
      backgroundColor: '#FFFFFF', 
      height: '100%', 
      boxSizing: 'border-box',
      fontFamily: 'sans-serif',
      textAlign: 'left',
      display: 'flex',
      flexDirection: 'column'
    }}>
      
      {/* 1. Account Settings Top Navbar Bar */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '1px solid #EAEAEA',
        fontSize: '18px',
        fontWeight: '500',
        color: '#1D2226'
      }}>
        Account Settings
      </div>

      {/* 2. Profile Info Section Row (Image + Name details side by side) */}
      <div style={{ 
        padding: '24px', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '20px' 
      }}>
        {/* Placeholder Round Profile Avatar Circle */}
        <div style={{
          width: '76px',
          height: '76px',
          borderRadius: '50%',
          backgroundColor: '#F3F3F3',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          border: '1px solid #E0E0E0',
          overflow: 'hidden'
        }}>
          👩
        </div>

        {/* Text Stack right next to Avatar */}
        <div>
          <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold', color: '#1D2226' }}>
            Marry Doe
          </h3>
          <p style={{ margin: 0, fontSize: '14px', color: '#1D2226', opacity: 0.6 }}>
            Marry@Gmail.Com
          </p>
        </div>
      </div>

      {/* 3. Main Description Paragraph Blocks */}
      <div style={{ padding: '0 24px 24px 24px' }}>
        <p style={{ 
          margin: 0, 
          fontSize: '15px', 
          color: '#1D2226', 
          opacity: 0.5, 
          lineHeight: '1.6' 
        }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      {/* 4. Logout / Back Navigation at the Bottom */}
      <div style={{ marginTop: 'auto', padding: '24px', textAlign: 'center' }}>
        <Link to="/" style={{ color: '#6C25FF', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
          Logout / Back to Start
        </Link>
      </div>

    </div>
  );
}

export default Profile;