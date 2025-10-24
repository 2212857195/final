// src/components/general/LanguageSwitcher.jsx

import React, { useState } from 'react';
import '../styles/LanguageSwitcher.css';

// مكونات وهمية لتمثيل أيقونات الأعلام (يجب استبدالها بأيقونات حقيقية أو صور SVG)
const UKFlag = () => <span className="flag-icon" role="img" aria-label="UK Flag">🇬🇧</span>;
const LYFlag = () => <span className="flag-icon" role="img" aria-label="Libya Flag">🇱🇾</span>;

const LanguageSwitcher = () => {
  // حالة (State) لتتبع اللغة الحالية (ar: عربي، en: إنجليزي)
  const [currentLang, setCurrentLang] = useState('ar');
  // حالة (State) لتتبع ما إذا كانت القائمة المنسدلة مفتوحة أم مغلقة
  const [isOpen, setIsOpen] = useState(false);

  // تحديد العلم الحالي بناءً على اللغة
  const CurrentFlagIcon = currentLang === 'en' ? UKFlag : LYFlag;

  // دالة لتغيير اللغة
  const handleLanguageChange = (lang) => {
    // هذه هي نقطة دمج التغيير الفعلي للغة في التطبيق (Context/Redux)
    setCurrentLang(lang);
    setIsOpen(false); // إغلاق القائمة بعد الاختيار
    console.log(`Language changed to: ${lang}`);
  };

  return (
    <div className="language-switcher-dropdown">
      {/* الزر الرئيسي: يعرض العلم الحالي */}
      <button 
        className="dropdown-toggle" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <CurrentFlagIcon />
      </button>

      {/* القائمة المنسدلة: تظهر إذا كانت isOpen صحيحة */}
      {isOpen && (
        <div className="dropdown-menu">
          {/* خيار الإنجليزية (العلم البريطاني) */}
          <button 
            onClick={() => handleLanguageChange('en')}
            className={currentLang === 'en' ? 'active' : ''}
          >
            <UKFlag />
          </button>
          
          {/* خيار العربية (العلم الليبي) */}
          <button 
            onClick={() => handleLanguageChange('ar')}
            className={currentLang === 'ar' ? 'active' : ''}
          >
            <LYFlag />
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;