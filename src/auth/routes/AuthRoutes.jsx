import { AuthPage } from '../pages'

function AuthRoutes({ authMode, error, status, onAuthModeChange, onAuthSubmit }) {
  return (
    <AuthPage
      authMode={authMode}
      error={error}
      status={status}
      onModeChange={onAuthModeChange}
      onSubmit={onAuthSubmit}
    />
  )
}

export default AuthRoutes
