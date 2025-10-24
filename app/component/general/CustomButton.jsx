// src/components/general/CustomButton.jsx

import React from 'react';
import '../styles/CustomButton.css';

const CustomButton = ({ 
  text, 
  onClick, 
  color = '#007bff',        // اللون الافتراضي (أزرق أساسي)
  hoverColor = '#0056b3',  // لون الهوفر الافتراضي (أزرق أغمق)
  ...props                  // يسمح بتمرير أي خصائص إضافية مثل disabled, type="submit"
}) => {

  // نستخدم خاصية 'style' لتعيين متغيرات CSS مباشرة على العنصر
  const buttonStyle = {
    '--btn-color': color,
    '--btn-hover-color': hoverColor,
  };

  return (
    <button 
      className="custom-btn" 
      onClick={onClick} 
      style={buttonStyle}
      {...props}
    >
      {text}
    </button>
  );
};

export default CustomButton;