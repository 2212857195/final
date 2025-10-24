// src/components/general/StatsStrip.jsx

import React from 'react';
import '../styles/StatsStrip.css';
// استيراد أيقونات Font Awesome (نستخدم هنا أيقونات افتراضية يجب عليك تثبيتها)
import { FaLightbulb, FaUserTie, FaSearch, FaBalanceScale } from 'react-icons/fa';

const StatsStrip = () => {
    // مصفوفة البيانات الإحصائية
    const statsData = [
        { 
            value: "240+", 
            label: "Ideas Analyzed", 
            Icon: FaLightbulb, // أيقونة المصباح
            color: "#FFD700" // لون ذهبي/أصفر للأيقونة
        },
        { 
            value: "100+", 
            label: "Registered Users", 
            Icon: FaUserTie, // أيقونة المستخدم الرسمي
            color: "#007bff" // لون أزرق
        },
        { 
            value: "95%", 
            label: "AI Detection Accuracy", 
            Icon: FaSearch, // أيقونة البحث
            color: "#4CAF50" // لون أخضر
        },
        { 
            value: "10+", 
            label: "Legal Partnerships", 
            Icon: FaBalanceScale, // أيقونة الميزان (للجانب القانوني)
            color: "#8B4513" // لون بني (ليرتبط بالـ Gradient)
        },
    ];

    return (
        <div className="stats-strip-container">
            <div className="stats-strip-content">
                {statsData.map((stat, index) => (
                    // كل عنصر إحصائي هو "قسم طولي"
                    <div className="stat-item" key={index}>
                        <div className="stat-header">
                            {/* الأيقونة والرقم بجانب بعضهما */}
                            <stat.Icon size={30} style={{ color: stat.color }} />
                            <span className="stat-value">{stat.value}</span>
                        </div>
                        {/* النص المكتوب تحت الرقم */}
                        <p className="stat-label">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StatsStrip;