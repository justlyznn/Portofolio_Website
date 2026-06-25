import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact container">
      <div className="contact-content">
        <div className="contact-left">
          <h2 className="contact-title">Have any project idea in your mind?</h2>
          <p className="contact-subtitle">Let's work together to create data-driven solutions.</p>
          <a href="mailto:aditya25082005@gmail.com" className="btn btn-primary contact-btn">
            Let's Talk <ArrowRight size={20} />
          </a>
        </div>
        <div className="contact-right">
          <div className="contact-email">
            aditya25082005@gmail.com <span>↗</span>
          </div>
          <div className="contact-links">
            <div className="contact-column">
              <h4>Social</h4>
              <a href="https://linkedin.com/in/aditya-ulil-albab" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
            <div className="contact-column">
              <h4>Location</h4>
              <p>Semarang, Central Java</p>
              <p>Indonesia</p>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <h1 className="footer-huge-text">Aditya.</h1>
        <div className="footer-info">
          <p>© 2026 Aditya Ulil Albab.</p>
          <p>Data Science & Machine Learning Portfolio</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
