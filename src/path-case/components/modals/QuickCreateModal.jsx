import { quickActions } from '../../helpers'
import ModalShell from './ModalShell'

function QuickCreateModal({ onClose, onSelect }) {
  return (
    <ModalShell onClose={onClose} title="Crear nuevo">
      <div className="quick-grid">
        {quickActions.map((action) => (
          <button
            className="quick-action"
            key={action.modal}
            type="button"
            onClick={() => onSelect(action.modal)}
          >
            <span className="pill">{action.code}</span>
            <strong>{action.title}</strong>
            <span>{action.description}</span>
          </button>
        ))}
      </div>
    </ModalShell>
  )
}

export default QuickCreateModal
