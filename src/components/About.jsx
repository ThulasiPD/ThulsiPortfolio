import { CAPABILITIES, PROFILE } from '../data/portfolioData'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">Summary &amp; Skills</span>
            <h2 className="section-title">
              Engineering across <em>data, logic &amp; UI</em>
            </h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal>
            <div className="about-copy">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <div className="capabilities-grid">
            {CAPABILITIES.map((capability, idx) => (
              <Reveal key={capability.group} delay={idx * 80}>
                <div className="capability-card">
                  <h3>{capability.group}</h3>
                  <p>{capability.description}</p>
                  <ul className="tag-list">
                    {capability.items.map((item) => (
                      <li key={item} className="tag-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
