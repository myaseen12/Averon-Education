import { useId, useRef, useState } from 'react'
import { AlertCircle, UploadCloud, FileText, X } from 'lucide-react'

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
 * Accessible Radio component with brand accent styling.
 */
export function Radio({
  label,
  id: customId,
  name,
  value,
  checked,
  onChange,
  error,
  hint,
  required = false,
  className = '',
  disabled = false,
  ...props
}) {
  const generatedId = useId()
  const id = customId || generatedId

  return (
    <div className="field">
      <label htmlFor={id} className={['radio-field', className].filter(Boolean).join(' ')}>
        <input
          id={id}
          name={name}
          type="radio"
          value={value}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className="radio-input"
          {...props}
        />
        <span>
          {label}
          {required && <span className="field-required" aria-hidden="true">*</span>}
        </span>
      </label>
      {hint && !error && <p className="field-hint ml-7">{hint}</p>}
    </div>
  )
}

/**
 * Accessible File Upload Dropzone component for academic documents, transcripts, and portfolios.
 */
export function FileInput({
  label,
  id: customId,
  name,
  accept,
  error,
  hint = 'PDF, DOCX, PNG, or JPG up to 10 MB',
  required = false,
  disabled = false,
  onChange,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const id = customId || generatedId
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const inputRef = useRef(null)
  const [selectedFileName, setSelectedFileName] = useState('')

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFileName(file.name)
    } else {
      setSelectedFileName('')
    }
    if (onChange) onChange(e)
  }

  const handleClear = (e) => {
    e.stopPropagation()
    if (inputRef.current) {
      inputRef.current.value = ''
    }
    setSelectedFileName('')
    if (onChange) {
      onChange({ target: { files: [] } })
    }
  }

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

      <div
        className={['file-dropzone', className].filter(Boolean).join(' ')}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        aria-invalid={Boolean(error)}
        aria-describedby={[error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined}
      >
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          accept={accept}
          disabled={disabled}
          required={required}
          className="sr-only"
          onChange={handleFileChange}
          {...props}
        />

        {selectedFileName ? (
          <div className="flex items-center gap-3 text-sm text-navy">
            <FileText className="size-5 text-gold shrink-0" aria-hidden="true" />
            <span className="font-medium truncate max-w-xs">{selectedFileName}</span>
            <button
              type="button"
              onClick={handleClear}
              className="p-1 hover:text-error transition-colors rounded"
              title="Remove file"
              aria-label="Remove attached file"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <>
            <UploadCloud className="size-8 text-gold" aria-hidden="true" />
            <div className="text-sm">
              <span className="font-semibold text-navy hover:underline">Click to attach file</span>
              <span className="text-muted"> or drag and drop</span>
            </div>
            <p id={hintId} className="text-xs text-muted">
              {hint}
            </p>
          </>
        )}
      </div>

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
 * Form Panel Container for grouping fields with the brand's signature gold rule.
 */
export function FormPanel({ as: Tag = 'form', className = '', children, ...props }) {
  return (
    <Tag className={['form-panel', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </Tag>
  )
}
