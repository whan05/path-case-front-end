import { CardGrid, PageHead, ResourceCard, StateMessage } from '../../components/common'

function ProjectsPage({ projects, onNavigate, onOpenModal }) {
  return (
    <section>
      <PageHead
        action={
          <div className="page-actions">
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => onOpenModal('projectUser')}
            >
              Asignar usuario
            </button>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => onOpenModal('project')}
            >
              + Crear proyecto
            </button>
          </div>
        }
        description="Proyectos disponibles para tu empresa y usuario."
        title="Proyectos"
      />
      {projects.length ? (
        <CardGrid>
          {projects.map((project) => (
            <ResourceCard
              description={project.description}
              isMuted={project.isMuted}
              key={project.id}
              metaLeft={project.modules}
              metaRight={project.cases}
              onClick={() => onNavigate('modules', { projectId: project.id })}
              tag={project.status}
              title={project.name}
            />
          ))}
        </CardGrid>
      ) : (
        <StateMessage>No hay proyectos disponibles.</StateMessage>
      )}
    </section>
  )
}

export default ProjectsPage
