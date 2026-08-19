import { PageHead } from '../../components/common'
import { ExecutionTable } from '../components/tables'

function ProgressPage({ executions, onOpenModal }) {
  return (
    <section>
      <PageHead
        action={
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => onOpenModal('progress')}
          >
            + Registrar ejecucion
          </button>
        }
        description="Historial centralizado de validaciones realizadas."
        title="Ejecuciones"
      />
      <div className="card">
        <ExecutionTable rows={executions} />
      </div>
    </section>
  )
}

export default ProgressPage
