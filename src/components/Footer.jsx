import React from 'react'
import githubIcon from '../assets/icons/github.svg'
import linkedinIcon from '../assets/icons/linkedin.svg'
import emailIcon from '../assets/icons/email.svg'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">Bastin Walter</span>
          <span className="footer__tagline">Aspiring ML Engineer · Data Science Student</span>
        </div>

        <div className="footer__nav">
          {['Home','About','Skills','Projects','Contact'].map(item => (
            <button
              key={item}
              className="footer__link"
              onClick={() => {
                if (item === 'Home') window.scrollTo({ top: 0, behavior: 'smooth' })
                else document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="footer__socials">
          <a href="https://github.com/Bastin12" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
            <img src={githubIcon} alt="GitHub" />
          </a>
          <a href="https://www.linkedin.com/in/bastin1205/" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
            <img src={linkedinIcon} alt="LinkedIn" />
          </a>
          <a href="mailto:jdbastinms@gmail.com" className="social-btn" aria-label="Email">
            <img src={emailIcon} alt="Email" />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p className="footer__copy">
            © {year} Bastin Walter. Crafted with ❤️ using React &amp; Vite.
          </p>
        </div>
      </div>
    </footer>
  )
}
