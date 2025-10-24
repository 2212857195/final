import React, { forwardRef } from 'react'
import "../styles/Howitworks.css"

const HowitworkStep2 = forwardRef((props, ref) => {
  return (

     <div className="step-section step-2" id="step-2" ref={ref}>
                {/* رابر للنجوم (لتحقيق تأثير الـ Z-index فوق الخلفية الزرقاء) */}
                <div className="color-overlay"></div>
                <div className="stars-wrapper">
                    <img src="/assest/images/Star.png" alt="" className="star star1" />
                    <img src="/assest/images/Star.png" alt="" className="star star2" />
                    <img src="/assest/images/Star.png" alt="" className="star star3" />
                    <img src="/assest/images/Star.png" alt="" className="star star4" />
                    <img src="/assest/images/Star.png" alt="" className="star star5" />
                    {/* هنا سيتم وضع النجوم الصغيرة */}
                </div>

                <div className="step-content step-content-centered">
                    <h2 className="step-number">2</h2>
                    <h3 className="step-heading">AI Preliminary Check</h3>
                    <p className="step-description">
                        The platform uses artificial intelligence to compare the idea against a database of registered or pending ideas, ensuring priority. If the idea is new, the first step is considered successful.
                    </p>
                </div>
            </div>
)
}); 

export default HowitworkStep2