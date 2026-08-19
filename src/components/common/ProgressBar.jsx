function ProgressBar({ tone, value }) {
  return (
    <div className="bar" aria-hidden="true">
      <span className={tone ? `bar-${tone}` : ''} style={{ width: `${value}%` }} />
    </div>
  )
}

export default ProgressBar
