import {
  StateMessage,
} from '../../components/common'
import {
  CaseDetailPage,
  CompanyPage,
  DashboardPage,
  ModulesPage,
  ProfilePage,
  ProgressPage,
  ProjectsPage,
  UseCasesPage,
} from '../pages'

function PathCasePageRoutes({
  activeSection,
  caseFilters,
  onLogout,
  onNavigate,
  onOpenModal,
  onShowToast,
  pathCaseError,
  pathCaseStatus,
  pathCaseView,
  user,
}) {
  if (pathCaseStatus === 'loading' && !pathCaseView.hasData) {
    return <StateMessage>Cargando datos del backend...</StateMessage>
  }

  if (pathCaseError && !pathCaseView.hasData) {
    return <StateMessage variant="error">{pathCaseError}</StateMessage>
  }

  const routes = {
    dashboard: (
      <DashboardPage
        overview={pathCaseView.dashboard}
        onNavigate={onNavigate}
        onShowToast={onShowToast}
      />
    ),
    companies: (
      <CompanyPage company={pathCaseView.company} onOpenModal={onOpenModal} />
    ),
    projects: (
      <ProjectsPage
        projects={pathCaseView.projects}
        onNavigate={onNavigate}
        onOpenModal={onOpenModal}
      />
    ),
    modules: (
      <ModulesPage
        modules={pathCaseView.modules}
        selectedProject={pathCaseView.selectedProject}
        onNavigate={onNavigate}
        onOpenModal={onOpenModal}
      />
    ),
    cases: (
      <UseCasesPage
        caseSearch={caseFilters.caseSearch}
        filteredUseCases={caseFilters.filteredUseCases}
        securityFilter={caseFilters.securityFilter}
        selectedProject={pathCaseView.selectedProject}
        selectedTest={pathCaseView.selectedTest}
        statusFilter={caseFilters.statusFilter}
        onCaseSearchChange={caseFilters.setCaseSearch}
        onNavigate={onNavigate}
        onOpenModal={onOpenModal}
        onSecurityFilterChange={caseFilters.setSecurityFilter}
        onStatusFilterChange={caseFilters.setStatusFilter}
      />
    ),
    caseDetail: (
      <CaseDetailPage
        caseDetail={pathCaseView.selectedCaseDetail}
        onOpenModal={onOpenModal}
      />
    ),
    progress: (
      <ProgressPage
        executions={pathCaseView.progressRows}
        onOpenModal={onOpenModal}
      />
    ),
    profile: (
      <ProfilePage
        company={pathCaseView.company}
        onLogout={onLogout}
        user={user}
      />
    ),
  }

  return routes[activeSection] || routes.dashboard
}

export default PathCasePageRoutes
