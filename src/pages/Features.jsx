import FeatureCard from '../components/FeatureCard'

function Features() {
 return (
  <div>
    <h1>Features</h1>

    <div className="features-container">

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
)
}

export default Features