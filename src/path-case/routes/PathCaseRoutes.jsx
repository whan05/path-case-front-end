import { PathCaseModals, WorkspaceLayout } from '../components'
import PathCasePageRoutes from './PathCasePageRoutes'

function PathCaseRoutes({
  activeModal,
  activeSection,
  caseFilters,
  isSaving,
  modalContent,
  onCloseModal,
  onLogout,
  onModalSubmit,
  onNavigate,
  onOpenModal,
  onShowToast,
  pathCaseError,
  pathCaseStatus,
  pathCaseView,
  user,
}) {
  return (
    <>
      <WorkspaceLayout
        activeSection={activeSection}
        company={pathCaseView.company}
        onNavigate={onNavigate}
        onOpenModal={onOpenModal}
        onShowToast={onShowToast}
        user={user}
      >
        <PathCasePageRoutes
          activeSection={activeSection}
          caseFilters={caseFilters}
          onLogout={onLogout}
          onNavigate={onNavigate}
          onOpenModal={onOpenModal}
          onShowToast={onShowToast}
          pathCaseError={pathCaseError}
          pathCaseStatus={pathCaseStatus}
          pathCaseView={pathCaseView}
          user={user}
        />
      </WorkspaceLayout>
      <PathCaseModals
        activeModal={activeModal}
        isSaving={isSaving}
        modalContent={modalContent}
        onClose={onCloseModal}
        onSelect={onOpenModal}
        onSubmit={onModalSubmit}
      />
    </>
  )
}

export default PathCaseRoutes
