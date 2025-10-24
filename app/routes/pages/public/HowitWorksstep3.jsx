import React, { forwardRef } from 'react'
import "../styles/HowitWorksstep3.css"

const HowitWorksstep3 = forwardRef((props, ref)=> {
  return (
      <div className="step-section step-3-5-list" ref={ref}>
                
                {/* الخطوة 3: التركيز مع Outline (الخطوة المصورة) */}
                {/* <div className='steps-container'> */}
                <div className="list-item focused-step">
                    
                    <h3 className="list-heading"><span className="list-number">3</span>Preliminary Reports</h3>
                    <p className="list-description">
                        After the check, the system generates a report indicating the originality of the idea and its similarity to existing ideas, helping the innovator understand the status of their submission.
                    </p>
                </div>
                
                {/* الخطوة 4: بدون شرح */}
                <div className="list-item">
                  
                    <h3 className="list-heading">   <span className="list-number">4</span> Track Your Submission</h3> <p className="list-description">
                        After the check, the system generates a report indicating the originality of the idea and its similarity to existing ideas, helping the innovator understand the status of their submission.
                    </p>
                </div>

                {/* الخطوة 5: بدون شرح */}
                <div className="list-item">
                  
                    <h3 className="list-heading">  <span className="list-number">5</span> Official Certificate</h3>
                     <p className="list-description">
                        After the check, the system generates a report indicating the originality of the idea and its similarity to existing ideas, helping the innovator understand the status of their submission.
                    </p>
                </div>
                {/* </div> */}

            </div>
 )
});

export default HowitWorksstep3