import React from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Smartphone } from "lucide-react";

const Services = ({ services = [] }) => {
  const serviceList = Array.isArray(services) ? services : [];
  const icons = [
    <Code2 size={24} />,
    <Layers size={24} />,
    <Smartphone size={24} />,
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-tag">What I Do</span>
          <h2 className="section-title">Services</h2>
        </motion.div>

        <div className="services-grid">
          {serviceList.map((service, index) => (
            <motion.div
              key={service.id || service.title || index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="service-card"
            >
              <div className="service-icon">{icons[index % icons.length]}</div>
              <h3 className="project-title">{service.title}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;