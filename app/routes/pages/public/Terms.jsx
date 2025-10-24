import React, { forwardRef } from 'react'
import '../styles/TermsSection.css'

const termsData = [
    "The submitted idea or work must be original and not copied.",
    "Users must provide accurate and complete information during registration.",
    "The center reserves the right to reject any application that does not meet legal requirements.",
    "All submitted data is handled with strict confidentiality."
]; 

const Terms = forwardRef((props, ref) => {
 return (
        <section className="terms-section-container" id="terms"  ref={ref}>
            
            <h1 className="terms-title">Terms & Conditions</h1>

            {/* عناصر التصميم (النجوم) */}
            <div className="stars-container">
          <img src="/assest/images/Star-blue.png" alt="" className='star star1'/>
          <img src="/assest/images/Star-blue.png" alt=""  className='star star2'/>
          <img src="/assest/images/Star-blue.png" alt="" className='star star3' />
          <img src="/assest/images/Star-blue.png" alt="" className='star star4' />
          <img src="/assest/images/Star-blue.png" alt="" className='star star5' />
</div>
          
            
            {/* الحاوية الرئيسية للمربعات */}
            <div className="terms-grid-wrapper">
                {termsData.map((term, index) => (
                    <div className="term-card" key={index}>
                        <p className="term-text">{term}</p>
                    </div>
                ))}
            </div>

        </section>
);
}); // 💡 إغلاق forwardRef

export default Terms