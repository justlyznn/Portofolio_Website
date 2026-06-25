import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    title: 'Enterprise RAG Customer Support',
    category: 'NLP & LLM',
    tech: 'LangChain, FastAPI, Supabase',
    link: 'https://huggingface.co/spaces/adityaulil/Enterprice_RAG_Assistant',
    image: '/Enterprise RAG Customer Support.png',
    description: 'Asisten virtual pintar untuk customer service yang bisa menjawab pertanyaan secara otomatis berdasarkan dokumen internal perusahaan.'
  },
  {
    title: 'Tourism Sentiment Analyzer',
    category: 'Natural Language Processing',
    tech: 'IndoBERT, FastAPI, Streamlit',
    link: 'https://sentimentsearchkarimunjawa.streamlit.app/',
    image: '/Tourism Sentiment Analyzer.png',
    description: 'Aplikasi yang menganalisis opini wisatawan secara otomatis dari ulasan teks untuk mengetahui kepuasan pelanggan.'
  },
  {
    title: 'Multivariate Gold Price Forecaster',
    category: 'Time Series & Deep Learning',
    tech: 'LSTM, Pandas, Streamlit',
    link: 'https://multivariategoldforecasting.streamlit.app/',
    image: '/Multivariate Gold Price Forecaster.png',
    description: 'Sistem kecerdasan buatan untuk memprediksi pergerakan harga emas di masa depan berdasarkan berbagai faktor data historis.'
  },
  {
    title: 'TrainPulse HR Analytics Platform',
    category: 'Machine Learning',
    tech: 'Random Forest, Scikit-Learn',
    link: 'https://trainpulse.streamlit.app/',
    image: '/TrainPulse HR Analytics Platform.png',
    description: 'Platform analisis data karyawan untuk menemukan pola dan tren SDM, membantu perusahaan mengambil keputusan yang lebih baik.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const Projects = () => {
  return (
    <section className="projects page-section container">
      <motion.div 
        className="projects-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="projects-header" variants={itemVariants}>
          <h2 className="section-title">
            <span className="text-accent">Selected</span> Works
          </h2>
        </motion.div>

        <motion.div className="projects-grid" variants={containerVariants}>
          {projects.map((project, index) => (
            <motion.div key={index} className="project-card glass-panel" variants={itemVariants} whileHover={{ y: -10 }}>
              <a href={project.link} className="project-image-link">
                <div 
                  className="project-image-wrapper"
                >
                  <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="project-overlay">
                    <span className="view-project-btn">View Project <ArrowUpRight size={20}/></span>
                  </div>
                </div>
              </a>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description" style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem', lineHeight: '1.5' }}>
                  {project.description}
                </p>
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <span className="project-tech text-accent">{project.tech}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
