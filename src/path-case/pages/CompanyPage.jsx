import { Badge, Card, PageHead, StateMessage } from '../../components/common'

function CompanyPage({ company, onOpenModal }) {
  return (
    <section>
      <PageHead
        action={
          <div className="page-actions">
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => onOpenModal('companyUser')}
            >
              Asignar usuario
            </button>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => onOpenModal('company')}
            >
              {company.hasCompany ? 'Editar empresa' : 'Crear empresa'}
            </button>
          </div>
        }
        description="Administra la compania asociada al usuario autenticado."
        title="Empresa"
      />

      <article className="card company-summary">
        <div className="company-logo">{company.initials}</div>
        <div>
          <h2>{company.name}</h2>
          <p>{company.description}</p>
        </div>
      </article>

      <Card
        className="stack-top"
        title="Usuarios de la empresa"
      >
        {company.users.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Email</th>
                  <th>Estado</th>
                  <th>Proyectos</th>
                </tr>
              </thead>
              <tbody>
                {company.users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <Badge label={user.status} />
                    </td>
                    <td>{user.projects}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <StateMessage>No hay usuarios para mostrar.</StateMessage>
        )}
      </Card>
    </section>
  )
}

export default CompanyPage
