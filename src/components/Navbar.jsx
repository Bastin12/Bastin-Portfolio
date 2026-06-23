import React, { useState } from 'react'
import bastinImg from '../assets/icons/bastin.jpeg'
import './Navbar.css'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (section) => {
    setMenuOpen(false)
    if (section === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(section.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Brand */}
        <button className="navbar__brand" onClick={() => scrollTo('Home')}>
          <img src={bastinImg} alt="Bastin" className="navbar__avatar" />
          <div className="navbar__brand-text">
            <span className="navbar__name">Bastin</span>
            <span className="navbar__role">Aspiring ML Engineer</span>
          </div>
        </button>

        {/* Desktop nav */}
        <ul className="navbar__links">
          {links.map(link => (
            <li key={link}>
              <button onClick={() => scrollTo(link)} className="navbar__link">
                {link}
              </button>
            </li>
          ))}
          {/* <li>
            <a
              href="mailto:jdbastinms@gmail.com"
              className="navbar__cta"
            >
              Contact
            </a>
          </li> */}
        </ul>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`navbar__drawer${menuOpen ? ' open' : ''}`}>
        {links.map(link => (
          <button key={link} onClick={() => scrollTo(link)} className="drawer__link">
            {link}
          </button>
        ))}
        <a href="mailto:jdbastinms@gmail.com" className="navbar__cta drawer__cta">
          Hire me
        </a>
      </div>
    </nav>
  )
}
