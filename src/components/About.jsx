import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import './About.css';

const { about } = portfolioData;

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 70, damping: 12 } }
  };

  return (
    <section id="about" className="about-section section">
      <div className="container">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          About Me
        </motion.h2>

        <div className="about-container">
          <motion.div 
            className="about-card glass-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 50, damping: 15 }}
            whileHover={{ boxShadow: "0 15px 35px rgba(0,0,0,0.5)" }}
          >
            <div className="about-text">
              {about.description.split('. ').map((sentence, index, arr) => (
                <motion.p 
                  key={`desc1-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1), duration: 0.5 }}
                >
                  {sentence}{index !== arr.length - 1 ? '.' : ''}
                </motion.p>
              ))}
              {about.description2.split('. ').map((sentence, index, arr) => (
                <motion.p 
                  key={`desc2-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (index * 0.1), duration: 0.5 }}
                >
                  {sentence}{index !== arr.length - 1 ? '.' : ''}
                </motion.p>
              ))}
            </div>
            
            <div className="interests-container">
              <motion.h3 
                className="interests-title"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >Core Interests</motion.h3>
              
              <motion.div 
                className="interests-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {about.interests.map((interest, index) => (
                  <motion.div 
                    key={index} 
                    className="interest-item glass-card"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5, boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="interest-dot"></div>
                    <p>{interest}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
