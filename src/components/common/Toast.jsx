function Toast({ message }) {
  return (
    <div aria-live="polite" className={`toast ${message ? 'show' : ''}`}>
      {message}
    </div>
  )
}

export default Toast
