import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="landing-page">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot"></span>
            YOUR NEXT CHAPTER STARTS HERE
          </div>

          <h1 className="hero-title">
            Build habits.
            <br />
            <span>Become unstoppable.</span>
          </h1>

          <p className="hero-description">
            Your dream life isn't built overnight. Track your
            routines, protect your streaks, and turn tiny daily
            actions into extraordinary results.
          </p>

          <div className="hero-actions">
            <Link to="/login" className="hero-primary-btn">
              Start your journey <span>↗</span>
            </Link>

            <Link to="/features" className="hero-secondary-btn">
              Explore features <span>→</span>
            </Link>
          </div>

          <div className="hero-trust">
            <span className="trust-icon">✓</span>
            Made for consistency
            <span className="trust-dot">·</span>
            <span className="trust-icon">✓</span>
            Progress you can see
          </div>

          <div className="hero-mini-stats">
            <div>
              <strong>01<span>.</span></strong>
              <p>Start small</p>
            </div>
            <div>
              <strong>02<span>.</span></strong>
              <p>Stay consistent</p>
            </div>
            <div>
              <strong>03<span>.</span></strong>
              <p>Level up</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow"></div>

          <div className="floating-note floating-note-top">
            <span>✦</span>
            Small wins matter
          </div>

          <div className="preview-card">
            <div className="preview-header">
              <div>
                <span className="preview-eyebrow">
                  YOUR PERSONAL SPACE
                </span>
                <h3>Daily overview <span>✳</span></h3>
              </div>

              <span className="preview-date">THIS WEEK ↗</span>
            </div>

            <div className="preview-welcome">
              <div>
                <span>KEEP SHOWING UP</span>
                <h2>You're making progress.</h2>
                <p>Every checkmark counts.</p>
              </div>
              <div className="welcome-emoji">🚀</div>
            </div>

            <div className="preview-stats">
              <div className="preview-completion">
                <span className="preview-stat-label">
                  Today's completion
                </span>
                <strong>80<span>%</span></strong>
                <span className="preview-positive">
                  ↗ You're on a roll!
                </span>
              </div>

              <div className="preview-donut">
                <div className="preview-donut-inner">
                  <span>✦</span>
                  <strong>4/5</strong>
                  <small>habits done</small>
                </div>
              </div>
            </div>

            <div className="preview-divider"></div>

            <div className="preview-habits-heading">
              <h4>Your daily quests <span>⚡</span></h4>
              <span>4 OF 5</span>
            </div>

            <div className="preview-habit">
              <span className="preview-habit-icon purple">📚</span>
              <div className="preview-habit-info">
                <strong>Read 20 minutes</strong>
                <span>Feed your curiosity</span>
              </div>
              <span className="preview-check">✓</span>
            </div>

            <div className="preview-habit">
              <span className="preview-habit-icon blue">💧</span>
              <div className="preview-habit-info">
                <strong>Drink more water</strong>
                <span>Energy starts within</span>
              </div>
              <span className="preview-check">✓</span>
            </div>

            <div className="preview-habit">
              <span className="preview-habit-icon orange">🏃</span>
              <div className="preview-habit-info">
                <strong>Morning movement</strong>
                <span>Get your body going</span>
              </div>
              <span className="preview-pending">○</span>
            </div>

            <div className="preview-streak">
              <span className="streak-fire">🔥</span>
              <div>
                <strong>7-day streak!</strong>
                <span>You're building something real.</span>
              </div>
              <span className="streak-arrow">↗</span>
            </div>
          </div>

          <div className="floating-note floating-note-bottom">
            <span>🟢</span>
            One percent better
          </div>
        </div>
      </section>

      <section className="landing-benefits">
        <div className="benefit-item">
          <span className="benefit-icon">🎯</span>
          <div>
            <h3>Find your focus</h3>
            <p>Make every day intentional.</p>
          </div>
          <span className="benefit-arrow">↗</span>
        </div>

        <div className="benefit-item">
          <span className="benefit-icon">🔥</span>
          <div>
            <h3>Protect your streak</h3>
            <p>Consistency beats motivation.</p>
          </div>
          <span className="benefit-arrow">↗</span>
        </div>

        <div className="benefit-item">
          <span className="benefit-icon">📊</span>
          <div>
            <h3>Watch yourself grow</h3>
            <p>Your progress, made visible.</p>
          </div>
          <span className="benefit-arrow">↗</span>
        </div>
      </section>

      <section className="landing-bottom-cta">
        <span className="cta-eyebrow">
          <span className="status-dot"></span>
          THE BEST TIME TO START IS NOW
        </span>
        <h2>
          Your future self
          <br />
          <span>will thank you.</span>
        </h2>
        <p>
          Forget perfection. Show up today, and let the little
          things add up to something incredible.
        </p>
        <Link to="/login" className="hero-primary-btn">
          Build your first habit <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default Home;