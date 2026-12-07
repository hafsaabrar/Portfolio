import React from "react";
import { motion } from "framer-motion";

const About = ({ aboutText, resume }) => {
  const languages = Array.isArray(resume?.languages) ? resume.languages : [];
  const frameworks = Array.isArray(resume?.frameworks) ? resume.frameworks : [];
  const others = Array.isArray(resume?.others) ? resume.others : [];
  const fallbackSkills = Array.isArray(resume?.skills) ? resume.skills : [];

  const combined = [...languages, ...frameworks, ...others];
  const allSkills = combined.length > 0 ? combined : fallbackSkills;

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-tag">Introduction</span>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="about-box"
        >
          <p>{aboutText}</p>

          <div style={{ marginTop: "28px" }}>
            <h4
              style={{
                color: "var(--text-primary)",
                marginBottom: "12px",
                fontSize: "1rem",
              }}
            >
              Technologies & Tools I Work With:
            </h4>
            <div className="skills-pill-wrap">
              {allSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="tag"
                  style={{ fontSize: "0.85rem", padding: "6px 14px" }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;