// src/components/general/Logo.jsx

import React from 'react';
import "../styles/logo.css"

const Logo = ({ text = "Innovation Center" }) => {
  return (
    <div className="logo-container">
      {/* يمكن استخدام <Link to="/"> هنا للربط بالصفحة الرئيسية */}
      <h1 className="logo-text">
        {text}
      </h1>
    </div>
  );
};

export default Logo;