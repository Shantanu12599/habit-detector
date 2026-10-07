import PricingCard from '../components/PricingCard'

function Pricing() {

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
  <div>
    <h1>Pricing</h1>

    <div className="pricing-container">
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
)
}

export default Pricing