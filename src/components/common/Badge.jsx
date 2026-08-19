import { getBadgeTone } from '../../path-case/helpers'

function Badge({ label }) {
  const tone = getBadgeTone(label)

  return <span className={`badge badge-${tone}`}>{label}</span>
}

export default Badge
