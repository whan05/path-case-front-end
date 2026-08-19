const NO_DESCRIPTION = 'Sin descripcion'
const NO_VALUE = 'No disponible'
const NOT_VALIDATED = 'Sin validar'

export function extractCollection(response) {
  if (Array.isArray(response)) {
    return response
  }

  if (Array.isArray(response?.data)) {
    return response.data
  }

  if (Array.isArray(response?.items)) {
    return response.items
  }

  return []
}

export function mergeEntityLists(...collections) {
  const entities = new Map()

  collections.flat().forEach((entity) => {
    if (!entity?.id) {
      return
    }

    entities.set(entity.id, {
      ...entities.get(entity.id),
      ...entity,
    })
  })

  return Array.from(entities.values())
}

export function getRelationId(entity, relationName, directName) {
  const directValue = entity?.[directName]

  if (directValue) {
    return directValue
  }

  const relation = entity?.[relationName]

  if (typeof relation === 'string') {
    return relation
  }

  return relation?.id ?? null
}

export function getProjectIdFromTest(test) {
  return getRelationId(test, 'project', 'projectId')
}

export function getTestIdFromTestCase(testCase) {
  return getRelationId(testCase, 'test', 'testId')
}

export function getTestCaseIdFromProgress(progress) {
  return getRelationId(progress, 'testCase', 'testCaseId')
}

export function filterProjectsForUser(projects, user) {
  if (!user?.id) {
    return projects
  }

  const userProjectIds = new Set((user.projects ?? []).map((project) => project.id))
  const userCompanyId = user.company?.id

  return projects.filter((project) => {
    if (userProjectIds.has(project.id)) {
      return true
    }

    if ((project.users ?? []).some((projectUser) => projectUser.id === user.id)) {
      return true
    }

    const projectCompanyId = getRelationId(project, 'company', 'companyId')

    return Boolean(userCompanyId && projectCompanyId && userCompanyId === projectCompanyId)
  })
}

export function getUsersFromCompanies(companies) {
  return companies.flatMap((company) =>
    (company.users ?? []).map((user) => ({
      ...user,
      company: user.company ?? {
        id: company.id,
        name: company.name,
      },
    })),
  )
}

export function buildPathCaseViewModel(state, user) {
  const companies = mergeEntityLists(
    state.companies ?? [],
    state.company ? [state.company] : [],
    user?.company ? [user.company] : [],
  )
  const users = mergeEntityLists(
    state.users ?? [],
    getUsersFromCompanies(companies),
    user ? [user] : [],
  )
  const projects = state.projects ?? []
  const tests = state.tests ?? []
  const testCases = state.testCases ?? []
  const progresses = state.progresses ?? []
  const selectedProject = findById(projects, state.selectedProjectId) ?? projects[0] ?? null
  const testsForProject = selectedProject
    ? tests.filter((test) => getProjectIdFromTest(test) === selectedProject.id)
    : tests
  const selectedTest = state.selectedTestId
    ? findById(tests, state.selectedTestId)
    : null
  const visibleTestCases = getVisibleTestCases({
    selectedProject,
    selectedTest,
    testCases,
    testsForProject,
  })
  const selectedTestCase = state.selectedTestCaseId
    ? findById(testCases, state.selectedTestCaseId)
    : null
  const projectCards = buildProjectCards(projects, tests, testCases)
  const moduleCards = buildModuleCards(testsForProject, testCases)
  const useCaseRows = buildUseCaseRows(visibleTestCases, tests)
  const progressRows = buildProgressRows(progresses, testCases, tests)
  const allModuleCards = buildModuleCards(tests, testCases)
  const allUseCaseRows = buildUseCaseRows(testCases, tests)
  const userOptions = getUserOptions(users)

  return {
    assignableUserOptions: userOptions.filter((option) => !option.disabled),
    assignmentCompanyOptions: getCompaniesForUser(companies, user).map((company) => ({
      label: company.name,
      value: company.id,
    })),
    company: buildCompanyView(state.company, user, projects),
    companies,
    companyOptions: toOptions(companies, 'name'),
    dashboard: buildDashboardOverview(allModuleCards, allUseCaseRows, progressRows),
    hasData: Boolean(
      state.company ||
        companies.length ||
        projects.length ||
        tests.length ||
        testCases.length ||
        progresses.length ||
        users.length,
    ),
    modules: moduleCards,
    progressRows,
    projectAssignableUserOptions: getProjectUserOptions(users, user),
    projectOptions: toOptions(projects, 'name'),
    projects: projectCards,
    rawProjects: projects,
    rawTestCases: testCases,
    rawTests: tests,
    selectedCaseDetail: selectedTestCase
      ? buildCaseDetail(selectedTestCase, tests, progressRows)
      : null,
    selectedProject: selectedProject ? buildProjectCard(selectedProject, tests, testCases) : null,
    selectedProjectId: selectedProject?.id ?? null,
    selectedTest: selectedTest ? buildModuleCard(selectedTest, testCases) : null,
    selectedTestId: selectedTest?.id ?? null,
    testCaseOptions: testCases.map((testCase) => ({
      label: `${testCase.id} - ${testCase.title}`,
      value: testCase.id,
    })),
    testOptions: toOptions(tests, 'name'),
    testsForSelectedProject: moduleCards,
    useCases: useCaseRows,
    userOptions,
    users,
  }
}

function getVisibleTestCases({ selectedProject, selectedTest, testCases, testsForProject }) {
  if (selectedTest) {
    return testCases.filter(
      (testCase) => getTestIdFromTestCase(testCase) === selectedTest.id,
    )
  }

  if (!selectedProject) {
    return testCases
  }

  const testIds = new Set(testsForProject.map((test) => test.id))

  return testCases.filter((testCase) => testIds.has(getTestIdFromTestCase(testCase)))
}

function buildCompanyView(company, user, projects) {
  const companyData = company ?? user?.company ?? null
  const companyUsers = company?.users?.length ? company.users : user ? [user] : []
  const companyProjects = company?.projects?.length ? company.projects : projects

  return {
    description: companyData
      ? `${companyUsers.length} usuarios - ${companyProjects.length} proyectos`
      : 'Usuario sin empresa asignada',
    hasCompany: Boolean(companyData?.id),
    id: companyData?.id ?? null,
    initials: getInitials(companyData?.name ?? 'SE'),
    name: companyData?.name ?? 'Sin empresa',
    users: companyUsers.map((companyUser) => ({
      email: companyUser.email ?? NO_VALUE,
      id: companyUser.id ?? companyUser.email,
      name: companyUser.fullName ?? companyUser.name ?? companyUser.email ?? NO_VALUE,
      projects: countProjectsForUser(projects, companyUser.id),
      status: companyUser.isActive === false ? 'Inactivo' : 'Activo',
    })),
  }
}

function getUserOptions(users) {
  return users
    .filter((user) => user?.id)
    .map((user) => {
      const companyId = getRelationId(user, 'company', 'companyId')
      const companyName = user.company?.name
      const assignmentStatus = companyId
        ? `Asignado a ${companyName ?? 'empresa'}`
        : 'Sin empresa'
      const userName = user.fullName ?? user.email ?? user.id

      return {
        disabled: Boolean(companyId),
        label: `${userName} - ${user.email ?? 'sin email'} (${assignmentStatus})`,
        value: user.id,
      }
    })
}

function getProjectUserOptions(users, currentUser) {
  const currentCompanyId = currentUser?.company?.id

  return users
    .filter((user) => user?.id)
    .map((user) => {
      const companyId = getRelationId(user, 'company', 'companyId')
      const companyName = user.company?.name
      const userName = user.fullName ?? user.email ?? user.id
      const isInactive = user.isActive === false
      const hasCompany = Boolean(companyId)
      const belongsToCurrentCompany =
        !currentCompanyId || (hasCompany && companyId === currentCompanyId)
      const disabled = isInactive || !hasCompany || !belongsToCurrentCompany
      const status = getProjectUserStatus({
        belongsToCurrentCompany,
        companyName,
        hasCompany,
        isInactive,
      })

      return {
        disabled,
        label: `${userName} - ${user.email ?? 'sin email'} (${status})`,
        value: user.id,
      }
    })
}

function getProjectUserStatus({
  belongsToCurrentCompany,
  companyName,
  hasCompany,
  isInactive,
}) {
  if (isInactive) {
    return 'Inactivo'
  }

  if (!hasCompany) {
    return 'Sin empresa'
  }

  if (!belongsToCurrentCompany) {
    return `Otra empresa: ${companyName ?? 'sin nombre'}`
  }

  return companyName ?? 'Misma empresa'
}

function getCompaniesForUser(companies, user) {
  if (!user?.id) {
    return companies
  }

  const userCompanyId = user.company?.id
  const relatedCompanies = companies.filter(
    (company) =>
      company.id === userCompanyId ||
      (company.users ?? []).some((companyUser) => companyUser.id === user.id),
  )

  return relatedCompanies.length ? relatedCompanies : companies
}

function buildDashboardOverview(modules, useCases, progresses) {
  const totalCases = useCases.length
  const acceptedCases = countByStatus(useCases, 'Aceptado')
  const pendingCases = countByStatus(useCases, 'Pendiente')
  const rejectedCases = countByStatus(useCases, 'Rechazado')
  const securityPassed = progresses.filter((progress) => progress.security === 'Passed').length
  const performancePassed = progresses.filter(
    (progress) => progress.performance === 'Passed',
  ).length

  return {
    moduleProgress: modules.map((module) => ({
      name: module.title,
      value: module.progressValue,
    })),
    recentActivity: progresses.slice(0, 5),
    stats: [
      {
        delta: `${toPercent(acceptedCases, totalCases)}% del total`,
        label: 'Casos totales',
        value: String(totalCases),
      },
      {
        delta: `${toPercent(acceptedCases, totalCases)}% del total`,
        label: 'Aceptados',
        value: String(acceptedCases),
      },
      {
        delta: `${toPercent(pendingCases, totalCases)}% del total`,
        label: 'Pendientes',
        tone: 'warning',
        value: String(pendingCases),
      },
      {
        delta: `${toPercent(rejectedCases, totalCases)}% requieren accion`,
        label: 'Rechazados',
        tone: 'danger',
        value: String(rejectedCases),
      },
    ],
    validationProgress: [
      {
        label: 'Seguridad',
        progress: toPercent(securityPassed, progresses.length),
        tone: 'success',
        value: `${securityPassed} Passed`,
      },
      {
        label: 'Rendimiento',
        progress: toPercent(performancePassed, progresses.length),
        value: `${performancePassed} Passed`,
      },
    ],
  }
}

function buildProjectCards(projects, tests, testCases) {
  return projects.map((project) => buildProjectCard(project, tests, testCases))
}

function buildProjectCard(project, tests, testCases) {
  const projectTests = tests.filter((test) => getProjectIdFromTest(test) === project.id)
  const projectTestIds = new Set(projectTests.map((test) => test.id))
  const projectCases = testCases.filter((testCase) =>
    projectTestIds.has(getTestIdFromTestCase(testCase)),
  )

  return {
    cases: formatCount(projectCases.length, 'caso', 'casos'),
    description: project.description || NO_DESCRIPTION,
    id: project.id,
    isMuted: project.isActive === false,
    modules: formatCount(projectTests.length, 'modulo', 'modulos'),
    name: project.name ?? NO_VALUE,
    status: project.isActive === false ? 'Inactivo' : 'Activo',
  }
}

function buildModuleCards(tests, testCases) {
  return tests.map((test) => buildModuleCard(test, testCases))
}

function buildModuleCard(test, testCases) {
  const cases = testCases.filter((testCase) => getTestIdFromTestCase(testCase) === test.id)
  const acceptedCases = cases.filter((testCase) => testCase.status === 'Aceptado').length
  const progressValue = toPercent(acceptedCases, cases.length)

  return {
    cases: formatCount(cases.length, 'caso', 'casos'),
    code: getInitials(test.name ?? test.id),
    description: test.description || NO_DESCRIPTION,
    id: test.id,
    name: test.name ?? NO_VALUE,
    progress: `${progressValue}% completo`,
    progressValue,
    projectId: getProjectIdFromTest(test),
    title: test.name ?? NO_VALUE,
  }
}

function buildUseCaseRows(testCases, tests) {
  return testCases.map((testCase) => {
    const test = findById(tests, getTestIdFromTestCase(testCase))

    return {
      description: testCase.description || NO_DESCRIPTION,
      id: testCase.id,
      module: test?.name ?? NO_VALUE,
      performance: formatValidation(testCase.performanceValidation),
      security: formatValidation(testCase.securityValidation),
      status: testCase.status ?? 'Pendiente',
      testId: test?.id ?? getTestIdFromTestCase(testCase),
      title: testCase.title ?? NO_VALUE,
      updated: formatShortDate(testCase.updatedAt ?? testCase.createdAt),
    }
  })
}

function buildProgressRows(progresses, testCases, tests) {
  return [...progresses]
    .sort((left, right) => getTime(right.createdAt) - getTime(left.createdAt))
    .map((progress) => {
      const testCaseId = getTestCaseIdFromProgress(progress)
      const testCase = findById(testCases, testCaseId)
      const test = findById(tests, getTestIdFromTestCase(testCase))

      return {
        caseId: testCaseId,
        date: formatDateTime(progress.createdAt ?? progress.updatedAt),
        evidence: progress.evidence || 'Sin evidencia',
        generalNotes: progress.generalNotes,
        id: progress.id,
        module: test?.name ?? NO_VALUE,
        performance: progress.performanceValidation ?? NOT_VALIDATED,
        security: progress.securityValidation ?? NOT_VALIDATED,
        securityNotes: progress.securityNotes,
        status: progress.status ?? 'Pendiente',
        tester: progress.tester?.fullName ?? progress.tester?.email ?? NO_VALUE,
      }
    })
}

function buildCaseDetail(testCase, tests, progressRows) {
  const test = findById(tests, getTestIdFromTestCase(testCase))
  const history = progressRows.filter((progress) => progress.caseId === testCase.id)

  return {
    description: testCase.description || NO_DESCRIPTION,
    history,
    id: testCase.id,
    module: test?.name ?? NO_VALUE,
    performance: formatValidation(testCase.performanceValidation),
    security: formatValidation(testCase.securityValidation),
    status: testCase.status ?? 'Pendiente',
    title: testCase.title ?? NO_VALUE,
  }
}

function countProjectsForUser(projects, userId) {
  if (!userId) {
    return 0
  }

  return projects.filter((project) =>
    (project.users ?? []).some((projectUser) => projectUser.id === userId),
  ).length
}

function countByStatus(items, status) {
  return items.filter((item) => item.status === status).length
}

function toOptions(items, labelKey) {
  return items
    .filter((item) => item?.id)
    .map((item) => ({
      label: item[labelKey] ?? item.id,
      value: item.id,
    }))
}

function formatCount(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`
}

function formatValidation(value) {
  return value ?? NOT_VALIDATED
}

function toPercent(value, total) {
  if (!total) {
    return 0
  }

  return Math.round((value / total) * 100)
}

function findById(items, id) {
  return items.find((item) => item.id === id) ?? null
}

export function getInitials(value) {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase()
}

function formatShortDate(value) {
  if (!value) {
    return NO_VALUE
  }

  return new Intl.DateTimeFormat('es-CR', {
    day: '2-digit',
    month: 'short',
  }).format(new Date(value))
}

function formatDateTime(value) {
  if (!value) {
    return NO_VALUE
  }

  return new Intl.DateTimeFormat('es-CR', {
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

function getTime(value) {
  return value ? new Date(value).getTime() : 0
}
