
import { NavLink } from 'react-router-dom'

function DashboardSidebar() {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">H</div>

        <div>
          <h2>Habit Detector</h2>
          <span>PERSONAL WORKSPACE</span>
        </div>
      </div>

      <p className="sidebar-section-label">WORKSPACE</p>

      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <span className="sidebar-icon">▦</span>
          <span>Overview</span>
        </NavLink>

        <a className="sidebar-link" href="#my-habits">
          <span className="sidebar-icon">✓</span>
          <span>My Habits</span>
        </a>

        <a className="sidebar-link" href="#weekly-analytics">
          <span className="sidebar-icon">◷</span>
          <span>Analytics</span>
        </a>

        <a className="sidebar-link" href="#monthly-progress">
          <span className="sidebar-icon">↗</span>
          <span>Progress Trends</span>
        </a>

        
        <a className="sidebar-link" href="#weekly-goal">
           <span className="sidebar-icon">🎯</span>
           <span>Weekly Goals</span>
        </a>

      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <span className="sidebar-tip-icon">✦</span>
          <h3>Stay consistent</h3>
          <p>Small steps every day create lasting change.</p>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-avatar">H</div>
          <div>
            <strong>My Workspace</strong>
            <span>Habit Builder</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default DashboardSidebar
