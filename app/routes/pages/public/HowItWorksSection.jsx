// src/pages/public/sections/HowItWorksSection.jsx

import React from 'react';
import '../styles/HowItWorksSection.css';
// يمكنك استيراد مكون الرسوم المتحركة هنا
// import AnimationWrapper from './AnimationWrapper'; 

const HowItWorksSection =  React.forwardRef((props, ref) => {
    return (
<section ref={ref} className="how-it-works-container" id="how-it-works">            
            <h1 className="main-title">HOW IT WORKS</h1>
            
            {/* 1. الخطوة الأولى: Submit Your Idea (خلفية ثابتة) */}
            <div className="step-section step-1">
                <div className="step-content">
                    <h2 className="step-number">1</h2>
                    <h3 className="step-heading">Submit Your Idea</h3>
                    <p className="step-description">
Innovators create an account and submit their idea through the platform, providing a detailed description and uploading the necessary files.                    </p>
                </div>
                
                {/* الرابر لمكون الانيميشن (يأخذ نصف المساحة) */}
                <div className="animation-wrapper">
                    <img src="/assest/images/img2.jpg" alt="" className='img-anim right1' />
                    <img src="/assest/images/img3.jpg" alt=""  className='img-anim right2' />
                    <img src="/assest/images/img4.jpg" alt="" className='img-anim left1'/>
                    <img src="/assest/images/img5.jpg" alt="" className='img-anim left2'/>
                    <img src="/assest/images/infront.jpg" alt="" className='img-anim front'/>

                    {/* <AnimationWrapper /> */}
                </div>
            </div>

            {/* 3. الخطوات 3, 4, 5: Reports and Tracking (تصميم القائمة/الـ Outline) */}
          

</section>
    );
}); 

export default HowItWorksSection;