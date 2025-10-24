// LandingPage.jsx (الكود المُصحح بالكامل)

import React, { useRef, useEffect } from 'react';

// 1. الاستيراد
import * as GSAP from 'gsap'; 
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// ✅ تعريف الكائن GSAP في النطاق الأعلى (مسموح به)
const gsap = GSAP.default || GSAP; 


import './LandingPage.css'
// ... باقي الاستيرادات ...
import Header from '../component/general/Header'
import HomePage from '../routes/pages/public/HomePage'
import AboutSection from '../routes/pages/public/About'  
import HowItWorksSection from '../routes/pages/public/HowItWorksSection'
import HowitworkStep2 from '../routes/pages/public/HowitworkStep2'
import HowitWorksstep3 from '../routes/pages/public/HowitWorksstep3'

import FeaturedProjectsSection from '../routes/pages/public/FeaturedProjectsSection'
import TermsSection from '../routes/pages/public/Terms' 
import FAQSection from '../routes/pages/public/FAQSection'
import Footer from '../component/general/Footer'

const LandingPage = () => {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const howItWorksRef = useRef(null); // Ref لقسم How It Works
const step2Ref = useRef(null);
const step3Ref = useRef(null);
const termsRef = useRef(null);

    useEffect(() => {
        
        // 1. التحقق والتسجيل (يتم أولاً)
        if (typeof window !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }

        // 2. إعداد الحالة الأولية (SET): يأتي بعد التسجيل مباشرة
        // هذا يحل مشكلة "gsap.set is not a function" لأنها تعمل الآن في المتصفح.
        gsap.set(".img-anim", { x: 0, y: 0, rotation: 0, opacity: 1 });
        gsap.set(".img-anim.front", { opacity: 1, scale: 1 }); 


        // ===============================================
        // 3. تعريف وإنشاء خطوط GSAP والـ ScrollTriggers
        // ===============================================

        // 💡 أولاً: حركة How It Works (التثبيت وتنسيق الصور)
        const howItWorksTL = gsap.timeline({
            scrollTrigger: {
                trigger: howItWorksRef.current, 
                start: "bottom bottom",              
                end: "+=100%",                 
                scrub: true,                   
                pin: true,                     
            }
        });

        // ✅ هنا تأتي حركات الـ TL: الآن هي في النطاق الصحيح
        howItWorksTL.to(".img-anim.right1", { x: 200, y: -50, rotation: 5, ease: "none" }, 0);
        howItWorksTL.to(".img-anim.right2", { x: 250, y: 50, rotation: -5, ease: "none" }, 0);
        howItWorksTL.to(".img-anim.left1",  { x: -200, y: 50, rotation: -5, ease: "none" }, 0);
        howItWorksTL.to(".img-anim.left2",  { x: -250, y: -50, rotation: 5, ease: "none" }, 0);   

        
        // 💡 ثانياً: حركة التراكب والتعتيم (HomePage & AboutSection)
        
        gsap.to(aboutRef.current, {
            y: 0, 
            ease: "none",
            scrollTrigger: {
                trigger: homeRef.current, 
                start: "bottom bottom", 
                end: "+=100%", 
                scrub: true, 
                pin: true, 
                pinSpacing: false, 
            }
        });

        gsap.to(homeRef.current, {
            filter: "blur(5px)", 
            scale: 0.98,         
            ease: "none",
            scrollTrigger: {
                trigger: homeRef.current, 
                start: "bottom bottom", 
                end: "+=100%", 
                scrub: true, 
            }
        });
 
if (step2Ref.current) {
            
            const step2Element = step2Ref.current; 
            const content = step2Element.querySelector(".step-content-centered");
            
            // 💡 راقب الـ Console لتتأكد أن هذا العنصر يظهر

            if (content) {
                gsap.to(content, {
                    // 💡 قيمة اختبارية مبالغ فيها لتلاحظي الحركة بوضوح
                    y: "-80%", 
                    ease: "none", 

                    scrollTrigger: {
                        trigger: step2Element,
                        start: "top bottom", 
                        end: "bottom top",   
                        scrub: true,         
                    }
                });
            } 
            
        }


        // LandingPage.jsx

// ... داخل useEffect ...

        // ===============================================
        // 5. حركة HowitWorksstep3 (التثبيت والتراكم)
        // ===============================================
        if (step3Ref.current) {
            
         // LandingPage.jsx

// ... داخل if (step3Ref.current) { ...
    
    const step3Element = step3Ref.current;
    const listItems = step3Element.querySelectorAll(".list-item");
    
    if (listItems.length > 0) {
        
        // 💡 القيمة القياسية للإزاحة العمودية (بكسل) لكل خطوة
        const baseDisplacement = 250; // استخدمي القيمة التي وجدتها مناسبة

        const numSteps = listItems.length;
        const totalDuration = numSteps * 100;

        const step3TL = gsap.timeline({
            scrollTrigger: {
                trigger: step3Element,
                start: "top top", 
                end: `+=${totalDuration}%`, 
                scrub: true,
                pin: true,     
            }
        });
        
        listItems.forEach((item, index) => {
             // تعيين Z-Index (نبدأ من 3 لضمان التغطية)
             gsap.set(item, { zIndex: index + 3 }); 

            // 1. حساب الإزاحة القياسية التراكمية
            let targetY = -(index * baseDisplacement);
            
            // 💡 2. تعديل الإزاحة للخطوة الأخيرة
            if (index === listItems.length - 1) {
                // إذا كانت هذه هي الخطوة الأخيرة (Step 5، Index 2)
                // نقلل الإزاحة النهائية بمقدار معين (هنا: 100 بكسل)
                // مثال: إذا كانت الإزاحة القياسية -500، ستصبح -400
                targetY += 220; // يمكن تعديل قيمة 100 هذه
            }

            // 💡 تحريك العنصر إلى موضع التراكم النهائي
            step3TL.to(item, {
                y: targetY, 
                ease: "power1.inOut",
            }, index * 1);

            // ... باقي الكود ...
        });
    }
// ...
        }


        // ... داخل useEffect في LandingPage.jsx ...

        // ===============================================
        // 6. حركة TermsSection (الطفو المتداخل - Staggered Floating)
        // ===============================================
        if (termsRef.current) {
            
            const termsElement = termsRef.current;
            // استهداف جميع البطاقات
            const termCards = termsElement.querySelectorAll(".term-card");
            
            if (termCards.length > 0) {
                
                // 💡 نستخدم GSAP.fromTo لتعيين البداية والنهاية
                gsap.fromTo(termCards, 
                    { 
                        // الحالة الابتدائية (عندما تكون أسفل المشهد): نضغطها قليلاً للأسفل
                        y: 50, 
                    },
                    { 
                        // الحالة النهائية (عندما تكون في المشهد): نرفعها للأعلى (تأثير الطفو)
                        y: -50, 
                        ease: "none", 
                        
                        // 💡 التأثير المتداخل: كل بطاقة تبدأ وتتحرك بفارق زمني بسيط
                        stagger: 0.05, // فارق زمني بسيط جداً بين البطاقات

                        scrollTrigger: {
                            trigger: termsElement,
                            start: "top bottom", // تبدأ الحركة عندما يدخل القسم من أسفل
                            end: "bottom top",   // تنتهي عندما يغادر القسم من أعلى
                            scrub: true,         // ربط الحركة بالتمرير
                        }
                    }
                );
            }
        }

// ...
// ...

        // 4. التنظيف (Cleanup)
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };


    }, []); // [ ] ضمان أنها تعمل مرة واحدة فقط


    // 5. قسم الـ return (يظل كما هو)
    return (
        <div className="landing-page-wrapper">
            <Header/>
                        
            <div ref={homeRef} className="pin-section">
                <HomePage /> 
            </div>

            <div ref={aboutRef} className="overlay-section">
                <AboutSection /> 
            </div>
                        
            <HowItWorksSection ref={howItWorksRef} /> 
          <HowitworkStep2 ref={step2Ref} />
          <HowitWorksstep3 ref={step3Ref} />
            <FeaturedProjectsSection/>
            <TermsSection ref={termsRef}/> 
            <FAQSection/>
            <Footer/>
        </div>
    );
}

export default LandingPage