export function getApiErrorMessage(error) {
  const responseMessage = error?.response?.data?.message

  if (Array.isArray(responseMessage)) {
    return responseMessage.join(', ')
  }

  if (responseMessage) {
    return responseMessage
  }

  if (error?.message) {
    return error.message
  }

  return 'No se pudo completar la operacion. Intentalo nuevamente.'
}
