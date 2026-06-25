import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const skillCategories = [
  {
    id: '01',
    title: 'Programming & Data Processing',
    description: 'Python, SQL, Pandas, NumPy',
  },
  {
    id: '02',
    title: 'Data Analytics & BI',
    description: 'Exploratory Data Analysis, Data Visualization, Statistical Analysis',
  },
  {
    id: '03',
    title: 'Artificial Intelligence',
    description: 'Machine Learning, Deep Learning, Computer Vision, Natural Language Processing',
  },
  {
    id: '04',
    title: 'Tools & Deployment',
    description: 'Streamlit, Vercel, Hugging Face, FastAPI, Docker, Git, GitHub, Jupyter Notebook, Google Colab',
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
  hidden: { x: -30, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const Skills = () => {
  return (
    <section className="skills page-section container">
      <motion.div 
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="skills-header" variants={itemVariants}>
          <h2 className="section-title">
            <span className="text-accent">Technical</span> Skills
          </h2>
          <p className="section-subtitle text-light">
            Keahlian teknis yang saya miliki untuk menyelesaikan masalah data kompleks 
            dan membangun solusi cerdas.
          </p>
        </motion.div>

        <motion.div className="skills-list" variants={containerVariants}>
          {skillCategories.map((skill) => (
            <motion.div key={skill.id} className="skill-item glass-panel" variants={itemVariants} whileHover={{ scale: 1.02, x: 10 }}>
              <span className="skill-number text-accent">{skill.id}</span>
              <div className="skill-content">
                <h3 className="skill-title">{skill.title}</h3>
                <p className="skill-description">{skill.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
