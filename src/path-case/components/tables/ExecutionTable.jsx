import { Badge } from '../../../components/common'

function ExecutionTable({ rows }) {
  if (rows.length === 0) {
    return <div className="empty">No hay ejecuciones para mostrar.</div>
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Caso</th>
            <th>Tester</th>
            <th>Estado</th>
            <th>Seguridad</th>
            <th>Performance</th>
            <th>Evidencia</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="mono">{row.caseId}</td>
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
              <td>{row.evidence}</td>
              <td>{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ExecutionTable
