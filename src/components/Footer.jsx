import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}. Crafted with React &amp; Vite.
        </span>
        <a href="#top" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <span>Back to top</span>
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  )
}
