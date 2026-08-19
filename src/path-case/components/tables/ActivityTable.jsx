import { Badge } from '../../../components/common'

function ActivityTable({ rows }) {
  if (rows.length === 0) {
    return <div className="empty">No hay actividad para mostrar.</div>
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Caso</th>
            <th>Modulo</th>
            <th>Tester</th>
            <th>Estado</th>
            <th>Seguridad</th>
            <th>Performance</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="mono">{row.caseId}</td>
              <td>{row.module}</td>
              <td>{row.tester}</td>
              <td>
                <Badge label={row.status} />
              </td>
              <td>
                <Badge label={row.security} />
              </td>
              <td>
                <Badge label={row.performance} />
              </td>
              <td>{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ActivityTable
