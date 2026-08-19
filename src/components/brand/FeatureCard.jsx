function FeatureCard({ code, text }) {
  return (
    <div className="feature-card">
      <strong>{code}</strong>
      {text}
    </div>
  )
}

export default FeatureCard
