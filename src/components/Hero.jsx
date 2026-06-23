import React from 'react'
import githubIcon from '../assets/icons/github.svg'
import linkedinIcon from '../assets/icons/linkedin.svg'
import emailIcon from '../assets/icons/email.svg'
import bgImage from '../assets/icons/bg1.webp'
import bastinImg from '../assets/icons/bastin.jpeg'
import './Hero.css'

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      {/* Background blobs */}
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />

      <div className="hero__inner">
        {/* Left: Text content */}
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__dot" />
            Available for work
          </div>

          <h1 className="hero__heading">
            Hi, I'm <span className="hero__name">Bastin</span>
            <br />
            <span className="hero__role-text">Aspiring ML Engineer</span>
          </h1>

          <p className="hero__desc">
            M.Sc. Data Science student with hands-on experience in Python, Machine
            Learning, NLP, and Predictive Modeling. I build data-driven solutions —
            from sentiment analysis systems to healthcare risk models — using
            Scikit-learn, Pandas, and NumPy.
          </p>

          <div className="hero__actions">
            <button className="btn btn--primary" onClick={scrollToContact}>
              Get in touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <a href="#projects" className="btn btn--ghost" onClick={e => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              View Projects
            </a>
          </div>

          {/* Social */}
          <div className="hero__socials">
            <a href="https://github.com/Bastin12" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
              <img src={githubIcon} alt="GitHub" />
            </a>
            <a href="https://www.linkedin.com/in/bastin1205/" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
              <img src={linkedinIcon} alt="LinkedIn" />
            </a>
            <a href="mailto:jdbastinms@gmail.com" className="social-btn" aria-label="Email">
              <img src={emailIcon} alt="Email" />
            </a>
            <div className="hero__divider" />
            <span className="hero__social-label">Follow me</span>
          </div>
        </div>

        {/* Right: Image */}
        <div className="hero__image-wrap">
          <div className="hero__image-ring" />
          <div className="hero__image-ring hero__image-ring--2" />
          <img src={bgImage} alt="Bastin Walter" className="hero__photo" />

          {/* Floating badge */}
          <div className="hero__badge">
            <img src={bastinImg} alt="Bastin" className="hero__badge-avatar" />
            <div>
              <div className="hero__badge-name">Bastin Walter</div>
              <div className="hero__badge-status">
                <span className="hero__badge-dot" />
                Open to opportunities
              </div>
            </div>
          </div>

          {/* Stats pill */}
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>4</strong>
              <span>Projects</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <strong>3</strong>
              <span>Certifications</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <strong>10+</strong>
              <span>Skills</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-hint">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
