import { Field, PageHead } from '../../components/common'

function ProfilePage({ company, onLogout, user }) {
  return (
    <section>
      <PageHead
        action={
          <button className="btn btn-danger" type="button" onClick={onLogout}>
            Cerrar sesion
          </button>
        }
        description="Informacion del usuario autenticado."
        title="Perfil"
      />

      <article className="card profile-card">
        <div className="split-fields">
          <Field
            defaultValue={user?.fullName ?? ''}
            disabled
            id="profile-name"
            label="Nombre completo"
          />
          <Field
            defaultValue={user?.email ?? ''}
            disabled
            id="profile-email"
            label="Email"
            type="email"
          />
          <Field
            defaultValue={company?.hasCompany ? company.name : ''}
            disabled
            id="profile-company"
            label="Empresa"
          />
          <Field
            defaultValue={user?.isActive === false ? 'Inactivo' : 'Activo'}
            disabled
            id="profile-status"
            label="Estado"
          />
        </div>
      </article>
    </section>
  )
}

export default ProfilePage
