import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from './components/common'
import { useToast } from './hooks'
import { buildPathCaseViewModel, getModalContent } from './path-case/helpers'
import { useUseCaseFilters } from './path-case/hooks'
import { AppRouter } from './routes'
import {
  assignUserToCompany,
  assignUserToProject,
  closeModal as closeModalAction,
  createCompany,
  createProject,
  createTest,
  createTestCase,
  createTestCaseProgress,
  fetchAuthProfile,
  fetchPathCaseData,
  loginUser,
  logoutUser,
  navigateToSection,
  openModal as openModalAction,
  registerUser,
  selectAuth,
  selectPathCase,
  setAuthMode,
  updateCompany,
} from './store'

function App() {
  const dispatch = useDispatch()
  const { showToast, toast } = useToast()
  const { authMode, error, isAuthenticated, status, token, user } =
    useSelector(selectAuth)
  const pathCaseState = useSelector(selectPathCase)
  const { activeModal, activeSection, mutationStatus, status: pathCaseStatus } =
    pathCaseState
  const pathCaseView = useMemo(
    () => buildPathCaseViewModel(pathCaseState, user),
    [pathCaseState, user],
  )
  const modalContent = useMemo(
    () => getModalContent(pathCaseView),
    [pathCaseView],
  )
  const caseFilters = useUseCaseFilters(pathCaseView.useCases)

  useEffect(() => {
    if (isAuthenticated && token && !user && status === 'idle') {
      dispatch(fetchAuthProfile())
    }
  }, [dispatch, isAuthenticated, status, token, user])

  useEffect(() => {
    if (isAuthenticated && user && pathCaseStatus === 'idle') {
      dispatch(fetchPathCaseData())
    }
  }, [dispatch, isAuthenticated, pathCaseStatus, user])

  function navigateTo(section, context = {}) {
    dispatch(navigateToSection({ ...context, section }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleAuthSubmit(payload) {
    const authAction = authMode === 'register' ? registerUser : loginUser

    try {
      await dispatch(authAction(payload)).unwrap()
      showToast('Sesion iniciada')
    } catch (error) {
      showToast(getErrorMessage(error))
    }
  }

  function handleLogout() {
    dispatch(logoutUser())
    showToast('Sesion cerrada')
  }

  async function handleModalSubmit(values) {
    const modal = modalContent[activeModal]
    const payload = getCleanPayload(values)

    try {
      await dispatch(getModalAction(activeModal, payload)).unwrap()

      if (['company', 'companyUser', 'projectUser'].includes(activeModal)) {
        await dispatch(fetchAuthProfile()).unwrap()
      }

      await dispatch(fetchPathCaseData()).unwrap()
      dispatch(closeModalAction())
      showToast(modal.success)
    } catch (error) {
      showToast(getErrorMessage(error))
    }
  }

  function closeModal() {
    dispatch(closeModalAction())
  }

  function openModal(modalName) {
    dispatch(openModalAction(modalName))
  }

  return (
    <>
      <AppRouter
        activeModal={activeModal}
        activeSection={activeSection}
        authMode={authMode}
        authError={error}
        authStatus={status}
        caseFilters={caseFilters}
        isAuthenticated={isAuthenticated}
        isSaving={mutationStatus === 'loading'}
        onAuthModeChange={(mode) => dispatch(setAuthMode(mode))}
        onAuthSubmit={handleAuthSubmit}
        onCloseModal={closeModal}
        onLogout={handleLogout}
        onModalSubmit={handleModalSubmit}
        onNavigate={navigateTo}
        onOpenModal={openModal}
        onShowToast={showToast}
        pathCaseError={pathCaseState.error}
        pathCaseStatus={pathCaseStatus}
        pathCaseView={pathCaseView}
        modalContent={modalContent}
        user={user}
      />
      <Toast message={toast} />
    </>
  )

  function getModalAction(modalName, payload) {
    if (modalName === 'company') {
      if (pathCaseView.company.hasCompany) {
        return updateCompany({
          id: pathCaseView.company.id,
          payload,
        })
      }

      return createCompany(payload)
    }

    if (modalName === 'companyUser') {
      return assignUserToCompany(payload)
    }

    if (modalName === 'projectUser') {
      return assignUserToProject(payload)
    }

    if (modalName === 'project') {
      if (!user?.company?.id) {
        throw new Error('Necesitas una empresa asociada para crear proyectos')
      }

      return createProject({
        ...payload,
        companyId: user.company.id,
      })
    }

    if (modalName === 'module') {
      return createTest(payload)
    }

    if (modalName === 'case') {
      return createTestCase(payload)
    }

    if (modalName === 'progress') {
      return createTestCaseProgress(payload)
    }

    throw new Error('Accion no disponible')
  }
}

function getCleanPayload(values) {
  return Object.fromEntries(
    Object.entries(values)
      .map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value])
      .filter(([, value]) => value !== ''),
  )
}

function getErrorMessage(error) {
  return typeof error === 'string' ? error : error?.message ?? 'No se pudo completar'
}

export default App
