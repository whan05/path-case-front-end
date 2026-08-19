import { PageHead } from '../../components/common'
import { UseCaseTable } from '../components/tables'

function UseCasesPage({
  caseSearch,
  filteredUseCases,
  securityFilter,
  selectedProject,
  selectedTest,
  statusFilter,
  onCaseSearchChange,
  onNavigate,
  onOpenModal,
  onSecurityFilterChange,
  onStatusFilterChange,
}) {
  return (
    <section>
      <PageHead
        action={
          <button className="btn btn-primary" type="button" onClick={() => onOpenModal('case')}>
            + Nuevo caso
          </button>
        }
        description={
          selectedTest
            ? `${selectedTest.name} - casos individuales y su estado actual.`
            : selectedProject
              ? `${selectedProject.name} - casos individuales y su estado actual.`
              : 'Casos individuales y su estado actual.'
        }
        title="Casos de uso"
      />
      <div className="filters" aria-label="Filtros de casos">
        <label className="sr-only" htmlFor="case-search">
          Buscar ID o titulo
        </label>
        <input
          id="case-search"
          placeholder="Buscar ID o titulo..."
          type="search"
          value={caseSearch}
          onChange={(event) => onCaseSearchChange(event.target.value)}
        />
        <label className="sr-only" htmlFor="status-filter">
          Estado
        </label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(event) => onStatusFilterChange(event.target.value)}
        >
          <option>Todos los estados</option>
          <option>Aceptado</option>
          <option>Pendiente</option>
          <option>Rechazado</option>
        </select>
        <label className="sr-only" htmlFor="security-filter">
          Seguridad
        </label>
        <select
          id="security-filter"
          value={securityFilter}
          onChange={(event) => onSecurityFilterChange(event.target.value)}
        >
          <option>Seguridad: todos</option>
          <option>Passed</option>
          <option>Failed</option>
          <option>N/A</option>
          <option>Sin validar</option>
        </select>
      </div>

      <div className="card">
        <UseCaseTable rows={filteredUseCases} onNavigate={onNavigate} />
      </div>
    </section>
  )
}

export default UseCasesPage
