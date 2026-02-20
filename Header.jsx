import React from 'react';
import { Link } from 'react-router-dom'; // อย่าลืม import Link

function Header() {
  return (
    <div style={headerStyle}>
      {/* ส่วนชื่อเว็บไซต์ */}
      <h1 style={{ margin: '0', padding: '10px' }}>My Website</h1>

      {/* ส่วนเมนู (เอามาจาก Menu.js เดิม) */}
      <div style={menuContainerStyle}>
         <Link style={linkStyle} to='/'>
            <button className="btn btn-outline-primary">Home</button>
         </Link>
         <Link style={linkStyle} to="/education">
            <button className="btn btn-outline-primary">Education</button>
         </Link>
         <Link style={linkStyle} to="/activity">
            <button className="btn btn-outline-primary">Activity</button>
         </Link>
         <Link style={linkStyle} to="/Form">
            <button className="btn btn-outline-primary">form</button>
         </Link>
      </div>
      <hr />
    </div>
  );
}

// Style สำหรับ Header (แถบสีดำ)
const headerStyle = {
  backgroundColor: 'black',
  color: 'white',
  textAlign: 'center',
  padding: '10px 0',
  marginBottom: '20px'
};

// Style สำหรับจัดระเบียบปุ่มเมนู
const menuContainerStyle = {
  marginTop: '10px',
  paddingBottom: '10px'
};

// Style สำหรับระยะห่างระหว่างปุ่ม
const linkStyle = {
  margin: '0 10px', // เว้นระยะซ้ายขวา
  textDecoration: 'none'
};

export default Header;