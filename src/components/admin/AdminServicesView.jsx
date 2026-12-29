import { Edit2, Plus, CheckCircle2, ShieldAlert, Trash2, AlertCircle } from 'lucide-react'
import { Button } from '../ui'

export default function AdminServicesView({
  services = [],
  isSaving = false,
  saveError = '',
  saveSuccess = '',
  onCreateService,
  onEditService,
  onDeleteService,
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border border-line bg-white p-6 shadow-rest">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Academic Offerings</span>
            <h2 className="type-title text-navy mt-1">Services Management</h2>
            <p className="type-small text-muted">
              Manage public service descriptions, scope highlights, imagery, and academic compliance disclosures.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {saveSuccess && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xs">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>{saveSuccess}</span>
              </span>
            )}
            <Button
              variant="primary"
              size="sm"
              icon={Plus}
              onClick={onCreateService}
              disabled={isSaving}
            >
              Add Service
            </Button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-muted border border-line bg-ivory/60 px-3.5 py-2.5 rounded-xs">
          <ShieldAlert className="size-4 text-gold shrink-0" />
          <span>
            Editorial policy: Assignment support must focus on tutoring, proofreading, and feedback; Examination Coordination must never imply university exam authority.
          </span>
        </div>

        {saveError && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 border border-red-300 bg-red-50 p-3.5 text-xs font-semibold text-red-900"
          >
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
            <span>{saveError}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {services.map((svc, index) => (
          <div
            key={svc.id}
            className="border border-line bg-white p-6 shadow-rest flex flex-col lg:flex-row lg:items-start justify-between gap-6 transition-all hover:border-gold/50"
          >
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-bold text-navy bg-navy/5 px-2 py-0.5 border border-line">
                  0{index + 1}
                </span>
                <span className="type-eyebrow">{svc.tag}</span>
                <h3 className="font-heading text-lg font-bold text-navy">{svc.title}</h3>
              </div>

              <p className="text-sm text-charcoal font-medium leading-relaxed">
                {svc.summary}
              </p>

              <p className="text-xs text-muted leading-relaxed whitespace-pre-wrap">
                {svc.fullDescription}
              </p>

              {svc.complianceNote && (
                <div className="p-3 border border-amber-200 bg-amber-50/60 text-[11px] text-amber-950">
                  {svc.complianceNote}
                </div>
              )}

              <div className="pt-3 border-t border-line">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-heading block mb-2">
                  Included Scope:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal">
                  {Array.isArray(svc.included) &&
                    svc.included.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="size-3.5 text-gold shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            <div className="flex lg:flex-col items-center lg:items-end gap-2 shrink-0">
              <Button
                variant="secondary"
                size="sm"
                icon={Edit2}
                onClick={() => onEditService(svc)}
                disabled={isSaving}
              >
                Edit Service
              </Button>
              {onDeleteService && (
                <button
                  type="button"
                  onClick={() => onDeleteService(svc)}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 rounded-xs border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="size-3.5" />
                  <span>Delete</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
