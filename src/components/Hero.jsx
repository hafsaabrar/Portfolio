import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Code2, Briefcase, Mail, FileText } from "lucide-react";

const Hero = ({ data, onOpenResume }) => {
  const getIcon = (title = "") => {
    const key = title.toLowerCase();
    if (key.includes("github")) return <Code2 size={17} />;
    if (key.includes("linkedin")) return <Briefcase size={17} />;
    return <Mail size={17} />;
  };

  const socials = Array.isArray(data?.socials) ? data.socials : [];

  return (
    <section id="home" className="hero">
      <div className="hero-glow" />
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="hero-badge"
        >
          <span> Hi, I'm {data?.name || "Hafsa Abrar"}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="hero-title"
        >
          <span className="gradient-text">{data?.headerTaglineOne}</span>
          <br />
          {data?.headerTaglineTwo} {data?.headerTaglineThree}{" "}
          {data?.headerTaglineFour}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="hero-actions"
        >
          <a href="#projects" className="btn-primary">
            Explore Projects <ArrowDownRight size={18} />
          </a>
          <button onClick={onOpenResume} className="btn-secondary">
            <FileText size={18} /> View Resume
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="social-row"
        >
          {socials.map((item, index) => (
            <a
              key={item.id || item.title || index}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              {getIcon(item.title)}
              {item.title}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;