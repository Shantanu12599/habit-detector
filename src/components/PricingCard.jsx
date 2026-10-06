function PricingCard(props) {
  return (
    <div className="pricing-card">
      <h3>{props.plan}</h3>

      <h2>{props.price}</h2>

      <p>{props.description}</p>

      <button>Select Plan</button>
    </div>
  )
}

export default PricingCard