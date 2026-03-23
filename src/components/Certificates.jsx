import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaCalendarAlt } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Certificates.css';

const { certificates } = portfolioData;

const Certificates = () => {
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
    <section id="certificates" className="certificates-section section">
      <div className="container">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          Certifications
        </motion.h2>

        <motion.div 
          className="certificates-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {certificates.map((cert, index) => (
            <motion.a 
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              key={cert.id}
              className="certificate-card glass-card group"
              variants={cardVariants}
              whileHover={{ 
                y: -15, 
                boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
                borderColor: "rgba(255,255,255,0.2)"
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="cert-image-placeholder relative overflow-hidden">
                <div className="cert-watermark">
                  {cert.title.includes('Object Oriented') ? 'OOPS' :
                   cert.title.includes('Data Structures') ? 'DSA' :
                   cert.title.includes('Python') ? 'PY' :
                   cert.title.includes('SQL') ? 'SQL' :
                   cert.title.includes('Java') ? 'JAVA' :
                   cert.title.includes('Responsive Web') ? 'RWD' : 'CERT'}
                </div>
                
                <div className="cert-overlay" style={{ zIndex: 3 }}>
                </div>
              </div>
              
              <div className="cert-content-box">
                <div className="cert-header">
                  <h3 className="cert-box-title">{cert.title}</h3>
                </div>
                
                {cert.date && (
                <div style={{marginTop: 'auto'}}>
                    <span className="cert-box-date"><FaCalendarAlt size={12}/> {cert.date}</span>
                </div>
                )}
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
