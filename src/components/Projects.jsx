import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    title: 'DermaScanAI',
    category: 'Computer Vision & Deep Learning',
    tech: 'CNN, Gradio, HuggingFace',
    link: 'https://huggingface.co/spaces/adityaulil/DermaScan_AI',
    image: '/DermaScanAI.png',
    description: 'Aplikasi pendeteksi penyakit kulit secara otomatis menggunakan kecerdasan buatan berbasis penglihatan komputer.'
  },
  {
    title: 'Churn Analytics Dashboard',
    category: 'Data Analytics & Machine Learning',
    tech: 'Scikit-Learn, Pandas, Streamlit',
    link: 'https://churn-analytic.streamlit.app/',
    image: '/Churn_Analytics.png',
    description: 'Dasbor interaktif untuk memprediksi pelanggan yang berpotensi berhenti berlangganan (churn) beserta analisis faktor penyebabnya.'
  },
  {
    title: 'DexAssistant Chatbot',
    category: 'Conversational AI',
    tech: 'LLM, React, Vercel',
    link: 'https://chat-bot-dax-assistant.vercel.app/',
    image: '/Chatbot_DexAssistant.png',
    description: 'Asisten chatbot cerdas yang dirancang khusus untuk berinteraksi dan membantu pengguna secara natural layaknya asisten virtual.'
  },
  {
    title: 'Root Finding BEP',
    category: 'Numerical Methods',
    tech: 'Python, Streamlit, Math',
    link: 'https://root-finding-bep.streamlit.app/',
    image: '/Root_Finding_BEP.png',
    description: 'Aplikasi interaktif untuk menghitung Titik Impas (Break Even Point) menggunakan metode pencarian akar matematika.'
  },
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
