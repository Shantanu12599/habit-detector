
import FeatureCard from '../components/FeatureCard';

function Features() {
  return (
    <section className="features-section">
      {/* Background decoration */}
      <div className="features-glow features-glow-one"></div>
      <div className="features-glow features-glow-two"></div>

      {/* Heading */}
      <div className="features-heading">
        <span className="features-label">
          ✦ YOUR DAILY ADVANTAGE
        </span>

        <h2>
          Build Better Habits.
          <br />
          <span>Become Unstoppable.</span>
        </h2>

        <p>
          Your goals deserve more than motivation.
          Build consistency, track your progress, and
          turn small daily actions into extraordinary results.
        </p>
      </div>

      {/* Feature cards */}
      <div className="features-container">
        <FeatureCard
          icon="🎯"
          title="Track Daily Habits"
          description="Turn your daily goals into action. Track your habits, stay focused, and build routines that actually last."
        />

        <FeatureCard
          icon="🔥"
          title="Build Powerful Streaks"
          description="Keep your momentum alive. Build consistency, protect your streaks, and celebrate every milestone."
        />

        <FeatureCard
          icon="📊"
          title="Visualize Your Growth"
          description="See your progress come to life with visual insights that help you understand your consistency over time."
        />
      </div>

      {/* Bottom message */}
      <div className="features-bottom">
        <span className="features-bottom-icon">⚡</span>
        <p>
          <strong>Progress over perfection.</strong>
          {' '}One small win at a time.
        </p>
      </div>
    </section>
  );
}

export default Features;
