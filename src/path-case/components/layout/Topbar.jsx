import { routeTitles } from '../../routes'

function Topbar({ activeSection, company, onOpenQuickCreate, onShowToast }) {
  const companyName = company?.hasCompany ? company.name : 'Sin empresa'

  return (
    <header className="topbar">
      <p className="crumb">
        {companyName} / <strong>{routeTitles[activeSection]}</strong>
      </p>
      <div className="top-actions">
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => onShowToast('Token JWT activo - sesion segura')}
        >
          JWT activo
        </button>
        <button className="btn btn-primary" type="button" onClick={onOpenQuickCreate}>
          + Nuevo
        </button>
      </div>
    </header>
  )
}

export default Topbar
