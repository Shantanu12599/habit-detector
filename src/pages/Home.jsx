
import { Link } from 'react-router-dom'
function Home() {
  return (
    <div className="home">

      <h1>Habit Detector</h1>

      <p>
        Track your habits, build consistency,
        and become the best version of yourself.
      </p>

      <Link to="/features">
  <button>Get Started</button>
       </Link>

    </div>
  )
}

export default Home

