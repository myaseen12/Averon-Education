import { useId } from 'react'
import { AlertCircle } from 'lucide-react'

/**
 * Accessible Text Input component for BZ Education.
 */
export function Input({
  label,
  id: customId,
  name,
  type = 'text',
  error,
  hint,
  required = false,
  className = '',
  disabled = false,
  ...props
}) {
  const generatedId = useId()
  const id = customId || generatedId
  const errorId = `${id}-error`
  const hintId = `${id}-hint`

  return (
    <div className="field">
      {label && (
        <label htmlFor={id} className="field-label">
          <span>
            {label}
            {required && <span className="field-required" aria-hidden="true">*</span>}
          </span>
          {required && <span className="sr-only">(required)</span>}
        </label>
      )}

      <input
        id={id}
        name={name}
        type={type}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={[error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined}
        className={['field-control', className].filter(Boolean).join(' ')}
        {...props}
      />

      {hint && !error && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

/**
 * Accessible Textarea component for BZ Education.
 */
export function Textarea({
  label,
  id: customId,
  name,
  error,
  hint,
  required = false,
  rows = 4,
  className = '',
  disabled = false,
  ...props
}) {
  const generatedId = useId()
  const id = customId || generatedId
  const errorId = `${id}-error`
  const hintId = `${id}-hint`

  return (
    <div className="field">
      {label && (
        <label htmlFor={id} className="field-label">
          <span>
            {label}
            {required && <span className="field-required" aria-hidden="true">*</span>}
          </span>
          {required && <span className="sr-only">(required)</span>}
        </label>
      )}

      <textarea
        id={id}
        name={name}
        rows={rows}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={[error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined}
        className={['field-control textarea-control', className].filter(Boolean).join(' ')}
        {...props}
      />

      {hint && !error && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

/**
 * Accessible Select component with brand styling.
 */
export function Select({
  label,
  id: customId,
  name,
  options = [],
  placeholder = 'Select an option',
  error,
  hint,
  required = false,
  className = '',
  disabled = false,
  ...props
}) {
  const generatedId = useId()
  const id = customId || generatedId
  const errorId = `${id}-error`
  const hintId = `${id}-hint`

  return (
    <div className="field">
      {label && (
        <label htmlFor={id} className="field-label">
          <span>
            {label}
            {required && <span className="field-required" aria-hidden="true">*</span>}
          </span>
          {required && <span className="sr-only">(required)</span>}
        </label>
      )}

      <select
        id={id}
        name={name}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={[error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined}
        className={['field-control select-control', className].filter(Boolean).join(' ')}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => {
          const val = typeof opt === 'string' ? opt : opt.value
          const txt = typeof opt === 'string' ? opt : opt.label
          return (
            <option key={val} value={val}>
              {txt}
            </option>
          )
        })}
      </select>

      {hint && !error && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

/**
 * Accessible Checkbox component with brand accent styling.
 */
export function Checkbox({
  label,
  id: customId,
  name,
  error,
  hint,
  required = false,
  className = '',
  disabled = false,
  ...props
}) {
  const generatedId = useId()
  const id = customId || generatedId
  const errorId = `${id}-error`

  return (
    <div className="field">
      <label htmlFor={id} className={['check-field', className].filter(Boolean).join(' ')}>
        <input
          id={id}
          name={name}
          type="checkbox"
          disabled={disabled}
          required={required}
          aria-invalid={Boolean(error)}
          className="check-input"
          {...props}
        />
        <span>
          {label}
          {required && <span className="field-required" aria-hidden="true">*</span>}
        </span>
      </label>

      {hint && !error && <p className="field-hint ml-7">{hint}</p>}

      {error && (
        <p id={errorId} className="field-error ml-7" role="alert">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

/**
 * Form Panel Container for grouping fields with the brand's signature gold rule.
 */
export function FormPanel({ as: Tag = 'form', className = '', children, ...props }) {
  return (
    <Tag className={['form-panel', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </Tag>
  )
}
