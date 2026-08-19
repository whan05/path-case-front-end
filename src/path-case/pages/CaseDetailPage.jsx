import {
  Badge,
  Card,
  DetailValue,
  PageHead,
  StateMessage,
  TimelineItem,
} from '../../components/common'

function CaseDetailPage({ caseDetail, onOpenModal }) {
  if (!caseDetail) {
    return <StateMessage>Selecciona un caso de uso para ver el detalle.</StateMessage>
  }

  return (
    <section>
      <PageHead
        action={
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => onOpenModal('progress')}
          >
            Registrar ejecucion
          </button>
        }
        eyebrow="Caso de uso"
        description={caseDetail.title}
        title={caseDetail.id}
      />

      <div className="detail-grid">
        <Card title="Definicion">
          <div className="definition">
            <div>
              <span className="label">Descripcion</span>
              <p>{caseDetail.description}</p>
            </div>
            <div className="split-fields">
              <DetailValue
                label="Estado actual"
                value={<Badge label={caseDetail.status} />}
              />
              <DetailValue label="Modulo" value={caseDetail.module} />
              <DetailValue
                label="Seguridad"
                value={<Badge label={caseDetail.security} />}
              />
              <DetailValue
                label="Performance"
                value={<Badge label={caseDetail.performance} />}
              />
            </div>
          </div>
        </Card>

        <Card title="Historial">
          {caseDetail.history.length ? (
            <div className="timeline">
              {caseDetail.history.map((item) => (
                <TimelineItem
                  detail={getProgressDetail(item)}
                  key={item.id}
                  meta={`${item.tester} - ${item.date}`}
                  title={`${item.status} - ${item.security} / ${item.performance}`}
                />
              ))}
            </div>
          ) : (
            <StateMessage>No hay ejecuciones para este caso.</StateMessage>
          )}
        </Card>
      </div>
    </section>
  )
}

function getProgressDetail(progress) {
  const notes = [progress.evidence, progress.securityNotes, progress.generalNotes]
    .filter(Boolean)
    .join(' | ')

  return notes || 'Sin notas registradas'
}

export default CaseDetailPage
