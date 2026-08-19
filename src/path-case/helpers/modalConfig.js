const statusOptions = ['Aceptado', 'Pendiente', 'Rechazado']
const validationOptions = ['Passed', 'Failed', 'N/A']

export function getModalContent(viewModel) {
  const assignmentCompanyOptions = viewModel.assignmentCompanyOptions
  const assignableUserOptions = viewModel.assignableUserOptions
  const projectOptions = viewModel.projectOptions
  const projectAssignableUserOptions = viewModel.projectAssignableUserOptions
  const testOptions = viewModel.testOptions
  const testCaseOptions = viewModel.testCaseOptions
  const userOptions = viewModel.userOptions
  const hasSeveralCompanies = assignmentCompanyOptions.length > 1

  return {
    company: {
      fields: [
        {
          defaultValue: viewModel.company.hasCompany ? viewModel.company.name : '',
          id: 'company-name',
          label: 'Nombre',
          name: 'name',
          placeholder: 'Nombre de la empresa',
          required: true,
        },
      ],
      submitLabel: viewModel.company.hasCompany ? 'Guardar' : 'Crear',
      success: viewModel.company.hasCompany ? 'Empresa actualizada' : 'Empresa creada',
      title: viewModel.company.hasCompany ? 'Editar empresa' : 'Crear empresa',
    },
    companyUser: {
      disabled: assignmentCompanyOptions.length === 0 || assignableUserOptions.length === 0,
      fields: [
        hasSeveralCompanies
          ? {
              defaultValue: assignmentCompanyOptions[0]?.value ?? '',
              id: 'assign-company',
              label: 'Empresa',
              name: 'companyId',
              options: assignmentCompanyOptions,
              placeholder: 'Selecciona una empresa',
              required: true,
              type: 'select',
            }
          : {
              defaultValue: assignmentCompanyOptions[0]?.value ?? viewModel.company.id ?? '',
              id: 'assign-company',
              name: 'companyId',
              type: 'hidden',
            },
        {
          id: 'assign-user',
          label: 'Usuario',
          name: 'userId',
          options: userOptions,
          placeholder: 'Selecciona un usuario',
          required: true,
          type: 'select',
        },
      ],
      helper: getAssignmentHelper(assignmentCompanyOptions, assignableUserOptions),
      submitLabel: 'Asignar',
      success: 'Usuario asignado a la empresa',
      title: 'Asignar usuario a empresa',
    },
    project: {
      disabled: !viewModel.company.hasCompany,
      fields: [
        {
          id: 'project-name',
          label: 'Nombre',
          name: 'name',
          placeholder: 'Nombre del proyecto',
          required: true,
        },
        {
          id: 'project-description',
          label: 'Descripcion',
          name: 'description',
          rows: 3,
          type: 'textarea',
        },
      ],
      helper: viewModel.company.hasCompany
        ? null
        : 'Necesitas una empresa asociada para crear proyectos.',
      submitLabel: 'Crear',
      success: 'Proyecto creado',
      title: 'Crear proyecto',
    },
    projectUser: {
      disabled:
        projectOptions.length === 0 ||
        projectAssignableUserOptions.every((option) => option.disabled),
      fields: [
        {
          defaultValue: viewModel.selectedProjectId ?? projectOptions[0]?.value ?? '',
          id: 'assign-project',
          label: 'Proyecto',
          name: 'projectId',
          options: projectOptions,
          placeholder: 'Selecciona un proyecto',
          required: true,
          type: 'select',
        },
        {
          id: 'assign-project-user',
          label: 'Usuario',
          name: 'userId',
          options: projectAssignableUserOptions,
          placeholder: 'Selecciona un usuario',
          required: true,
          type: 'select',
        },
      ],
      helper: getProjectAssignmentHelper(projectOptions, projectAssignableUserOptions),
      submitLabel: 'Asignar',
      success: 'Usuario asignado al proyecto',
      title: 'Asignar usuario a proyecto',
    },
    module: {
      disabled: projectOptions.length === 0,
      fields: [
        {
          defaultValue: viewModel.selectedProjectId ?? '',
          id: 'module-project',
          label: 'Proyecto',
          name: 'projectId',
          options: projectOptions,
          placeholder: 'Selecciona un proyecto',
          required: true,
          type: 'select',
        },
        {
          id: 'module-name',
          label: 'Nombre',
          name: 'name',
          placeholder: 'Nombre del modulo',
          required: true,
        },
        {
          id: 'module-description',
          label: 'Descripcion',
          name: 'description',
          rows: 3,
          type: 'textarea',
        },
      ],
      helper: projectOptions.length ? null : 'Necesitas un proyecto para crear modulos.',
      submitLabel: 'Crear',
      success: 'Modulo creado',
      title: 'Nuevo modulo / Test',
    },
    case: {
      disabled: testOptions.length === 0,
      fields: [
        {
          id: 'case-title',
          label: 'Titulo',
          name: 'title',
          placeholder: 'Titulo del caso de uso',
          required: true,
        },
        {
          id: 'case-description',
          label: 'Descripcion',
          name: 'description',
          rows: 4,
          type: 'textarea',
        },
        {
          defaultValue: viewModel.selectedTestId ?? '',
          id: 'case-module',
          label: 'Modulo / Test',
          name: 'testId',
          options: testOptions,
          placeholder: 'Selecciona un modulo',
          required: true,
          type: 'select',
        },
      ],
      helper: testOptions.length
        ? 'El ID se genera automaticamente segun empresa, proyecto y consecutivo.'
        : 'Necesitas un modulo para crear casos.',
      submitLabel: 'Crear caso',
      success: 'Caso creado con ID automatico',
      title: 'Nuevo caso de uso',
    },
    progress: {
      disabled: testCaseOptions.length === 0,
      fields: [
        {
          defaultValue: viewModel.selectedCaseDetail?.id ?? '',
          id: 'progress-case',
          label: 'Caso de uso',
          name: 'testCaseId',
          options: testCaseOptions,
          placeholder: 'Selecciona un caso',
          required: true,
          type: 'select',
        },
        {
          defaultValue: 'Pendiente',
          id: 'progress-status',
          label: 'Estado general',
          name: 'status',
          options: statusOptions,
          required: true,
          type: 'select',
        },
        {
          defaultValue: 'Passed',
          id: 'progress-security',
          label: 'Validacion seguridad',
          name: 'securityValidation',
          options: validationOptions,
          required: true,
          type: 'select',
        },
        {
          defaultValue: 'Passed',
          id: 'progress-performance',
          label: 'Validacion performance',
          name: 'performanceValidation',
          options: validationOptions,
          required: true,
          type: 'select',
        },
        {
          id: 'progress-evidence',
          label: 'Evidencia',
          name: 'evidence',
          placeholder: 'URL o referencia',
        },
        {
          id: 'progress-security-notes',
          label: 'Notas de seguridad',
          name: 'securityNotes',
          rows: 2,
          type: 'textarea',
        },
        {
          id: 'progress-notes',
          label: 'Notas generales',
          name: 'generalNotes',
          rows: 2,
          type: 'textarea',
        },
      ],
      helper: testCaseOptions.length
        ? 'El tester se asigna automaticamente con el usuario autenticado.'
        : 'Necesitas un caso para registrar ejecuciones.',
      submitLabel: 'Guardar ejecucion',
      success: 'Ejecucion registrada y caso sincronizado',
      title: 'Registrar ejecucion',
    },
  }
}

export const quickActions = [
  {
    code: 'COMPANY',
    description: 'Crear o actualizar la empresa asociada.',
    modal: 'company',
    title: 'Empresa',
  },
  {
    code: 'USER',
    description: 'Asignar un usuario existente a una empresa.',
    modal: 'companyUser',
    title: 'Asignar usuario',
  },
  {
    code: 'PROJECT',
    description: 'Nuevo proyecto dentro de la empresa.',
    modal: 'project',
    title: 'Proyecto',
  },
  {
    code: 'ACCESS',
    description: 'Asignar un usuario a un proyecto.',
    modal: 'projectUser',
    title: 'Asignar proyecto',
  },
  {
    code: 'TEST',
    description: 'Nueva suite dentro de un proyecto.',
    modal: 'module',
    title: 'Modulo',
  },
  {
    code: 'CASE',
    description: 'Nuevo caso individual con ID automatico.',
    modal: 'case',
    title: 'Caso de uso',
  },
  {
    code: 'RUN',
    description: 'Registrar estado, validaciones y evidencia.',
    modal: 'progress',
    title: 'Ejecucion',
  },
]

function getAssignmentHelper(companyOptions, assignableUserOptions) {
  if (!companyOptions.length) {
    return 'No hay empresas disponibles para asignar usuarios.'
  }

  if (!assignableUserOptions.length) {
    return 'No hay usuarios sin empresa disponibles para asignar.'
  }

  return 'Los usuarios que ya tienen empresa se muestran en la lista, pero no se pueden reasignar.'
}

function getProjectAssignmentHelper(projectOptions, userOptions) {
  if (!projectOptions.length) {
    return 'No hay proyectos disponibles para asignar usuarios.'
  }

  if (!userOptions.length) {
    return 'No hay usuarios disponibles.'
  }

  if (userOptions.every((option) => option.disabled)) {
    return 'No hay usuarios activos de tu empresa disponibles para asignar.'
  }

  return 'Solo se pueden asignar usuarios activos que pertenezcan a la misma empresa.'
}
