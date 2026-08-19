import ProgressBar from './ProgressBar'

function ProgressRow({ label, value }) {
  return (
    <div className="progress-row">
      <div>
        <strong>{label}</strong>
        <ProgressBar value={value} />
      </div>
      <b>{value}%</b>
    </div>
  )
}

export default ProgressRow
