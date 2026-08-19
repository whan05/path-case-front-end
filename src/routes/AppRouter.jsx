import { AuthRoutes } from '../auth/routes'
import { PathCaseRoutes } from '../path-case/routes'

function AppRouter({
  activeModal,
  activeSection,
  authError,
  authMode,
  authStatus,
  caseFilters,
  isAuthenticated,
  isSaving,
  modalContent,
  onAuthModeChange,
  onAuthSubmit,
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
  if (!isAuthenticated) {
    return (
      <AuthRoutes
        error={authError}
        authMode={authMode}
        status={authStatus}
        onAuthModeChange={onAuthModeChange}
        onAuthSubmit={onAuthSubmit}
      />
    )
  }

  return (
    <PathCaseRoutes
      activeModal={activeModal}
      activeSection={activeSection}
      caseFilters={caseFilters}
      isSaving={isSaving}
      modalContent={modalContent}
      onCloseModal={onCloseModal}
      onLogout={onLogout}
      onModalSubmit={onModalSubmit}
      onNavigate={onNavigate}
      onOpenModal={onOpenModal}
      onShowToast={onShowToast}
      pathCaseError={pathCaseError}
      pathCaseStatus={pathCaseStatus}
      pathCaseView={pathCaseView}
      user={user}
    />
  )
}

export default AppRouter
