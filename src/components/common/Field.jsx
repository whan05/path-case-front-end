function Field({
  defaultValue,
  disabled = false,
  autoComplete,
  error,
  id,
  label,
  name,
  options = [],
  placeholder,
  registration,
  required = false,
  rows = 3,
  type = 'text',
}) {
  const normalizedOptions = options.map((option) =>
    typeof option === 'string' ? { label: option, value: option } : option,
  )

  if (type === 'hidden') {
    return (
      <input
        defaultValue={defaultValue ?? ''}
        name={name}
        type="hidden"
        {...registration}
      />
    )
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {type === 'textarea' ? (
        <textarea
          defaultValue={defaultValue}
          disabled={disabled}
          id={id}
          name={name}
          placeholder={placeholder}
          required={required}
          rows={rows}
          aria-invalid={error ? 'true' : undefined}
          {...registration}
        />
      ) : null}
      {type === 'select' ? (
        <select
          defaultValue={defaultValue ?? ''}
          disabled={disabled || normalizedOptions.length === 0}
          id={id}
          name={name}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          {...registration}
        >
          {placeholder ? (
            <option disabled value="">
              {placeholder}
            </option>
          ) : null}
          {normalizedOptions.map((option) => (
            <option
              disabled={Boolean(option.disabled)}
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      ) : null}
      {type !== 'textarea' && type !== 'select' ? (
        <input
          defaultValue={defaultValue}
          disabled={disabled}
          autoComplete={autoComplete}
          id={id}
          name={name}
          placeholder={placeholder}
          required={required}
          type={type}
          aria-invalid={error ? 'true' : undefined}
          {...registration}
        />
      ) : null}
      {error ? <small className="field-error">{error}</small> : null}
    </div>
  )
}

export default Field
