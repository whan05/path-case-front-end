function ModalShell({ children, onClose, title }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        aria-labelledby="modal-title"
        aria-modal="true"
        className="modal"
        role="dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <h3 id="modal-title">{title}</h3>
          <button
            aria-label="Cerrar modal"
            className="btn btn-ghost icon-btn"
            type="button"
            onClick={onClose}
          >
            x
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </section>
    </div>
  )
}

export default ModalShell
