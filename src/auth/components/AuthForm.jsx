import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Field } from '../../components/common'

function AuthForm({ authMode, error, status, onModeChange, onSubmit }) {
  const isRegister = authMode === 'register'
  const isLoading = status === 'loading'
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm({
    defaultValues: {
      email: '',
      fullName: '',
      password: '',
    },
  })

  useEffect(() => {
    reset()
  }, [authMode, reset])

  function submitForm(values) {
    const payload = {
      email: values.email.trim(),
      password: values.password,
    }

    if (isRegister) {
      payload.fullName = values.fullName.trim()
    }

    onSubmit(payload)
  }

  return (
    <div className="form-panel">
      <div className="auth-card">
        <p className="eyebrow">{isRegister ? 'Nuevo usuario' : 'Acceso seguro'}</p>
        <h2>{isRegister ? 'Crear cuenta' : 'Iniciar sesion'}</h2>
        <p>
          {isRegister
            ? 'Registra tu usuario para comenzar.'
            : 'Ingresa a tu espacio de trabajo de QA.'}
        </p>
        <form onSubmit={handleSubmit(submitForm)}>
          {isRegister ? (
            <Field
              error={errors.fullName?.message}
              id="register-name"
              label="Nombre completo"
              registration={register('fullName', {
                required: 'Ingresa el nombre completo',
              })}
              required
            />
          ) : null}
          <Field
            error={errors.email?.message}
            id={isRegister ? 'register-email' : 'login-email'}
            label="Correo"
            registration={register('email', {
              pattern: {
                message: 'Ingresa un correo valido',
                value: /^\S+@\S+\.\S+$/,
              },
              required: 'Ingresa el correo',
            })}
            required
            type="email"
          />
          <Field
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            error={errors.password?.message}
            id={isRegister ? 'register-password' : 'login-password'}
            label="Contrasena"
            registration={register('password', {
              minLength: {
                message: 'La contrasena debe tener al menos 6 caracteres',
                value: 6,
              },
              required: 'Ingresa la contrasena',
            })}
            required
            type="password"
          />
          {error ? <p className="form-error">{error}</p> : null}
          <button className="btn btn-primary btn-full" disabled={isLoading} type="submit">
            {isLoading
              ? 'Procesando...'
              : isRegister
                ? 'Registrarme'
                : 'Entrar a Path Case'}
          </button>
        </form>
        <p className="switch">
          {isRegister ? 'Ya tienes cuenta?' : 'No tienes cuenta?'}{' '}
          <button
            className="link-button"
            type="button"
            onClick={() => onModeChange(isRegister ? 'login' : 'register')}
          >
            {isRegister ? 'Iniciar sesion' : 'Crear usuario'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default AuthForm
