import { Award, GraduationCap } from 'lucide-react'
import { CERTIFICATIONS_AND_ACHIEVEMENTS, EDUCATION } from '../data/portfolioData'
import { Reveal } from './Reveal'

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">Background</span>
            <h2 className="section-title">
              Education, certifications &amp; <em>leadership</em>
            </h2>
          </div>
        </Reveal>

        <div className="credentials-grid">
          <Reveal>
            <div className="credential-column">
              <div className="credential-heading">
                <GraduationCap size={18} style={{ color: 'var(--accent)' }} />
                <h3>Education</h3>
              </div>
              <div className="timeline">
                {EDUCATION.map((item) => (
                  <article key={item.institution} className="credential-card">
                    <div className="timeline-period">{item.period}</div>
                    <h4 className="credential-title">{item.degree}</h4>
                    <p className="credential-sub">{item.institution}</p>
                    <span className="tag-item" style={{ display: 'inline-block', marginTop: '0.65rem' }}>
                      {item.score}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="credential-column">
              <div className="credential-heading">
                <Award size={18} style={{ color: 'var(--accent)' }} />
                <h3>Certifications &amp; Achievements</h3>
              </div>
              <div className="timeline">
                {CERTIFICATIONS_AND_ACHIEVEMENTS.map((cert) => (
                  <article key={cert.title} className="credential-card">
                    <div className="timeline-period">{cert.issuer}</div>
                    <h4 className="credential-title">{cert.title}</h4>
                    <p className="credential-sub">{cert.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
