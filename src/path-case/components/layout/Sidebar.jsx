import { BrandIcon } from '../../../components/brand'
import { getInitials } from '../../helpers'
import { navigationGroups } from '../../routes'

function Sidebar({ activeSection, company, onNavigate, user }) {
  const userName = user?.fullName ?? user?.email ?? 'Usuario'
  const companyName = company?.hasCompany ? company.name : 'Sin empresa'

  return (
    <aside className="sidebar">
      <div className="side-brand">
        <BrandIcon />
        <span>Path Case</span>
      </div>

      {navigationGroups.map((group) => (
        <div key={group.title}>
          <p className="nav-section">{group.title}</p>
          <nav aria-label={group.title}>
            {group.items.map((item) => (
              <button
                aria-current={activeSection === item.id ? 'page' : undefined}
                className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
              >
                <span className="nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      ))}

      <div className="sidebar-footer">
        <div className="user-chip">
          <div className="avatar" aria-hidden="true">
            {getInitials(userName)}
          </div>
          <div>
            <strong>{userName}</strong>
            <small>{companyName}</small>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
