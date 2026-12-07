
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-brand">
        <Link to="/" className="site-footer-logo">
          Habit Detector<span>.</span>
        </Link>

        <p>Small steps. Powerful changes.</p>
      </div>

      <div className="site-footer-links">
        <Link to="/">Home</Link>
        <Link to="/features">Features</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Service</Link>
      </div>

      <div className="site-footer-copyright">
        © {new Date().getFullYear()} Habit Detector.
        All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
