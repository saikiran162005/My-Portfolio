import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Hero.css';

const { hero } = portfolioData;

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % hero.typewriter.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 60, damping: 12 } }
  };

  return (
    <section id="home" className="hero-section section">
      {/* Dynamic Hero Blobs */}
      <div className="hero-bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="container hero-container" style={{ zIndex: 10, position: 'relative' }}>
        <motion.div 
          className="hero-content"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.span variants={fadeInUp} className="greeting">Hello, I'm</motion.span>
          <motion.h1 variants={fadeInUp} className="name">{hero.name}</motion.h1>
          <motion.h2 variants={fadeInUp} className="title" style={{ position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                style={{ position: 'absolute', left: 0, right: 0 }}
              >
                {hero.typewriter[index]}
              </motion.span>
            </AnimatePresence>
          </motion.h2>
          <motion.p variants={fadeInUp} className="description">{hero.description}</motion.p>
          
          <motion.div variants={fadeInUp} className="social-icons">
            <motion.a 
              whileHover={{ scale: 1.1, y: -5, filter: "drop-shadow(0 0 10px rgba(59,130,246,0.6))" }} 
              whileTap={{ scale: 0.9 }}
              href={hero.socials.github} target="_blank" rel="noreferrer" className="social-link"
              title="GitHub"
            >
              <FaGithub size={26} />
            </motion.a>
            <motion.a 
               whileHover={{ scale: 1.1, y: -5, filter: "drop-shadow(0 0 10px rgba(59,130,246,0.6))" }} 
               whileTap={{ scale: 0.9 }}
              href={hero.socials.linkedin} target="_blank" rel="noreferrer" className="social-link"
              title="LinkedIn"
            >
              <FaLinkedin size={26} />
            </motion.a>
            <motion.a 
               whileHover={{ scale: 1.1, y: -5, filter: "drop-shadow(0 0 10px rgba(59,130,246,0.6))" }} 
               whileTap={{ scale: 0.9 }}
              href={hero.socials.email} className="social-link"
              title="Email"
            >
              <FaEnvelope size={26} />
            </motion.a>
          </motion.div>

          <motion.div variants={fadeInUp} className="hero-buttons">
            <Link to="projects" smooth={true} duration={500} offset={-80} className="btn-gradient" href="#projects">
              View Projects
            </Link>
            <Link to="contact" smooth={true} duration={500} offset={-80} className="btn-gradient" href="#contact">
              Contact Me
            </Link>
            <a href={hero.socials.resume} target="_blank" rel="noreferrer" className="btn-gradient">
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -15, 0] }}
          transition={{ 
            opacity: { duration: 0.5, delay: 0.4 },
            scale: { type: 'spring', stiffness: 50, damping: 10, delay: 0.4 },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }}
        >
          <motion.div 
            className="image-wrapper glass-card"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59, 130, 246, 0.4)" }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <img src="/profile-pic-new.jpg" alt="Sai Kiran" className="hero-image" onError={(e) => { e.target.src = 'https://via.placeholder.com/400?text=Sai+Kiran' }} />
            <div className="glow-ring"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
