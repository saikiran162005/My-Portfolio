import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Contact.css';

const { hero } = portfolioData;

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50, damping: 15 } }
  };

  return (
    <section id="contact" className="contact-section section">
      <div className="container relative">
        <motion.h2 
          className="section-title text-gradient"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          Get In Touch
        </motion.h2>

        <div className="contact-container">
          <motion.div 
            className="contact-info glass-card"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0, x: -30 },
              show: { opacity: 1, x: 0, transition: { staggerChildren: 0.15, type: 'spring', stiffness: 60, damping: 12 } }
            }}
          >
            <motion.h3 variants={fadeInUp} className="contact-subtitle">Let's Connect</motion.h3>
            <motion.p variants={fadeInUp} className="contact-text">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="contact-socials">
              <a href={hero.socials.email} className="contact-social-link">
                <div className="social-icon-wrapper"><FaEnvelope size={20} /></div>
                <span>saikiran@example.com</span>
              </a>
              <a href={hero.socials.github} target="_blank" rel="noreferrer" className="contact-social-link">
                <div className="social-icon-wrapper"><FaGithub size={20} /></div>
                <span>github.com/saikiran</span>
              </a>
              <a href={hero.socials.linkedin} target="_blank" rel="noreferrer" className="contact-social-link">
                <div className="social-icon-wrapper"><FaLinkedin size={20} /></div>
                <span>linkedin.com/in/saikiran</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.form 
            className="contact-form glass-card"
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0, x: 30 },
              show: { opacity: 1, x: 0, transition: { staggerChildren: 0.1, delayChildren: 0.2, type: 'spring', stiffness: 60, damping: 12 } }
            }}
          >
            <motion.div variants={fadeInUp} className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                className="form-input" 
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </motion.div>
            
            <motion.div variants={fadeInUp} className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                className="form-input" 
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </motion.div>
            
            <motion.div variants={fadeInUp} className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea 
                id="message" 
                name="message" 
                className="form-input form-textarea" 
                placeholder="Your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </motion.div>
            
            <motion.button 
              variants={fadeInUp}
              type="submit" 
              className="btn-primary submit-btn"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="btn-text">{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              <FaPaperPlane className={isSubmitting ? 'fly-away' : ''} />
            </motion.button>
            <AnimatePresence>
              {showSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  style={{ textAlign: 'center', marginTop: '1.5rem', fontWeight: '600' }}
                >
                  <span className="text-gradient">Message sent successfully! ✨</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
