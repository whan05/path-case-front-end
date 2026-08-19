export const DEFAULT_ROUTE = 'dashboard'

export const routeTitles = {
  dashboard: 'Dashboard',
  companies: 'Empresa',
  projects: 'Proyectos',
  modules: 'Modulos / Tests',
  cases: 'Casos de uso',
  caseDetail: 'Detalle de caso',
  progress: 'Ejecuciones',
  profile: 'Perfil',
}

export const navigationGroups = [
  {
    title: 'Workspace',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'DB' },
      { id: 'companies', label: 'Empresa', icon: 'EM' },
      { id: 'projects', label: 'Proyectos', icon: 'PR' },
      { id: 'modules', label: 'Modulos / Tests', icon: 'MT' },
      { id: 'cases', label: 'Casos de uso', icon: 'CU' },
      { id: 'progress', label: 'Ejecuciones', icon: 'EJ' },
    ],
  },
  {
    title: 'Cuenta',
    items: [{ id: 'profile', label: 'Perfil', icon: 'PF' }],
  },
]
