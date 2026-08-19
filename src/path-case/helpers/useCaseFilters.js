export function filterUseCases(useCases, filters) {
  const normalizedSearch = filters.search.trim().toLowerCase()

  return useCases.filter((useCase) => {
    const matchesSearch =
      !normalizedSearch ||
      useCase.id.toLowerCase().includes(normalizedSearch) ||
      useCase.title.toLowerCase().includes(normalizedSearch) ||
      useCase.module.toLowerCase().includes(normalizedSearch)
    const matchesStatus =
      filters.status === 'Todos los estados' || useCase.status === filters.status
    const matchesSecurity =
      filters.security === 'Seguridad: todos' || useCase.security === filters.security

    return matchesSearch && matchesStatus && matchesSecurity
  })
}
