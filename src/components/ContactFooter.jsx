import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ContactFooter = ({ name, socials }) => {
  const socialList = Array.isArray(socials) ? socials : [];

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-tag">Connect</span>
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
            Check out my front-end projects or connect with me on GitHub and LinkedIn.
          </p>

          <a href="#projects" className="btn-primary">
            Explore Projects <ArrowUpRight size={18} />
          </a>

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