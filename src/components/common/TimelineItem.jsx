function TimelineItem({ detail, meta, title }) {
  return (
    <div className="timeline-item">
      <strong>{title}</strong>
      <small>{meta}</small>
      <p>{detail}</p>
    </div>
  )
}

export default TimelineItem
