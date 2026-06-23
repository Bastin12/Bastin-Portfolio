import React, { useState } from 'react'
import githubIcon from '../assets/icons/github.svg'
import linkedinIcon from '../assets/icons/linkedin.svg'
import emailIcon from '../assets/icons/email.svg'
import './Contact.css'

const socials = [
  { icon: githubIcon, label: 'GitHub', href: 'https://github.com/Bastin12', handle: '@Bastin12' },
  { icon: linkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/bastin1205/', handle: 'bastin1205' },
  { icon: emailIcon, label: 'Email', href: 'mailto:jdbastinms@gmail.com', handle: 'jdbastinms@gmail.com' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setStatus('error')
      return
    }
    setStatus('sending')
    // Simulate send (replace with real API)
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="contact section">
      {/* Background blob */}
      <div className="contact__blob" />

      <div className="container">
        <div className="contact__header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">
            Let's <span>Work Together</span>
          </h2>
          <p className="contact__subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="contact__inner">
          {/* Left: info */}
          <div className="contact__info">
            <div className="contact__info-card">
              <h3 className="contact__info-title">Let's talk</h3>
              <p className="contact__info-body">
                I'm currently open to freelance opportunities and full-time roles.
                Whether you have a question or just want to say hi — my inbox is always open!
              </p>

              <div className="contact__socials">
                {socials.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="contact__social">
                    <div className="contact__social-icon">
                      <img src={s.icon} alt={s.label} />
                    </div>
                    <div>
                      <div className="contact__social-label">{s.label}</div>
                      <div className="contact__social-handle">{s.handle}</div>
                    </div>
                    <svg className="contact__social-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="contact__form-col">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__form-row">
                <div className="form-field">
                  <label className="form-label">Your Name</label>
                  <input
                    className="form-input"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Email Address</label>
                  <input
                    className="form-input"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label className="form-label">Message</label>
                <textarea
                  className="form-input form-textarea"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                />
              </div>

              {status === 'error' && (
                <div className="form-alert form-alert--error">
                  Please fill in all fields before submitting.
                </div>
              )}
              {status === 'success' && (
                <div className="form-alert form-alert--success">
                  ✅ Message sent! I'll get back to you soon.
                </div>
              )}

              <button
                type="submit"
                className="btn btn--primary contact__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <span className="contact__spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
