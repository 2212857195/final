// src/pages/public/sections/FeaturedProjectsSection.jsx

import React from 'react';
import '../styles/FeaturedProjectsSection.css';

// بيانات وهمية للمشاريع (يمكنك إضافة المزيد لاحقاً)
const projects = [
    {
        id: 1,
        title: "EduLearn",
        description: "AI Voice Assistant",
        // هنا يمكنك إضافة مسار صورة أو فيديو
        mediaUrl: "path/to/edulearn_image.jpg", 
        mediaType: "image",
    },
    // سنضيف مشروعين آخرين للتجربة لاحقاً
];

const FeaturedProjectsSection = () => {
    // نستخدم useRef هنا لإعداد GSAP لاحقاً
    const sectionRef = React.useRef(null);

    return (
        <section 
            className="featured-projects-container" 
            id="projects" 
            ref={sectionRef}
        >
            <h1 className="main-title">FEATURED PROJECTS</h1>

            {/* الحاوية الرئيسية للمشاريع، مهمة لـ GSAP */}
            <div className="projects-display-wrapper">
                
                {/* هنا سيتم عرض المشاريع واحد تلو الآخر */}
                {projects.map((project) => (
                    <div 
                        key={project.id} 
                        className="project-slide" 
                        data-project-id={project.id} 
                        // هذا العنصر (project-slide) هو الذي سيتحرك أو يتلاشى
                    >
                        {/* اسم المشروع في الزاوية العلوية اليسرى */}
                        <div className="project-title-overlay">
                            {project.title}
                        </div>

                        {/* رابر للمحتوى المرئي (الصورة/الفيديو) */}
                        <div className="media-box-wrapper">
                            
                            {/* يمكن استبدال هذا برابط فيديو أو عنصر صورة */}
                            <div className="project-media-placeholder">
                                {project.description}
                                <img 
                                    src={project.mediaUrl} 
                                    alt={project.title} 
                                    // هنا يمكن عرض الصورة التي أرسلتها (MacBook Pro 14_ - 7.jpg)
                                />
                            </div>
                        </div>
                    </div>
                ))}
                
            </div>
            {/* في حالتنا، سنكتفي بعرض المشروع الأول فقط الآن */}

        </section>
    );
};

export default FeaturedProjectsSection;