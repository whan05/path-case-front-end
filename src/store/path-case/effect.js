import { createAsyncThunk } from '@reduxjs/toolkit'
import { getApiErrorMessage } from '../../helpers'
import {
  companyRepository,
  projectRepository,
  testCaseProgressRepository,
  testCaseRepository,
  testRepository,
  userRepository,
} from '../../path-case/repositories'
import {
  extractCollection,
  filterProjectsForUser,
  getUsersFromCompanies,
  mergeEntityLists,
} from '../../path-case/helpers'

const LIST_LIMIT = 100

export const fetchPathCaseData = createAsyncThunk(
  'pathCase/fetchData',
  async (_, { getState, rejectWithValue }) => {
    try {
      const user = getState().auth.user
      const [companyList, fallbackCompany, projectList, userList] = await Promise.all([
        fetchPaginated((params) => companyRepository.getAll(params)),
        fetchUserCompany(user),
        fetchPaginated((params) => projectRepository.getAll(params)),
        fetchUsers(),
      ])
      const company =
        fallbackCompany ??
        companyList.find((company) => company.id === user?.company?.id) ??
        null
      const profileProjects = Array.isArray(user?.projects) ? user.projects : []
      const projects = filterProjectsForUser(
        mergeEntityLists(profileProjects, projectList),
        user,
      )
      const users = mergeEntityLists(
        userList,
        getUsersFromCompanies(companyList),
        getUsersFromCompanies(company ? [company] : []),
        user ? [user] : [],
      )
      const testsByProject = await Promise.all(
        projects.map((project) =>
          fetchNestedPaginated((params) =>
            testRepository.getByProject(project.id, params),
          ),
        ),
      )
      const tests = testsByProject.flat()
      const testCasesByTest = await Promise.all(
        tests.map((test) =>
          fetchNestedPaginated((params) => testCaseRepository.getByTest(test.id, params)),
        ),
      )
      const testCases = testCasesByTest.flat()
      const progressesByTestCase = await Promise.all(
        testCases.map((testCase) =>
          fetchNestedPaginated((params) =>
            testCaseProgressRepository.getByTestCase(testCase.id, params),
          ),
        ),
      )

      return {
        company,
        companies: companyList,
        progresses: progressesByTestCase.flat(),
        projects,
        testCases,
        tests,
        users,
      }
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const assignUserToCompany = createAsyncThunk(
  'pathCase/assignUserToCompany',
  async ({ companyId, userId }, { rejectWithValue }) => {
    try {
      return await companyRepository.assignUser(companyId, userId)
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const assignUserToProject = createAsyncThunk(
  'pathCase/assignUserToProject',
  async ({ projectId, userId }, { rejectWithValue }) => {
    try {
      return await projectRepository.assignUser(projectId, userId)
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const createCompany = createAsyncThunk(
  'pathCase/createCompany',
  async (payload, { rejectWithValue }) => {
    try {
      return await companyRepository.create(payload)
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const updateCompany = createAsyncThunk(
  'pathCase/updateCompany',
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      return await companyRepository.update(id, payload)
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const createProject = createAsyncThunk(
  'pathCase/createProject',
  async (payload, { rejectWithValue }) => {
    try {
      return await projectRepository.create(payload)
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const createTest = createAsyncThunk(
  'pathCase/createTest',
  async (payload, { rejectWithValue }) => {
    try {
      return await testRepository.create(payload)
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const createTestCase = createAsyncThunk(
  'pathCase/createTestCase',
  async (payload, { rejectWithValue }) => {
    try {
      return await testCaseRepository.create(payload)
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const createTestCaseProgress = createAsyncThunk(
  'pathCase/createTestCaseProgress',
  async (payload, { rejectWithValue }) => {
    try {
      return await testCaseProgressRepository.create(payload)
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

async function fetchUserCompany(user) {
  if (!user?.company?.id) {
    return null
  }

  return companyRepository.getById(user.company.id)
}

async function fetchUsers() {
  try {
    return await fetchPaginated((params) => userRepository.getAll(params))
  } catch (error) {
    if ([403, 404, 405].includes(error?.response?.status)) {
      return []
    }

    throw error
  }
}

async function fetchPaginated(request) {
  const results = []
  let hasNextPage = true
  let page = 1

  while (hasNextPage) {
    const response = await request({ limit: LIST_LIMIT, page })
    results.push(...extractCollection(response))
    hasNextPage = Boolean(response?.meta?.hasNextPage)
    page += 1
  }

  return results
}

async function fetchNestedPaginated(request) {
  try {
    return await fetchPaginated(request)
  } catch (error) {
    if ([403, 404].includes(error?.response?.status)) {
      return []
    }

    throw error
  }
}
