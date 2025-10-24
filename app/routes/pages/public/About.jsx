import React from "react";
import "../styles/about.css";

const About = () => {
  const text =
    "The Intellectual Property Support Center is an initiative aimed at promoting awareness about the importance of protecting creativity in Libya. We provide technical and advisory support to individuals and organizations, striving to build a community that values innovation and safeguards creators’ rights.";

  // نقسم النص على أسطر تقريبية عند المسافات ليظهر بشكل جيد على <text> داخل svg
  const words = text.split(" ");
  const lines = [];
  let line = "";
  words.forEach((w) => {
    if ((line + " " + w).length > 60) {
      lines.push(line.trim());
      line = w;
    } else {
      line += " " + w;
    }
  });
  if (line) lines.push(line.trim());

  return (
    <section className="about-section" id="about">
      <svg
        className="about-mask"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="text-shadow" x="-50%" y="-50%" width="200%" height="200%">
  <feDropShadow dx="2" dy="2" stdDeviation="2" flood-color="red" flood-opacity="0.4" />
</filter>

          <mask id="cutout-mask" maskUnits="userSpaceOnUse">
            {/* مساحة القناع البيضاء بالكامل */}
            <rect x="0" y="0" width="1200" height="600" fill="white" />
            {/* نرسم النص بالأسود داخل الماسك ليصبح ثقب */}
            <g transform="translate(600,150)">
        <text
  x="0"
  y="0"
  textAnchor="middle"
  fontSize="32"
  fontWeight="700"
  fontFamily="Inter, Arial, Helvetica, sans-serif"
  fill="black"
  filter="url(#text-shadow)"
>

                {lines.map((ln, i) => (
                  <tspan key={i} x="0" dy={i === 0 ? "0" : "1.6em"}>
                    {ln}
                  </tspan>
                ))}
              </text>
            </g>
          </mask>
        </defs>

        {/* هذا المستطيل هو "الستار" الذي سيُقصّ بالنص */}
        <rect
          x="0"
          y="0"
          width="1200"
          height="600"
          className="mask-rect"
          mask="url(#cutout-mask)"
        />
      </svg>
    </section>
  );
};

export default About;
