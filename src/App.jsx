import './App.css'

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>Habit Detector</h2>

        <div className="nav-links">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Login</a>
        </div>
      </nav>

      <div className="container">
        <h1>Habit Detector</h1>

        <p>
          Track your habits, build consistency,
          and become the best version of yourself.
        </p>

        <button>Get Started</button>
        <div className="features">
  <div className="feature-card">
    <h3>Track Daily Habits</h3>
    <p>Record your habits every day.</p>
  </div>

  <div className="feature-card">
    <h3>Build Streaks</h3>
    <p>Stay consistent and grow your streak.</p>
  </div>

  <div className="feature-card">
    <h3>Monitor Progress</h3>
    <p>See how much you improve over time.</p>
  </div>
</div>
      </div>
    </>
  )
}

export default App