import { createSlice, isAnyOf } from '@reduxjs/toolkit'
import { getProjectIdFromTest, getTestIdFromTestCase } from '../../path-case/helpers'
import { DEFAULT_ROUTE } from '../../path-case/routes'
import { clearAuthState } from '../auth'
import {
  assignUserToCompany,
  assignUserToProject,
  createCompany,
  createProject,
  createTest,
  createTestCase,
  createTestCaseProgress,
  fetchPathCaseData,
  updateCompany,
} from './effect'

const initialState = {
  activeModal: null,
  activeSection: DEFAULT_ROUTE,
  companies: [],
  company: null,
  error: null,
  mutationError: null,
  mutationStatus: 'idle',
  progresses: [],
  projects: [],
  selectedProjectId: null,
  selectedTestCaseId: null,
  selectedTestId: null,
  status: 'idle',
  testCases: [],
  tests: [],
  users: [],
}

const pathCaseSlice = createSlice({
  name: 'pathCase',
  initialState,
  reducers: {
    closeModal: (state) => {
      state.activeModal = null
    },
    navigateToSection: (state, action) => {
      const payload =
        typeof action.payload === 'string' ? { section: action.payload } : action.payload

      state.activeSection = payload.section ?? payload.sectionId ?? DEFAULT_ROUTE

      if (Object.prototype.hasOwnProperty.call(payload, 'projectId')) {
        state.selectedProjectId = payload.projectId
        state.selectedTestId = payload.testId ?? null
        state.selectedTestCaseId = payload.testCaseId ?? null
      }

      if (Object.prototype.hasOwnProperty.call(payload, 'testId')) {
        state.selectedTestId = payload.testId
        state.selectedTestCaseId = payload.testCaseId ?? null
      }

      if (Object.prototype.hasOwnProperty.call(payload, 'testCaseId')) {
        state.selectedTestCaseId = payload.testCaseId
      }
    },
    openModal: (state, action) => {
      state.activeModal = action.payload
    },
    resetPathCaseState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(clearAuthState, () => initialState)
      .addCase(fetchPathCaseData.pending, (state) => {
        state.error = null
        state.status = 'loading'
      })
      .addCase(fetchPathCaseData.fulfilled, (state, action) => {
        state.companies = action.payload.companies
        state.company = action.payload.company
        state.error = null
        state.progresses = action.payload.progresses
        state.projects = action.payload.projects
        state.status = 'succeeded'
        state.testCases = action.payload.testCases
        state.tests = action.payload.tests
        state.users = action.payload.users
        syncSelections(state)
      })
      .addCase(fetchPathCaseData.rejected, (state, action) => {
        state.error = action.payload ?? 'No se pudo cargar la informacion'
        state.status = 'failed'
      })
      .addMatcher(
        isAnyOf(
          createCompany.pending,
          assignUserToCompany.pending,
          assignUserToProject.pending,
          updateCompany.pending,
          createProject.pending,
          createTest.pending,
          createTestCase.pending,
          createTestCaseProgress.pending,
        ),
        (state) => {
          state.mutationError = null
          state.mutationStatus = 'loading'
        },
      )
      .addMatcher(
        isAnyOf(
          createCompany.fulfilled,
          assignUserToCompany.fulfilled,
          assignUserToProject.fulfilled,
          updateCompany.fulfilled,
          createProject.fulfilled,
          createTest.fulfilled,
          createTestCase.fulfilled,
          createTestCaseProgress.fulfilled,
        ),
        (state) => {
          state.mutationError = null
          state.mutationStatus = 'succeeded'
        },
      )
      .addMatcher(
        isAnyOf(
          createCompany.rejected,
          assignUserToCompany.rejected,
          assignUserToProject.rejected,
          updateCompany.rejected,
          createProject.rejected,
          createTest.rejected,
          createTestCase.rejected,
          createTestCaseProgress.rejected,
        ),
        (state, action) => {
          state.mutationError = action.payload ?? 'No se pudo guardar'
          state.mutationStatus = 'failed'
        },
      )
  },
})

export const { closeModal, navigateToSection, openModal, resetPathCaseState } =
  pathCaseSlice.actions

export const selectPathCase = (state) => state.pathCase

export default pathCaseSlice.reducer

function syncSelections(state) {
  state.selectedProjectId =
    keepExistingId(state.selectedProjectId, state.projects) ?? state.projects[0]?.id ?? null

  const projectTests = state.selectedProjectId
    ? state.tests.filter((test) => getProjectIdFromTest(test) === state.selectedProjectId)
    : state.tests

  state.selectedTestId = keepExistingId(state.selectedTestId, projectTests)
  state.selectedTestCaseId = keepExistingId(state.selectedTestCaseId, state.testCases)

  if (state.selectedTestCaseId && state.selectedTestId) {
    const selectedCase = state.testCases.find(
      (testCase) => testCase.id === state.selectedTestCaseId,
    )

    if (selectedCase && getTestIdFromTestCase(selectedCase) !== state.selectedTestId) {
      state.selectedTestCaseId = null
    }
  }
}

function keepExistingId(id, entities) {
  return entities.some((entity) => entity.id === id) ? id : null
}
