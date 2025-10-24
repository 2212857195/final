// src/components/general/Footer.jsx

import React from 'react';
import '../styles/Footer.css';
import Logo from './Logo'; // لاستخدام اللوجو ذي تأثير الـ Gradient
// ⚠️ ملاحظة: يجب أن تكون مكتبة react-icons مثبتة (npm install react-icons)
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    // روابط التنقل السريعة
    const quickLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "FAQ", href: "#faq" },
        { name: "Terms & Conditions", href: "#terms" },
    ];
    
    // روابط الخدمات (وهمية)
    const services = [
        { name: "Idea Submission", href: "/submit" },
        { name: "Preliminary Check", href: "/check" },
        { name: "Legal Advisory", href: "/legal" },
        { name: "Get Certificate", href: "/certificate" },
    ];

    return (
        <footer className="main-footer">
            <div className="footer-content-wrapper">
                
                {/* 1. العمود الأول: الشعار والنص المختصر */}
                <div className="footer-column footer-brand">
                    <Logo text="Innovation Hub" />
                    <p className="brand-slogan">
                        Safeguarding Creativity in Libya.
                    </p>
                    <div className="social-links">
                        <FaFacebook className="social-icon" />
                        <FaTwitter className="social-icon" />
                        <FaLinkedin className="social-icon" />
                    </div>
                </div>

                {/* 2. العمود الثاني: روابط سريعة */}
                <div className="footer-column">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links-list">
                        {quickLinks.map((link, index) => (
                            <li key={index}>
                                <a href={link.href} className="footer-link">{link.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 3. العمود الثالث: خدماتنا */}
                <div className="footer-column">
                    <h4 className="footer-heading">Our Services</h4>
                    <ul className="footer-links-list">
                        {services.map((service, index) => (
                            <li key={index}>
                                <a href={service.href} className="footer-link">{service.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 4. العمود الرابع: معلومات الاتصال الليبية */}
                <div className="footer-column">
                    <h4 className="footer-heading">Contact Us</h4>
                    <div className="contact-info">
                        <p><FaMapMarkerAlt className="contact-icon" /> Tripoli, Libya - Demo Address</p>
                        <p><FaPhone className="contact-icon" /> +218 9X XXX XXXX</p>
                        <p><FaEnvelope className="contact-icon" /> info@innovationhub.ly</p>
                    </div>
                </div>

            </div>

            {/* شريط حقوق النشر */}
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Innovation Hub. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;