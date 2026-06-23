import React, { useState } from 'react'
import githubIcon from '../assets/icons/github.svg'
import './Projects.css'

const projects = [
  {
    title: 'Book Review Sentiment Analysis',
    category: 'Data Science',
    description: 'An NLP and machine learning system that classifies book reviews as positive or negative. Applied tokenization, stopword removal, punctuation cleaning, and stemming, then transformed text using TF-IDF vectorization. Evaluated models on accuracy, precision, recall, and F1-score, with a prediction pipeline for new reviews.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'NLTK', 'TF-IDF'],
    gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
    github: 'https://github.com/Bastin12/Sentiment-Analysis',
    live: 'https://sentiment-analysis-20at.onrender.com',
    emoji: '📖',
  },
  {
    title: 'Diabetes Prediction',
    category: 'Data Science',
    description: 'A machine learning model that predicts diabetes risk from clinical and demographic data. Used EDA, feature encoding, and visualization to surface significant patterns, then implemented a logistic regression model with a real-time prediction function based on patient inputs.',
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
    github: 'https://github.com/Bastin12/Diabetes-Prediction-using-Machine-Learning',
    live: 'https://github.com/Bastin12/Diabetes-Prediction-using-Machine-Learning',
    emoji: '🩺',
  },
  {
    title: 'Swivel Technologies',
    category: 'Full Stack',
    description: 'A full-stack corporate website for a technology solutions company. Designed responsive interfaces and reusable components with dynamic navigation, and integrated backend APIs for content management and real-time data handling.',
    tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'REST API'],
    gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
    github: 'https://github.com/swivelit/technologies_website/tree/swivel_technologies',
    live: 'https://github.com/swivelit/technologies_website/tree/swivel_technologies',
    emoji: '🏢',
  },
  {
    title: 'Swivel Academy',
    category: 'Full Stack',
    description: 'A full-stack educational management platform streamlining academic and student operations. Built responsive frontend interfaces and integrated backend APIs for attendance management, data processing, and user interactions, with dynamic forms and dashboard components.',
    tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'REST API'],
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    github: 'https://github.com/swivelit/swivelnqt/tree/master',
    live: 'https://github.com/swivelit/swivelnqt/tree/master',
    emoji: '🎓',
  },
  {
    title: 'SchoolHub',
    category: 'Full Stack',
    description: 'A full-stack school management system developed to streamline student, teacher, and academic administration processes. Implemented role-based modules for attendance tracking, student record management, and academic operations, with responsive user interfaces and RESTful API integration for efficient data management.',
    tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'REST API', 'Express.js', 'Node.js', 'MongoDB'],
    gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
    github: 'https://github.com/Bastin12/Schoolhub-MangoDB',
    live: 'https://schoolhub-frontend.onrender.com',
    emoji: '🏫',
  },
]

const filters = ['All', 'Data Science', 'Full Stack']

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active)

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="projects__header">
          <span className="section-label">My Work</span>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <p className="projects__subtitle">
            A selection of projects I've built — from web apps to data science
          </p>
        </div>

        {/* Filter tabs */}
        <div className="projects__filters">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn${active === f ? ' active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects__grid">
          {filtered.map(project => (
            <div key={project.title} className="project-card">
              {/* Card top banner */}
              <div className="project-card__banner" style={{ background: project.gradient }}>
                <span className="project-card__emoji">{project.emoji}</span>
                <span className="project-card__category">{project.category}</span>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tags">
                  {project.tags.map(t => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn--secondary"
                  >
                    <img src={githubIcon} alt="GitHub" className="project-btn__icon" />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn--primary"
                  >
                    Live Demo
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="projects__cta">
          <p className="projects__cta-text">Want to see more of my work?</p>
          <a
            href="https://github.com/Bastin12"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost"
          >
            <img src={githubIcon} alt="GitHub" style={{ width: 18, filter: 'invert(0.7)' }} />
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  )
}
