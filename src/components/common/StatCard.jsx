function StatCard({ stat }) {
  return (
    <article className="stat-card">
      <p>{stat.label}</p>
      <strong>{stat.value}</strong>
      <small className={stat.tone ? `tone-${stat.tone}` : ''}>{stat.delta}</small>
    </article>
  )
}

export default StatCard
