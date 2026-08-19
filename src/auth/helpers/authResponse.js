export function normalizeAuthResponse(response) {
  const token = response?.token || response?.accessToken || response?.access_token
  const user =
    response?.user ||
    response?.userWithoutPassword ||
    response?.data?.user ||
    response?.data?.userWithoutPassword ||
    null

  if (!token) {
    throw new Error('La respuesta de autenticacion no incluyo token.')
  }

  return {
    token,
    user: user || removeTokenFields(response),
  }
}

function removeTokenFields(response) {
  if (!response || typeof response !== 'object') {
    return null
  }

  const user = { ...response }

  delete user.access_token
  delete user.accessToken
  delete user.token

  return user
}
