import React from 'react'
import bastinImg from '../assets/icons/bastin.jpeg'
import './About.css'

const highlights = [
  { icon: '🎓', label: 'Education', value: 'M.Sc. Data Science' },
  { icon: '🤖', label: 'Focus', value: 'Machine Learning & NLP' },
  { icon: '📍', label: 'Location', value: 'Tamil Nadu, India' },
  { icon: '🌐', label: 'Languages', value: 'Tamil, English' },
]

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about__inner">
          {/* Image side */}
          <div className="about__image-col">
            <div className="about__img-wrap">
              <img src={bastinImg} alt="Bastin Walter" className="about__img" />
              <div className="about__img-backdrop" />
            </div>

            {/* Education card */}
            <div className="about__exp-card">
              <div className="about__exp-num">M.Sc.</div>
              <div className="about__exp-label">Data Science<br />2024 – 2026</div>
            </div>
          </div>

          {/* Text side */}
          <div className="about__text-col">
            <span className="section-label">About Me</span>
            <h2 className="section-title">
              Solving real-world problems<br />
              <span>through AI and data</span>
            </h2>

            <p className="about__bio">
              I'm <strong>Bastin Walter</strong>, an aspiring Machine Learning Engineer and
              M.Sc. Data Science student from Tamil Nadu, India. I have hands-on experience
              in Python, Machine Learning, NLP, and Predictive Modeling — skilled in data
              preprocessing, feature engineering, and model development using Scikit-learn,
              Pandas, and NumPy.
            </p>
            <p className="about__bio">
              I've built projects in healthcare analytics and natural language processing,
              including sentiment analysis systems, and I'm passionate about continuously
              learning modern ML technologies to turn data into real, usable solutions.
            </p>

            {/* Highlight grid */}
            <div className="about__highlights">
              {highlights.map(h => (
                <div key={h.label} className="about__highlight">
                  <span className="about__highlight-icon">{h.icon}</span>
                  <div>
                    <div className="about__highlight-label">{h.label}</div>
                    <div className="about__highlight-value">{h.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="about__actions">
              <a
                href="/resume.pdf"
                download
                className="btn btn--primary"
              >
                Download Resume
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
              </a>
              <button
                className="btn btn--ghost"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's Talk
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
