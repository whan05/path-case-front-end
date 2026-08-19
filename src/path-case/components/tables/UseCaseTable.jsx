import { Badge } from '../../../components/common'

function UseCaseTable({ rows, onNavigate }) {
  if (rows.length === 0) {
    return <div className="empty">No hay casos que coincidan con los filtros.</div>
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Titulo</th>
            <th>Estado</th>
            <th>Seguridad</th>
            <th>Performance</th>
            <th>Actualizado</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              className="interactive-row"
              key={row.id}
              tabIndex="0"
              onClick={() =>
                onNavigate('caseDetail', {
                  testCaseId: row.id,
                  testId: row.testId,
                })
              }
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  onNavigate('caseDetail', {
                    testCaseId: row.id,
                    testId: row.testId,
                  })
                }
              }}
            >
              <td className="mono">{row.id}</td>
              <td>{row.title}</td>
              <td>
                <Badge label={row.status} />
              </td>
              <td>
                <Badge label={row.security} />
              </td>
              <td>
                <Badge label={row.performance} />
              </td>
              <td>{row.updated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UseCaseTable
