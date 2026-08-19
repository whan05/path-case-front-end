import { useMemo, useState } from 'react'
import { filterUseCases } from '../helpers'

function useUseCaseFilters(useCases = []) {
  const [caseSearch, setCaseSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('Todos los estados')
  const [securityFilter, setSecurityFilter] = useState('Seguridad: todos')

  const filteredUseCases = useMemo(() => {
    return filterUseCases(useCases, {
      search: caseSearch,
      security: securityFilter,
      status: statusFilter,
    })
  }, [caseSearch, securityFilter, statusFilter, useCases])

  return {
    caseSearch,
    filteredUseCases,
    securityFilter,
    setCaseSearch,
    setSecurityFilter,
    setStatusFilter,
    statusFilter,
  }
}

export default useUseCaseFilters
