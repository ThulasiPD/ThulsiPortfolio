import { ArrowDownRight, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <Reveal>
            <div className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="hero-title">
              {PROFILE.headlineLead} <em>{PROFILE.headlineAccent}</em> {PROFILE.headlineTail}
            </h1>

            <p className="hero-copy">
              {PROFILE.name} · {PROFILE.role} in {PROFILE.location}. {PROFILE.summary}
            </p>

            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                <span>Explore Projects</span>
                <ArrowDownRight size={17} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={16} />
                <span>Contact Me</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <figure className="hero-portrait-card">
              <div className="hero-portrait-frame">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="hero-portrait-img"
                  loading="eager"
                />
              </div>
              <figcaption className="hero-portrait-caption">
                <div>
                  <div className="portrait-name">{PROFILE.name}</div>
                  <div className="portrait-meta">Presidency University · Bengaluru</div>
                </div>
                <span className="portrait-tag">B.Tech &apos;27</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="hero-metrics" aria-label="Key highlights">
            {PROFILE.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="metric-value">{metric.value}</div>
                <div className="metric-label">{metric.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
