const AUTH_TOKEN_KEY = 'path-case.auth.token'
const AUTH_USER_KEY = 'path-case.auth.user'

function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage)
}

export function getStoredAuthToken() {
  if (!canUseStorage()) {
    return null
  }

  return window.localStorage.getItem(AUTH_TOKEN_KEY)
}

export function getStoredAuthUser() {
  if (!canUseStorage()) {
    return null
  }

  const value = window.localStorage.getItem(AUTH_USER_KEY)

  if (!value) {
    return null
  }

  try {
    return JSON.parse(value)
  } catch {
    window.localStorage.removeItem(AUTH_USER_KEY)
    return null
  }
}

export function persistAuthSession({ token, user }) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(AUTH_TOKEN_KEY, token)
  window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))
}

export function clearAuthSession() {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.removeItem(AUTH_TOKEN_KEY)
  window.localStorage.removeItem(AUTH_USER_KEY)
}
