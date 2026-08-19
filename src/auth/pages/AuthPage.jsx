import { AuthBrandPanel, AuthForm } from '../components'

function AuthPage({ authMode, error, status, onModeChange, onSubmit }) {
  return (
    <section className="auth-shell" aria-label="Autenticacion">
      <AuthBrandPanel />
      <AuthForm
        authMode={authMode}
        error={error}
        status={status}
        onModeChange={onModeChange}
        onSubmit={onSubmit}
      />
    </section>
  )
}

export default AuthPage
