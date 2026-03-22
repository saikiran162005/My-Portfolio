import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Achievements.css';

const { achievements } = portfolioData;

const Achievements = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 50, damping: 15 } }
  };

  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 10 } }
  };

  return (
    <section id="achievements" className="achievements-section section">
      <div className="container">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          Achievements
        </motion.h2>

        <motion.div 
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="timeline-line"></div>
          
          {achievements.map((achievement, index) => (
            <div key={achievement.id} className="timeline-item">
              <motion.div 
                className="timeline-dot"
                variants={dotVariants}
              >
                <FaTrophy size={16} />
              </motion.div>
              
              <motion.div 
                className="timeline-content glass-card"
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 5, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)", borderColor: "rgba(59, 130, 246, 0.5)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <h3 className="timeline-title">{achievement.title}</h3>
                <p className="timeline-description">{achievement.description}</p>
                {achievement.impact && (
                  <p className="timeline-impact text-gradient" style={{marginTop: '0.8rem', fontWeight: '600'}}>Impact: {achievement.impact}</p>
                )}
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
