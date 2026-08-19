import Sidebar from './Sidebar'
import Topbar from './Topbar'

function WorkspaceLayout({
  activeSection,
  children,
  company,
  onNavigate,
  onOpenModal,
  onShowToast,
  user,
}) {
  return (
    <section className="app-shell" aria-label="Workspace Path Case">
      <Sidebar
        activeSection={activeSection}
        company={company}
        onNavigate={onNavigate}
        user={user}
      />
      <main className="main-panel">
        <Topbar
          activeSection={activeSection}
          company={company}
          onOpenQuickCreate={() => onOpenModal('quick')}
          onShowToast={onShowToast}
        />
        <div className="content">{children}</div>
      </main>
    </section>
  )
}

export default WorkspaceLayout
