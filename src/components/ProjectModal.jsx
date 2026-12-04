import { useEffect } from 'react'
import { ArrowUpRight, Github, X } from 'lucide-react'

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="section-kicker">
              {project.index} / {project.category} · {project.badge}
            </div>
            <h3 id="modal-project-title" className="project-title">
              {project.title} — {project.subtitle}
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close project details">
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{project.summary}</p>

        <div className="modal-section">
          <h4>Key Highlights &amp; Outcomes</h4>
          <ul className="impact-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Technologies Used</h4>
          <ul className="tag-list">
            {project.stack.map((tech) => (
              <li key={tech} className="tag-item">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="hero-actions" style={{ marginTop: '1.75rem', marginBottom: 0 }}>
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                <Github size={16} />
                <span>View on GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <span>Live Preview</span>
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
