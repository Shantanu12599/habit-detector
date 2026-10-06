import './App.css'
import FeatureCard from './components/FeatureCard'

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
          <FeatureCard
            title="Track Daily Habits"
            description="Record your habits every day."
          />

          <FeatureCard
            title="Build Streaks"
            description="Stay consistent and grow your streak."
          />

          <FeatureCard
            title="Monitor Progress"
            description="See how much you improve over time."
          />
        </div>
      </div>
    </>
  )
}

export default App