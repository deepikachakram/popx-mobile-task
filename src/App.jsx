import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Details from './pages/Details'; 
import Signup from './pages/Signup';   
import Profile from './pages/Profile'; 

function App() {
  return (
    <Router>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#eef2f3',
        fontFamily: 'system-ui, sans-serif',
        margin: 0,
        padding: '20px'
      }}>
        
        {/* Mock Smartphone Box Frame */}
        <div style={{
          width: '375px',
          height: '812px',
          backgroundColor: '#ffffff',
          borderRadius: '40px',
          boxShadow: '0px 20px 50px rgba(0, 0, 0, 0.15)',
          border: '12px solid #1a1a1a',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/details" element={<Details />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>
          
        </div>
      </div>
    </Router>
  );
}

export default App;