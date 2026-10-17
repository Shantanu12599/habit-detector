
import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="landing-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">
            ✨ YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            Small Habits.
            <br />
            <span>Big Changes.</span>
          </h1>

          <p className="hero-description">
            Build consistency, track your daily routines,
            and turn the person you want to be into the
            person you become.
          </p>

          <div className="hero-actions">
            <Link to="/dashboard" className="hero-primary-btn">
              Get Started <span>→</span>
            </Link>

            <Link to="/features" className="hero-secondary-btn">
              Explore Features
            </Link>
          </div>

          <div className="hero-trust">
            <span className="trust-icon">✓</span>
            Simple daily tracking
            <span className="trust-dot">·</span>
            Visual progress
            <span className="trust-dot">·</span>
            Better routines
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow"></div>

          <div className="preview-card">
            <div className="preview-header">
              <div>
                <span className="preview-eyebrow">
                  YOUR OVERVIEW
                </span>
                <h3>Daily Progress</h3>
              </div>

              <span className="preview-date">THIS WEEK</span>
            </div>

            <div className="preview-stats">
              <div>
                <span className="preview-stat-label">
                  Completed
                </span>
                <strong>4 <small>/ 5</small></strong>
                <span className="preview-positive">
                  Great progress!
                </span>
              </div>

              <div className="preview-donut">
                <div className="preview-donut-inner">
                  <strong>80%</strong>
                  <span>complete</span>
                </div>
              </div>
            </div>

            <div className="preview-divider"></div>

            <div className="preview-habits-heading">
              <h4>Today's habits</h4>
              <span>4 of 5 done</span>
            </div>

            <div className="preview-habit">
              <span className="preview-habit-icon purple">📚</span>
              <div className="preview-habit-info">
                <strong>Read 20 minutes</strong>
                <span>Build your knowledge</span>
              </div>
              <span className="preview-check">✓</span>
            </div>

            <div className="preview-habit">
              <span className="preview-habit-icon blue">💧</span>
              <div className="preview-habit-info">
                <strong>Drink more water</strong>
                <span>Take care of yourself</span>
              </div>
              <span className="preview-check">✓</span>
            </div>

            <div className="preview-habit">
              <span className="preview-habit-icon orange">🏃</span>
              <div className="preview-habit-info">
                <strong>Morning exercise</strong>
                <span>Move a little every day</span>
              </div>
              <span className="preview-pending">○</span>
            </div>

            <div className="preview-streak">
              <span className="streak-fire">🔥</span>
              <div>
                <strong>7-day streak!</strong>
                <span>Consistency is your superpower.</span>
              </div>
              <span className="streak-arrow">↗</span>
            </div>
          </div>

          <div className="floating-note floating-note-top">
            <span>✦</span>
            One day at a time
          </div>

          <div className="floating-note floating-note-bottom">
            <span>📈</span>
            Progress, not perfection
          </div>
        </div>
      </section>

      <section className="landing-benefits">
        <div className="benefit-item">
          <span className="benefit-icon">🎯</span>
          <div>
            <h3>Stay focused</h3>
            <p>Know what matters each day.</p>
          </div>
        </div>

        <div className="benefit-item">
          <span className="benefit-icon">🔥</span>
          <div>
            <h3>Build consistency</h3>
            <p>Turn small actions into routines.</p>
          </div>
        </div>

        <div className="benefit-item">
          <span className="benefit-icon">📊</span>
          <div>
            <h3>See your growth</h3>
            <p>Celebrate every step forward.</p>
          </div>
        </div>
      </section>

      <section className="landing-bottom-cta">
        <span>YOUR NEXT CHAPTER STARTS TODAY</span>
        <h2>Become a little better, every day.</h2>
        <p>Your goals are built from the things you do consistently.</p>
        <Link to="/dashboard" className="hero-primary-btn">
          Start Building Habits →
        </Link>
      </section>
    </main>
  );
}

export default Home;

