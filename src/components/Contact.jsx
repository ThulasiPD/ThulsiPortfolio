import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Phone, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { Reveal } from './Reveal'

const INITIAL_FORM = { name: '', email: '', message: '' }

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState(INITIAL_FORM)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email address, and a brief message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">Contact</span>
            <h2 className="section-title">
              Let&apos;s connect &amp; <em>collaborate</em>
            </h2>
            <p className="section-subtitle">
              Seeking software engineering internships, graduate developer roles, and collaborative
              AI or full-stack builds.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <div className="contact-card">
              <h3 style={{ marginTop: 0, marginBottom: '0.4rem' }}>Direct Channels</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Reach out directly by email or phone, or explore my repositories and profile.
              </p>

              <div className="email-box">
                <span className="email-address">{PROFILE.email}</span>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 0.9rem', fontSize: '0.82rem' }}
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="social-list">
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="social-link">
                  <div>
                    <div style={{ fontWeight: 600 }}>Phone</div>
                    <div className="social-handle">{PROFILE.phone}</div>
                  </div>
                  <Phone size={17} style={{ color: 'var(--accent)' }} />
                </a>

                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                  >
                    <div>
                      <div style={{ fontWeight: 600 }}>{social.label}</div>
                      <div className="social-handle">{social.handle}</div>
                    </div>
                    <ArrowUpRight size={17} style={{ color: 'var(--accent)' }} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="contact-card">
              <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Send a Note</h3>
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Share a role, project idea, or question..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                {submitted && (
                  <p className="form-status" role="status">
                    Opening your email client with a pre-filled message to {PROFILE.email}.
                  </p>
                )}

                <div>
                  <button type="submit" className="btn btn-primary">
                    <Send size={15} />
                    <span>Compose Email</span>
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
