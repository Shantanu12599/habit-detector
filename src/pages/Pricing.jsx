
import PricingCard from '../components/PricingCard';

function Pricing() {
  const plans = [
    {
      plan: 'Free',
      price: '₹0',
      period: 'forever',
      description: 'A simple start to building better habits.',
      features: [
        'Track up to 3 habits',
        'Daily habit tracking',
        'Weekly calendar',
        'Basic progress overview'
      ],
      featured: false,
      buttonText: 'Get Started'
    },
    {
      plan: 'Pro',
      price: '₹99',
      period: 'per month',
      description: 'Everything you need to stay consistent.',
      features: [
        'Unlimited habits',
        'Daily completion tracking',
        'Habit streaks',
        'Weekly progress charts',
        'Monthly calendar insights'
      ],
      featured: true,
      buttonText: 'Choose Pro'
    },
    {
      plan: 'Premium',
      price: '₹199',
      period: 'per month',
      description: 'For deeper insights into your progress.',
      features: [
        'Everything in Pro',
        'Advanced analytics',
        'Detailed habit history',
        'Long-term progress insights',
        'Premium features'
      ],
      featured: false,
      buttonText: 'Choose Premium'
    }
  ];

  return (
    <main className="pricing-page">
      <section className="pricing-hero">
        <span className="pricing-eyebrow">
          SIMPLE AND TRANSPARENT
        </span>

        <h1>
          Invest in your <span>better self.</span>
        </h1>

        <p>
          Start for free. Build consistency at your own pace.
          Choose the plan that fits your journey.
        </p>
      </section>

      <section className="pricing-container">
        {plans.map((plan) => (
          <PricingCard
            key={plan.plan}
            plan={plan.plan}
            price={plan.price}
            period={plan.period}
            description={plan.description}
            features={plan.features}
            featured={plan.featured}
            buttonText={plan.buttonText}
          />
        ))}
      </section>

      <section className="pricing-note">
        <span>✦</span>
        <p>
          Every big change begins with a small step.
          Start building yours today.
        </p>
      </section>
    </main>
  );
}

export default Pricing;
