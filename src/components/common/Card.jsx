function Card({ action, children, className = '', tag, title }) {
  return (
    <article className={`card ${className}`.trim()}>
      <div className="card-head">
        <h3>{title}</h3>
        {tag ? <span className="pill">{tag}</span> : null}
        {action}
      </div>
      <div className="card-body">{children}</div>
    </article>
  )
}

export default Card
