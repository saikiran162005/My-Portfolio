import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCalendarAlt } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Projects.css';

const { projects } = portfolioData;

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { type: 'spring', stiffness: 50, damping: 15 } 
    }
  };

  return (
    <section id="projects" className="projects-section section">
      <div className="container">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          Featured Projects
        </motion.h2>

        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} 
              className="project-card glass-card group"
              variants={cardVariants}
              whileHover={{ 
                y: -15, 
                boxShadow: "0 0 30px rgba(59, 130, 246, 0.4)",
                borderColor: "rgba(59, 130, 246, 0.5)"
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <div className="project-image-placeholder relative overflow-hidden">
                <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="project-overlay">
                  <div className="project-buttons">
                     <motion.a 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        href={project.link} target="_blank" rel="noreferrer" className="project-link-icon"
                      >
                        <FaGithub size={22} />
                        <span>View Code</span>
                      </motion.a>

                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-date"><FaCalendarAlt size={12}/> {project.date}</span>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                {project.models && (
                  <p className="project-models"><strong>Models:</strong> {project.models}</p>
                )}
                {project.purpose && (
                  <p className="project-purpose"><strong>Purpose:</strong> {project.purpose}</p>
                )}
                {project.result && (
                  <p className="project-result text-gradient">Result: {project.result}</p>
                )}
                
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
