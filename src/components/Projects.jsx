import { useMemo, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData'
import { Reveal } from './Reveal'
import { ProjectModal } from './ProjectModal'

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">Selected Projects</span>
            <h2 className="section-title">
              Software built for <em>real-world impact</em>
            </h2>
            <p className="section-subtitle">
              Projects spanning AI/NLP document ranking, full-stack Java web bookings, gamified
              student learning, and Python desktop automation. Click any card for full details.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <article
                className="project-card"
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${project.title}`}
                onClick={() => setActiveProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActiveProject(project)
                  }
                }}
              >
                <div>
                  <div className="project-top">
                    <span>
                      {project.index} · {project.badge}
                    </span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <h3 className="project-title">
                    {project.title}
                  </h3>
                  <p className="project-subtitle-line">{project.subtitle}</p>
                  <p className="project-tagline">{project.tagline}</p>
                </div>

                <div>
                  <ul className="tag-list" style={{ marginBottom: '1.25rem' }}>
                    {project.stack.map((tech) => (
                      <li key={tech} className="tag-item">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-footer">
                    <span className="project-cta">
                      <span>View Project Details</span>
                      <ArrowUpRight size={16} />
                    </span>

                    {project.repoUrl && (
                      <div className="project-links" onClick={(event) => event.stopPropagation()}>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link-icon"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <Github size={16} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
