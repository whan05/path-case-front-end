function StateMessage({ children, variant = 'default' }) {
  return <div className={`state-message state-message-${variant}`}>{children}</div>
}

export default StateMessage
