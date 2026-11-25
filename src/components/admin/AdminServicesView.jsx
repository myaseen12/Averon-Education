import { Edit2, CheckCircle2, ShieldAlert } from 'lucide-react'
import { Button } from '../ui'

export default function AdminServicesView({ services = [], onEditService }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border border-line bg-white p-6 shadow-rest">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Academic Offerings</span>
            <h3 className="type-title text-navy mt-1">Services Management</h3>
            <p className="type-small text-muted">
              Configure editorial descriptions, curricula details, and scope for all public advisory services.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted border border-line bg-surface/50 px-3 py-1.5 rounded-xs">
            <ShieldAlert className="size-4 text-gold shrink-0" />
            <span>Strict compliance: Never imply official authority to conduct university examinations.</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {services.map((svc, index) => (
          <div
            key={svc.id}
            className="border border-line bg-white p-6 shadow-rest flex flex-col md:flex-row md:items-start justify-between gap-6 transition-all hover:border-gold/50"
          >
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-navy bg-navy/5 px-2 py-0.5 border border-line">
                  0{index + 1}
                </span>
                <span className="type-eyebrow">{svc.tag}</span>
                <h4 className="font-heading text-lg font-bold text-navy">{svc.title}</h4>
              </div>

              <p className="text-sm text-charcoal font-medium leading-relaxed">
                {svc.summary}
              </p>

              <p className="text-xs text-muted leading-relaxed whitespace-pre-wrap">
                {svc.fullDescription}
              </p>

              {/* What's Included Preview */}
              <div className="pt-3 border-t border-line">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-heading block mb-2">
                  What's Included:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal">
                  {svc.included &&
                    svc.included.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="size-3.5 text-gold shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            <div className="shrink-0 pt-2 md:pt-0">
              <Button
                variant="secondary"
                size="sm"
                icon={Edit2}
                onClick={() => onEditService(svc)}
              >
                Edit Service
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
