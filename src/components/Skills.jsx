import React, { useEffect, useRef, useState } from 'react'
import './Skills.css'

const skillCategories = [
  {
    category: 'Programming Languages',
    icon: '💻',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'SQL', level: 75 },
      { name: 'JavaScript', level: 70 },
      { name: 'HTML & CSS', level: 80 },
    ]
  },
  {
    category: 'Machine Learning',
    icon: '🤖',
    skills: [
      { name: 'Classification & Regression', level: 80 },
      { name: 'Feature Engineering', level: 78 },
      { name: 'Model Evaluation', level: 78 },
      { name: 'Clustering', level: 70 },
    ]
  },
  {
    category: 'NLP',
    icon: '🧠',
    skills: [
      { name: 'Text Preprocessing & Tokenization', level: 82 },
      { name: 'TF-IDF', level: 80 },
      { name: 'NLTK', level: 78 },
      { name: 'Stemming & Lemmatization', level: 75 },
    ]
  },
  {
    category: 'Libraries',
    icon: '📦',
    skills: [
      { name: 'Pandas & NumPy', level: 85 },
      { name: 'Scikit-learn', level: 80 },
      { name: 'Matplotlib & Seaborn', level: 78 },
      { name: 'React.js', level: 70 },
    ]
  },
]

const techStack = [
  'Python', 'SQL', 'JavaScript', 'React.js', 'Scikit-learn', 'Pandas',
  'NumPy', 'NLTK', 'Power BI', 'Git', 'GitHub', 'Jupyter Notebook'
]

function SkillBar({ name, level, animate }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__level">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{ width: animate ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [animate, setAnimate] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills section" ref={sectionRef}>
      <div className="container">
        <div className="skills__header">
          <span className="section-label">What I Know</span>
          <h2 className="section-title">
            My <span>Skills &amp; Expertise</span>
          </h2>
          <p className="skills__subtitle">
            Technologies and concepts I've applied through coursework and projects
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map(cat => (
            <div key={cat.category} className="skills__card">
              <div className="skills__card-header">
                <span className="skills__cat-icon">{cat.icon}</span>
                <h3 className="skills__cat-title">{cat.category}</h3>
              </div>
              <div className="skills__bars">
                {cat.skills.map(s => (
                  <SkillBar key={s.name} {...s} animate={animate} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech pill cloud */}
        <div className="tech-cloud">
          <p className="tech-cloud__label">Also familiar with</p>
          <div className="tech-cloud__pills">
            {techStack.map(t => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
