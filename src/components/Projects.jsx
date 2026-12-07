import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const Projects = ({ projects = [] }) => {
  const projectList = Array.isArray(projects) ? projects : [];

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-tag">Selected Work</span>
          <h2 className="section-title">Featured Projects</h2>
        </motion.div>

        <div className="projects-grid">
          {projectList.map((project, index) => {
            const tagsList = Array.isArray(project?.tags)
              ? project.tags
              : Array.isArray(project?.tech)
              ? project.tech
              : [];

            const liveLink = project?.url || project?.liveUrl || "#";

            return (
              <motion.article
                key={project.id || index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="project-card"
              >
                {project?.imageSrc && (
                  <div className="project-img-wrap">
                    <img
                      src={project.imageSrc}
                      alt={project.title || "Project preview"}
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="project-body">
                  <div className="project-tags">
                    {tagsList.map((tag, i) => (
                      <span key={i} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  {liveLink !== "#" && (
                    <a
                      href={liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      Live Demo <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;