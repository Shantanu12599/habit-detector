
import FeatureCard from '../components/FeatureCard';

function Features() {
  return (
    <section className="features-section">
      <div className="features-heading">
        <span className="features-label">
          YOUR DAILY ADVANTAGE
        </span>

        <h2>
          Everything You Need to Build Better Habits
        </h2>

        <p>
          Small daily actions. Powerful long-term results.
          Track your progress, build consistency, and
          celebrate every win.
        </p>
      </div>

      <div className="features-container">
        <FeatureCard
          icon="🎯"
          title="Track Daily Habits"
          description="Record your habits every day and turn small actions into lasting routines."
        />

        <FeatureCard
          icon="🔥"
          title="Build Streaks"
          description="Stay consistent, maintain your streaks, and celebrate every milestone."
        />

        <FeatureCard
          icon="📊"
          title="Monitor Progress"
          description="Visualize your progress and discover how your daily efforts add up over time."
        />
      </div>
    </section>
  );
}

export default Features;
