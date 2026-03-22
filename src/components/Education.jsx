import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Achievements.css'; // Reusing timeline styles

const { education } = portfolioData;

const Education = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 50, damping: 15 } }
  };

  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 10 } }
  };

  return (
    <section id="education" className="education-section section">
      <div className="container">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          Education
        </motion.h2>

        <motion.div 
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="timeline-line"></div>
          
          {education.map((edu, index) => (
            <div key={edu.id} className="timeline-item">
              <motion.div 
                className="timeline-dot"
                variants={dotVariants}
              >
                <FaGraduationCap size={16} />
              </motion.div>
              
              <motion.div 
                className="timeline-content glass-card"
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 5, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)", borderColor: "rgba(59, 130, 246, 0.5)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                  <h3 className="timeline-title">{edu.degree}</h3>
                  <span style={{ color: 'var(--accent-hover)', fontWeight: '500' }}>{edu.year}</span>
                </div>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontWeight: '500' }}>{edu.institution}</h4>
                <div className="edu-score-badge">{edu.score}</div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
