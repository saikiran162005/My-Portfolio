import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const { skills } = portfolioData;

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 50, damping: 10 }
    }
  };

  const barVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: { duration: 1.5, ease: "easeOut", delay: 0.2 }
    })
  };

  return (
    <section id="skills" className="skills-section section">
      <div className="container">
        <motion.h2
          className="section-title text-gradient"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          Technical & Soft Skills
        </motion.h2>

        <div className="skills-container-bars">

          <div className="skills-column">
            {/* Programming Languages */}
            <motion.div
              className="skill-category glass-card"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <motion.h3
                className="category-title"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >Programming Languages</motion.h3>
              <div className="skills-list">
                {skills.programming.map((skill, index) => (
                  <motion.div key={index} className="skill-item" variants={itemVariants}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <motion.div
                        className="skill-bar-fill"
                        custom={skill.level}
                        variants={barVariants}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div
              className="skill-category glass-card mt-card"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <motion.h3
                className="category-title"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >Soft Skills</motion.h3>
              <div className="skills-grid">
                {skills.soft.map((skill, index) => (
                  <motion.div
                    key={index}
                    className="skill-pill outline-pill"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5, backgroundColor: "rgba(255, 255, 255, 0.1)", borderColor: "#fff" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="skill-name">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="skills-column">
            {/* Tools & Platforms */}
            <motion.div
              className="skill-category glass-card main-card-height"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <motion.h3
                className="category-title"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >Tools & Platforms</motion.h3>
              <div className="skills-list" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly' }}>
                {skills.tools.map((skill, index) => (
                  <motion.div key={index} className="skill-item" variants={itemVariants}>
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <motion.div
                        className="skill-bar-fill"
                        custom={skill.level}
                        variants={barVariants}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
