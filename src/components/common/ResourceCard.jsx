function ResourceCard({
  description,
  isMuted = false,
  metaLeft,
  metaRight,
  onClick,
  tag,
  title,
}) {
  const content = (
    <>
      <span className={`pill ${isMuted ? 'pill-muted' : ''}`}>{tag}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="resource-meta">
        <span>{metaLeft}</span>
        <span>{metaRight}</span>
      </div>
    </>
  )

  if (onClick) {
    return (
      <button className="resource-card clickable-card" type="button" onClick={onClick}>
        {content}
      </button>
    )
  }

  return <article className="resource-card">{content}</article>
}

export default ResourceCard
