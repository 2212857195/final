// src/pages/public/sections/FAQSection.jsx

import React, { useState } from 'react';
import '../styles/FAQSection.css';
// ⚠️ ملاحظة: يجب أن تكون مكتبة react-icons مثبتة (npm install react-icons)
import { FaPlus, FaMinus } from 'react-icons/fa'; 

const faqData = [
    { id: 1, q: "Q: What is Intellectual Property?", a: "Intellectual property refers to creations of the mind, such as inventions; literary and artistic works; designs; and symbols, names and images used in commerce." },
    { id: 2, q: "Q: Can I register just an idea?", a: "No. Intellectual property protection is usually granted to the tangible expression of an idea, not the idea itself. However, the center provides protection for the *submission*." },
    { id: 3, q: "Q: How long does registration take?", a: "The initial assessment and preliminary report usually take 7-10 business days after submission." },
    { id: 4, q: "Does registration on this website provide an official certificate or protection?", a: "The center provides a preliminary report and documentation of submission, but official legal protection requires registration with the relevant Libyan government entities." },
    { id: 5, q: "What types of innovations can be protected under intellectual property?", a: "This includes patents for inventions, copyrights for artistic works, trademarks, and industrial designs." },
    { id: 6, q: "Can I submit my idea even if it's not officially registered yet?", a: "Yes, the platform is designed for preliminary submission and evaluation before official registration." },
    { id: 7, q: "Can teams or companies benefit from the center's services?", a: "Yes, the services are available to individuals, teams, and registered organizations." },
];

const FAQSection = () => {
    // حالة (State) لحفظ معرف (ID) السؤال المفتوح حالياً
    const [openId, setOpenId] = useState(null);

    // دالة لتبديل حالة السؤال
    const toggleOpen = (id) => {
        // إذا كان مفتوحاً بالفعل، أغلقه (null)، وإلا، افتحه
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="faq-section-container" id="faq">
            <h1 className="faq-main-title">FAQ</h1>
            
            <div className="faq-list-wrapper">
                {faqData.map((item) => (
                    <div 
                        key={item.id} 
                        className={`faq-item ${openId === item.id ? 'open' : ''}`}
                    >
                        {/* 1. صف السؤال (قابل للضغط) */}
                        <div className="faq-question-row" onClick={() => toggleOpen(item.id)}>
                            <p className="faq-question-text">{item.q}</p>
                            
                            {/* زر التوسع (يتحول من + إلى -) */}
                            <div className="faq-toggle-button">
                                {openId === item.id ? <FaMinus size={16} /> : <FaPlus size={16} />}
                            </div>
                        </div>

                        {/* 2. محتوى الجواب (يتم إخفاؤه/إظهاره عبر CSS) */}
                        <div className="faq-answer-content">
                            <p>{item.a}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQSection;