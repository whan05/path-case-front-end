import { useEffect, useState } from 'react'

function useToast() {
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) {
      return undefined
    }

    const timerId = window.setTimeout(() => setToast(''), 2200)

    return () => window.clearTimeout(timerId)
  }, [toast])

  return {
    toast,
    showToast: setToast,
  }
}

export default useToast
