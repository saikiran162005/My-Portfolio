import React from 'react';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import './Footer.css';

const { hero } = portfolioData;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <Link to="home" smooth={true} duration={500} className="footer-logo">
            SK<span className="text-gradient">.</span>
          </Link>

          <Link to="home" smooth={true} duration={500} className="scroll-top">
            <FaArrowUp />
          </Link>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {currentYear} {hero.name}. All rights reserved.
          </p>
          
          <div className="footer-socials">
            <a href={hero.socials.github} target="_blank" rel="noreferrer" className="footer-icon">
              <FaGithub size={20} />
            </a>
            <a href={hero.socials.linkedin} target="_blank" rel="noreferrer" className="footer-icon">
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
