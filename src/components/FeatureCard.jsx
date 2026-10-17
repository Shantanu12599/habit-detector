
function FeatureCard({ title, description, icon }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>

      <h3>{title}</h3>

      <p>{description}</p>

      <span className="feature-link">
        Explore feature <span aria-hidden="true">↗</span>
      </span>
    </div>
  );
}

export default FeatureCard;
