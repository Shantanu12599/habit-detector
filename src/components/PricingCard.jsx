
import { Link } from 'react-router-dom';

function PricingCard({
  plan,
  price,
  period,
  description,
  features,
  featured,
  buttonText
}) {
  return (
    <article className={`pricing-card ${featured ? 'featured-plan' : ''}`}>
      {featured && (
        <div className="popular-badge">
          MOST POPULAR
        </div>
      )}

      <div className="pricing-card-top">
        <span className="plan-label">{plan} PLAN</span>

        <h2>{plan}</h2>

        <p className="plan-description">{description}</p>
      </div>

      <div className="plan-price">
        <span className="price-amount">{price}</span>
        {period && <span className="price-period">{period}</span>}
      </div>

      <div className="pricing-divider"></div>

      <p className="features-included">What's included</p>

      <ul className="plan-features">
        {features.map((feature) => (
          <li key={feature}>
            <span className="feature-check">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <Link
        to="/dashboard"
        className={`pricing-button ${featured ? 'pricing-button-primary' : ''}`}
      >
        {buttonText} <span>→</span>
      </Link>

      {plan === 'Free' && (
        <p className="pricing-footnote">No payment required</p>
      )}
    </article>
  );
}

export default PricingCard;
