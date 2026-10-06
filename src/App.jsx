import './App.css'
import FeatureCard from './components/FeatureCard'
import PricingCard from './components/PricingCard'

function App() {

  const plans = [
    {
      plan: 'Free',
      price: '₹0',
      description: 'Track up to 3 habits'
    },
    {
      plan: 'Pro',
      price: '₹99/month',
      description: 'Unlimited habits and streaks'
    },
    {
      plan: 'Premium',
      price: '₹199/month',
      description: 'Analytics and premium features'
    }
  ]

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

        <h2>Pricing</h2>

        <div className="pricing-section">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              plan={plan.plan}
              price={plan.price}
              description={plan.description}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App