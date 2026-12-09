import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check } from "lucide-react";

const ContactFooter = ({ name, email, socials }) => {
  const [copied, setCopied] = useState(false);
  const socialList = Array.isArray(socials) ? socials : [];
  const activeEmail = email || "hafsaabrar58@gmail.com";

  const handleCopyEmail = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(activeEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title" style={{ marginBottom: "14px" }}>
            Let’s Build Something Together
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              maxWidth: "520px",
              margin: "0 auto 28px",
            }}
          >
            Have a front-end project in mind or want to collaborate? Reach out
            directly via email or connect on GitHub and LinkedIn.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "22px",
            }}
          >
            <a href={`mailto:${activeEmail}`} className="btn-primary">
              <Mail size={18} /> {activeEmail}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="social-pill"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer",
              }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy Email"}
            </button>
          </div>

          <div className="social-row" style={{ justifyContent: "center" }}>
            {socialList.map((social, idx) => (
              <a
                key={social.id || social.title || idx}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                {social.title}
              </a>
            ))}
          </div>

          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.85rem",
              marginTop: "40px",
            }}
          >
            © {new Date().getFullYear()} {name}. Built with React & Framer Motion.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default ContactFooter;