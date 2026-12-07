import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const ResumeModal = ({ isOpen, onClose, name, resume }) => {
  const experiences = Array.isArray(resume?.experiences) ? resume.experiences : [];
  const languages = Array.isArray(resume?.languages) ? resume.languages : [];
  const frameworks = Array.isArray(resume?.frameworks) ? resume.frameworks : [];
  const others = Array.isArray(resume?.others) ? resume.others : [];
  const education = resume?.education || {};

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <h2 style={{ fontSize: "1.75rem", fontWeight: 800 }}>{name}</h2>
            {resume?.tagline && (
              <p style={{ color: "var(--accent)", fontWeight: 600, marginTop: "4px" }}>
                {resume.tagline}
              </p>
            )}
            {resume?.description && (
              <p
                style={{
                  color: "var(--text-secondary)",
                  marginTop: "10px",
                  fontSize: "0.95rem",
                }}
              >
                {resume.description}
              </p>
            )}

            <hr style={{ borderColor: "var(--border-color)", margin: "20px 0" }} />

            <h3 style={{ fontSize: "1.1rem", marginBottom: "10px" }}>Experience</h3>
            {experiences.map((exp, idx) => (
              <div key={exp.id || idx} style={{ marginBottom: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: 700,
                  }}
                >
                  <span>
                    {exp.position} {exp.type ? `(${exp.type})` : ""}
                  </span>
                  <span style={{ color: "var(--accent)", fontSize: "0.88rem" }}>
                    {exp.dates}
                  </span>
                </div>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.92rem",
                    marginTop: "4px",
                  }}
                >
                  {exp.bullets}
                </p>
              </div>
            ))}

            <h3 style={{ fontSize: "1.1rem", margin: "18px 0 8px" }}>Education</h3>
            <div style={{ fontWeight: 700 }}>{education.universityName}</div>
            <div style={{ color: "var(--accent)", fontSize: "0.85rem" }}>
              {education.universityDate}
            </div>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.92rem",
                marginTop: "4px",
              }}
            >
              {education.universityPara}
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "16px",
                marginTop: "20px",
              }}
            >
              <div>
                <h4 style={{ fontSize: "0.95rem" }}>Languages</h4>
                <div className="skills-pill-wrap">
                  {languages.map((item, i) => (
                    <span key={i} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 style={{ fontSize: "0.95rem" }}>Frameworks</h4>
                <div className="skills-pill-wrap">
                  {frameworks.map((item, i) => (
                    <span key={i} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 style={{ fontSize: "0.95rem" }}>Tools</h4>
                <div className="skills-pill-wrap">
                  {others.map((item, i) => (
                    <span key={i} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;