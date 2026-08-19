import {
  Card,
  PageHead,
  ProgressBar,
  ProgressRow,
  StatCard,
} from '../../components/common'
import { ActivityTable } from '../components/tables'

function DashboardPage({ overview, onNavigate }) {
  const { moduleProgress, recentActivity, stats, validationProgress } = overview

  return (
    <section>
      <PageHead
        description="Vista ejecutiva de los proyectos de QA disponibles."
        title="Dashboard QA"
      />

      <div className="stats">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      <div className="grid-2">
        <Card title="Progreso por modulo">
          <div className="progress-list">
            {moduleProgress.map((module) => (
              <ProgressRow key={module.name} label={module.name} value={module.value} />
            ))}
          </div>
        </Card>

        <Card title="Validaciones">
          <div className="validation-list">
            {validationProgress.map((item) => (
              <div className="validation-item" key={item.label}>
                <div className="split-line">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
                <ProgressBar tone={item.tone} value={item.progress} />
              </div>
            ))}
            <p className="helper-text">
              Las validaciones de seguridad, rendimiento y el estado general se
              registran de forma independiente.
            </p>
          </div>
        </Card>
      </div>

      <Card
        action={
          <button className="btn btn-ghost" type="button" onClick={() => onNavigate('progress')}>
            Ver todo
          </button>
        }
        className="stack-top"
        title="Actividad reciente"
      >
        <ActivityTable rows={recentActivity} />
      </Card>
    </section>
  )
}

export default DashboardPage
