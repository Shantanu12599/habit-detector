import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home">
      <h1>Build Better Habits Every Day</h1>

      <p>
        Habit Detector helps you track habits,
        maintain streaks, and achieve your goals consistently.
      </p>

      <Link to="/features">
        <button>Get Started</button>
      </Link>
    </div>
  )
}

export default Home

