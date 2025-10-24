// src/components/general/Header.jsx

import React from 'react';
import '../styles/Header.css';
import Logo from './Logo'; // استيراد مكون اللوجو
import CustomButton from './CustomButton'; // استيراد مكون الزر
import LanguageSwitcher from './LanguageSwitcher'; // استيراد مبدل اللغة
// import { Link } from 'react-router-dom'; // نستخدم هذا عند إعداد التوجيه الفعلي

const Header = () => {
    // قائمة الروابط/الأقسام في شريط التنقل
    const navItems = [
        { name: "HOME", href: "#home" }, // #home للإشارة لقسم في نفس الصفحة
        { name: "ABOUT", href: "#about" },
        { name: "FEATURED PROJECTS", href: "#projects" },
        { name: "HOW IT WORKS", href: "#how-it-works" },
        { name: "TERMS", href: "#terms" },
        { name: "FAQ", href: "#faq" },
        { name: "CONTACT", href: "#contact" },
    ];

    return (
        <header className="main-header">
            {/* 1. الجانب الأيسر: الشعار ومبدل اللغة */}
            <div className="header-left">
                <Logo text="Innovation Hub" />
                {/* وضع مبدل اللغة بجوار اللوجو أو في موقع مناسب */}
                <LanguageSwitcher /> 
            </div>

            {/* 2. الوسط: روابط التنقل السريعة */}
            <nav className="header-nav">
                <ul className="nav-list">
                    {navItems.map((item) => (
                        <li key={item.name} className="nav-item">
                            {/* سنستخدم <a href> حالياً للانتقال داخل نفس الصفحة (Scrolling) */}
                            {/* لاحقاً يمكن استبدالها بـ <Link to={item.href}> إذا كانت صفحات منفصلة */}
                            <a href={item.href} className="nav-link">
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* 3. الجانب الأيمن: زر الدخول */}
            <div className="header-right">
                <CustomButton 
                    text="SIGN IN"
                    onClick={() => console.log('Go to Sign In Page')}
                    // نستخدم الألوان الافتراضية للزر (الأزرق)
                />
            </div>
        </header>
    );
};

export default Header;