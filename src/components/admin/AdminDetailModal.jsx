import { useState } from 'react'
import { X, Calendar, Mail, Phone, FileText, CheckCircle2 } from 'lucide-react'
import { Button, Select, Textarea } from '../ui'

export default function AdminDetailModal({ isOpen, record, collectionKey, onClose, onStatusChange, onSaveNotes }) {
  const [currentStatus, setCurrentStatus] = useState(record?.status || 'Pending')
  const [notes, setNotes] = useState(record?.notes || '')
  const [savedSuccess, setSavedSuccess] = useState(false)

  if (!isOpen || !record) return null

  const handleStatusUpdate = (e) => {
    const newStatus = e.target.value
    setCurrentStatus(newStatus)
    if (onStatusChange) {
      onStatusChange(record.id, newStatus)
    }
  }

  const handleSaveNotes = () => {
    if (onSaveNotes) {
      onSaveNotes(record.id, notes)
      setSavedSuccess(true)
      setTimeout(() => setSavedSuccess(false), 2500)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl border border-line bg-white shadow-2xl animate-fade-in my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line p-6 bg-surface/50">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-navy bg-gold/15 px-2.5 py-0.5 border border-gold/30">
                {record.id}
              </span>
              <span className="text-xs uppercase tracking-wider text-muted font-heading">
                {collectionKey.replace(/([A-Z])/g, ' $1').trim()}
              </span>
            </div>
            <h3 className="font-heading text-xl font-bold text-navy mt-1">
              {record.fullName || record.examTitle || record.title || 'Record Overview'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-muted hover:text-navy transition-colors p-1"
            aria-label="Close modal"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-charcoal">
          {/* Status & Date Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 border border-line bg-surface/30">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Calendar className="size-4 text-gold" />
              <span>Submitted / Recorded: <strong>{record.date}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-navy">Update Status:</span>
              <div className="w-40">
                <Select
                  value={currentStatus}
                  onChange={handleStatusUpdate}
                  options={[
                    { value: 'Pending', label: 'Pending' },
                    { value: 'Under Review', label: 'Under Review' },
                    { value: 'Approved', label: 'Approved' },
                    { value: 'Completed', label: 'Completed' },
                    { value: 'Rejected', label: 'Rejected' },
                  ]}
                  placeholder=""
                  className="!py-1 !text-xs"
                />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          {(record.email || record.phone) && (
            <div className="border border-line p-4 space-y-2 bg-white">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                Candidate Contact Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {record.email && (
                  <div className="flex items-center gap-2 text-charcoal">
                    <Mail className="size-3.5 text-gold shrink-0" />
                    <span className="font-mono">{record.email}</span>
                  </div>
                )}
                {record.phone && (
                  <div className="flex items-center gap-2 text-charcoal">
                    <Phone className="size-3.5 text-gold shrink-0" />
                    <span>{record.phone}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Request / Specific Details */}
          <div className="border border-line p-4 space-y-3 bg-white">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
              Academic & Inquired Details
            </h4>
            <div className="space-y-2 text-xs">
              {record.programSubject && (
                <p><strong>Target Program / Subject:</strong> {record.programSubject}</p>
              )}
              {record.subject && (
                <p><strong>Subject Area:</strong> {record.subject}</p>
              )}
              {record.topic && (
                <p><strong>Topic / Assessment Focus:</strong> {record.topic}</p>
              )}
              {record.helpType && (
                <p><strong>Requested Support Type:</strong> {record.helpType}</p>
              )}
              {record.deadline && (
                <p><strong>Target Submission Deadline:</strong> {record.deadline}</p>
              )}
              {record.examDetails && (
                <p><strong>Examination / Subject Specification:</strong> {record.examDetails}</p>
              )}
              {record.preferredDate && (
                <p><strong>Target Examination Window:</strong> {record.preferredDate}</p>
              )}
              {record.workshopTitle && (
                <p><strong>Selected Workshop:</strong> {record.workshopTitle}</p>
              )}
              {record.awardingBody && (
                <p><strong>Awarding Examination Board:</strong> {record.awardingBody}</p>
              )}
              {record.examWindow && (
                <p><strong>Examination Window:</strong> {record.examWindow}</p>
              )}
              {record.venueType && (
                <p><strong>Designated Center / Venue:</strong> {record.venueType}</p>
              )}
              {record.documentName && (
                <div className="mt-2 flex items-center gap-2 p-2 bg-ivory border border-line text-xs font-mono">
                  <FileText className="size-4 text-gold shrink-0" />
                  <span>Attached File: {record.documentName}</span>
                </div>
              )}
              {record.attachmentName && (
                <div className="mt-2 flex items-center gap-2 p-2 bg-ivory border border-line text-xs font-mono">
                  <FileText className="size-4 text-gold shrink-0" />
                  <span>Attached File: {record.attachmentName}</span>
                </div>
              )}
            </div>
          </div>

          {/* Full Message / Context */}
          {record.message && (
            <div className="border border-line p-4 space-y-2 bg-white">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                Candidate Inquiry Message
              </h4>
              <p className="text-xs text-charcoal leading-relaxed whitespace-pre-wrap bg-surface/30 p-3 border border-line">
                {record.message}
              </p>
            </div>
          )}

          {/* Internal Staff Notes */}
          <div className="border border-line p-4 space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                Internal Advisory Notes
              </h4>
              {savedSuccess && (
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 animate-fade-in">
                  <CheckCircle2 className="size-3.5" />
                  <span>Notes saved</span>
                </span>
              )}
            </div>
            <Textarea
              rows={3}
              placeholder="Add internal candidate review notes, adviser assignments, or schedule comments..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="!text-xs"
            />
            <div className="flex justify-end">
              <Button variant="secondary" size="sm" onClick={handleSaveNotes}>
                Save Internal Notes
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-line p-4 bg-surface/50 flex justify-end">
          <Button variant="primary" size="sm" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}
