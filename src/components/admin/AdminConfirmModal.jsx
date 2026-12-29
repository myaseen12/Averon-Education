import { AlertTriangle, X } from 'lucide-react'
import { Button } from '../ui'

export default function AdminConfirmModal({
  isOpen,
  title,
  subtitle = 'Irreversible action',
  message,
  onConfirm,
  onCancel,
  confirmText = 'Delete Record',
  isProcessing = false,
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-xs">
      <div className="w-full max-w-md border border-line bg-white p-6 shadow-2xl animate-fade-in">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-red-100 text-red-700">
              <AlertTriangle className="size-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-navy">{title || 'Confirm Deletion'}</h3>
              <p className="text-xs text-muted">{subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isProcessing}
            className="text-muted hover:text-navy transition-colors p-1"
            aria-label="Close modal"
          >
            <X className="size-5" />
          </button>
        </div>

        <p className="mt-4 text-sm text-charcoal leading-relaxed">
          {message || 'Are you sure you want to delete this record? This will permanently remove it from the database.'}
        </p>

        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-line">
          <Button variant="ghost" size="sm" onClick={onCancel} disabled={isProcessing}>
            Cancel
          </Button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isProcessing}
            className="rounded-sm bg-red-600 px-4 py-2 text-xs font-semibold text-white tracking-wider uppercase hover:bg-red-700 transition-colors focus-visible:outline-2 focus-visible:outline-red-600 disabled:opacity-50"
          >
            {isProcessing ? 'Processing...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
