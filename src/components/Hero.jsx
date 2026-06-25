import React, { useRef } from 'react';
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import './Hero.css';

const Hero = () => {
  const dragConstraintsRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Make the rotation smooth and realistic with spring physics
  const springX = useSpring(x, { stiffness: 400, damping: 20 });
  const rotate = useTransform(springX, [-200, 200], [-20, 20]);

  return (
    <section className="hero page-section container" ref={dragConstraintsRef}>
      <div className="hero-content">
        {/* Lanyard Container */}
        <motion.div 
          className="lanyard-container"
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.2 }}
          drag
          dragConstraints={dragConstraintsRef}
          dragElastic={0.3}
          style={{ x, y, rotate, transformOrigin: "top center", cursor: "grab" }}
          whileDrag={{ cursor: "grabbing" }}
        >
          {/* The string that hangs from the top */}
          <div className="lanyard-string"></div>
          
          {/* The ID Card itself */}
          <div className="id-card">
            <div className="id-card-header">
              <div className="id-card-clip"></div>
              <span className="id-card-badge">DATA SCIENTIST</span>
            </div>
            
            <div className="id-card-body">
              <img src="/profile_porto.JPG" alt="Aditya Ulil Albab" className="hero-image" />
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <h1 className="hero-title">
            Hi, I'm <span className="text-accent">Aditya Ulil.</span>
          </h1>
          <p className="hero-subtitle">
            Mahasiswa Teknik Informatika & <br/>
            <span className="text-accent" style={{ fontWeight: 'bold' }}>
              <Typewriter
                words={['Data Science Enthusiast', 'Machine Learning Engineer']}
                loop={0}
                cursor
                cursorStyle='|'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </p>
          <p className="hero-description text-light">
            Berpengalaman dalam proyek akademik yang melibatkan data mining, pemrosesan data, 
            analisis dataset besar, dan menciptakan solusi cerdas dengan Machine Learning.
          </p>
          
          <motion.div 
            className="hero-contacts"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <a href="mailto:aditya25082005@gmail.com" className="contact-link">
              <FaEnvelope size={20} className="text-accent" /> aditya25082005@gmail.com
            </a>
            <a href="https://wa.me/6287815775120" target="_blank" rel="noopener noreferrer" className="contact-link">
              <FaWhatsapp size={20} className="text-accent" /> +62 878-1577-5120
            </a>
            <a href="https://linkedin.com/in/aditya-ulil-albab" target="_blank" rel="noopener noreferrer" className="contact-link">
              <FaLinkedin size={20} className="text-accent" /> aditya-ulil-albab (LinkedIn)
            </a>
            <a href="https://github.com/justlyznn" target="_blank" rel="noopener noreferrer" className="contact-link">
              <FaGithub size={20} className="text-accent" /> Justaditt (GitHub)
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
