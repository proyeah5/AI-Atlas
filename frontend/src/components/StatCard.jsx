function StatCard({ label, value, description }) {
  return (
    <article className="stat-card">
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <p>{description}</p>
    </article>
  )
}

export default StatCard
