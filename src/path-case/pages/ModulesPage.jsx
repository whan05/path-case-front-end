import { CardGrid, PageHead, ResourceCard, StateMessage } from '../../components/common'

function ModulesPage({ modules, selectedProject, onNavigate, onOpenModal }) {
  return (
    <section>
      <PageHead
        action={
          <button className="btn btn-primary" type="button" onClick={() => onOpenModal('module')}>
            + Nuevo modulo
          </button>
        }
        description={
          selectedProject
            ? `Suites de pruebas del proyecto ${selectedProject.name}.`
            : 'Suites de pruebas disponibles.'
        }
        title="Modulos / Tests"
      />
      {modules.length ? (
        <CardGrid>
          {modules.map((module) => (
            <ResourceCard
              description={module.description}
              key={module.id}
              metaLeft={module.cases}
              metaRight={module.progress}
              onClick={() =>
                onNavigate('cases', {
                  projectId: module.projectId,
                  testId: module.id,
                })
              }
              tag={module.code}
              title={module.name}
            />
          ))}
        </CardGrid>
      ) : (
        <StateMessage>No hay modulos para mostrar.</StateMessage>
      )}
    </section>
  )
}

export default ModulesPage
