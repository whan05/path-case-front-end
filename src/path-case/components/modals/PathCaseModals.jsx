import EntityModal from './EntityModal'
import QuickCreateModal from './QuickCreateModal'

function PathCaseModals({
  activeModal,
  isSaving,
  modalContent,
  onClose,
  onSelect,
  onSubmit,
}) {
  if (activeModal === 'quick') {
    return <QuickCreateModal onClose={onClose} onSelect={onSelect} />
  }

  if (activeModal) {
    return (
      <EntityModal
        modal={modalContent[activeModal]}
        isSaving={isSaving}
        onClose={onClose}
        onSubmit={onSubmit}
      />
    )
  }

  return null
}

export default PathCaseModals
