import React from 'react';
import { Link } from 'react-router-dom';

function Signup() {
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
      
      {/* Title */}
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1D2226', margin: '0 0 32px 0' }}>
        Create your <br /> PopX account
      </h1>

      {/* Full Name Field */}
      <div style={{ marginBottom: '24px', position: 'relative' }}>
        <label style={{ position: 'absolute', top: '-10px', left: '12px', backgroundColor: '#FFFFFF', padding: '0 6px', fontSize: '13px', color: '#6C25FF', fontWeight: '500' }}>
          Full Name<span style={{ color: '#DD4A3D' }}>*</span>
        </label>
        <input type="text" defaultValue="Marry Doe" style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #CBC3E3', boxSizing: 'border-box', fontSize: '16px', outline: 'none', backgroundColor: '#F9F9F9' }} />
      </div>

      {/* Phone Number Field */}
      <div style={{ marginBottom: '24px', position: 'relative' }}>
        <label style={{ position: 'absolute', top: '-10px', left: '12px', backgroundColor: '#FFFFFF', padding: '0 6px', fontSize: '13px', color: '#6C25FF', fontWeight: '500' }}>
          Phone number<span style={{ color: '#DD4A3D' }}>*</span>
        </label>
        <input type="text" defaultValue="Marry Doe" style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #CBC3E3', boxSizing: 'border-box', fontSize: '16px', outline: 'none', backgroundColor: '#F9F9F9' }} />
      </div>

      {/* Email Address Field */}
      <div style={{ marginBottom: '24px', position: 'relative' }}>
        <label style={{ position: 'absolute', top: '-10px', left: '12px', backgroundColor: '#FFFFFF', padding: '0 6px', fontSize: '13px', color: '#6C25FF', fontWeight: '500' }}>
          Email address<span style={{ color: '#DD4A3D' }}>*</span>
        </label>
        <input type="email" defaultValue="Marry Doe" style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #CBC3E3', boxSizing: 'border-box', fontSize: '16px', outline: 'none', backgroundColor: '#F9F9F9' }} />
      </div>

      {/* Password Field */}
      <div style={{ marginBottom: '24px', position: 'relative' }}>
        <label style={{ position: 'absolute', top: '-10px', left: '12px', backgroundColor: '#FFFFFF', padding: '0 6px', fontSize: '13px', color: '#6C25FF', fontWeight: '500' }}>
          Password<span style={{ color: '#DD4A3D' }}>*</span>
        </label>
        <input type="password" defaultValue="Marry Doe" style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #CBC3E3', boxSizing: 'border-box', fontSize: '16px', outline: 'none', backgroundColor: '#F9F9F9' }} />
      </div>

      {/* Company Name Field */}
      <div style={{ marginBottom: '28px', position: 'relative' }}>
        <label style={{ position: 'absolute', top: '-10px', left: '12px', backgroundColor: '#FFFFFF', padding: '0 6px', fontSize: '13px', color: '#6C25FF', fontWeight: '500' }}>
          Company name
        </label>
        <input type="text" defaultValue="Marry Doe" style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '1px solid #CBC3E3', boxSizing: 'border-box', fontSize: '16px', outline: 'none', backgroundColor: '#F9F9F9' }} />
      </div>

      {/* Radio Selection Question */}
      <div style={{ marginBottom: 'auto' }}>
        <label style={{ display: 'block', fontSize: '14px', color: '#1D2226', marginBottom: '12px', fontWeight: '500' }}>
          Are you an Agency?<span style={{ color: '#DD4A3D' }}>*</span>
        </label>
        <div style={{ display: 'flex', gap: '20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
            <input type="radio" name="agency" defaultChecked style={{ accentColor: '#6C25FF', width: '18px', height: '18px' }} /> Yes
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
            <input type="radio" name="agency" style={{ accentColor: '#6C25FF', width: '18px', height: '18px' }} /> No
          </label>
        </div>
      </div>

      {/* Create Account Button */}
      <Link to="/profile" style={{
        display: 'block',
        textDecoration: 'none',
        textAlign: 'center',
        width: '100%',
        backgroundColor: '#6C25FF',
        color: '#FFFFFF',
        padding: '16px',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '500',
        boxSizing: 'border-box'
        }}>
        Create Account
       </Link>
      {/* Link back home */}
      <div style={{ textAlign: 'center' }}>
        <Link to="/" style={{ color: '#6C25FF', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
          ← Back to Welcome Page
        </Link>
      </div>

    </div>
  );
}

export default Signup;