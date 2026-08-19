import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { Field } from '../../../components/common'
import ModalShell from './ModalShell'

function EntityModal({ isSaving = false, modal, onClose, onSubmit }) {
  const defaultValues = useMemo(() => getDefaultValues(modal?.fields ?? []), [modal])
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm({ defaultValues })

  useEffect(() => {
    reset(defaultValues)
  }, [defaultValues, reset])

  if (!modal) {
    return null
  }

  return (
    <ModalShell onClose={onClose} title={modal.title}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={modal.fields.length > 4 ? 'split-fields' : ''}>
          {modal.fields.map((field) => (
            <Field
              key={field.id}
              {...field}
              error={errors[field.name]?.message}
              registration={
                field.name
                  ? register(field.name, {
                      required: field.required
                        ? `${field.label ?? 'Este campo'} es requerido`
                        : false,
                    })
                  : undefined
              }
            />
          ))}
        </div>
        {modal.helper ? <p className="modal-helper">{modal.helper}</p> : null}
        <div className="modal-foot">
          <button className="btn btn-ghost" type="button" onClick={onClose}>
            Cancelar
          </button>
          <button
            className="btn btn-primary"
            disabled={modal.disabled || isSaving}
            type="submit"
          >
            {isSaving ? 'Guardando...' : modal.submitLabel}
          </button>
        </div>
      </form>
    </ModalShell>
  )
}

function getDefaultValues(fields) {
  return Object.fromEntries(
    fields
      .filter((field) => field.name)
      .map((field) => [field.name, field.defaultValue ?? '']),
  )
}

export default EntityModal
