import { useState } from 'react'
import {
  X,
  Calendar,
  Mail,
  Phone,
  FileText,
  CheckCircle2,
  Download,
  AlertCircle,
} from 'lucide-react'
import { Button, Select, Textarea } from '../ui'
import { getSignedDocumentUrl } from '../../lib/supabaseAdminService'

const STATUS_OPTIONS_BY_COLLECTION = {
  admissionRequests: [
    { value: 'Pending', label: 'Pending' },
    { value: 'Under Review', label: 'Under Review' },
    { value: 'Approved', label: 'Approved' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Rejected', label: 'Rejected' },
  ],
  assignmentRequests: [
    { value: 'Pending', label: 'Pending' },
    { value: 'Under Review', label: 'Under Review' },
    { value: 'Approved', label: 'Approved' },
    { value: 'In Progress', label: 'In Progress' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Rejected', label: 'Rejected' },
  ],
  examinationInquiries: [
    { value: 'Pending', label: 'Pending' },
    { value: 'Under Review', label: 'Under Review' },
    { value: 'Approved', label: 'Approved' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Rejected', label: 'Rejected' },
  ],
  contactMessages: [
    { value: 'Pending', label: 'Pending' },
    { value: 'Read', label: 'Read' },
    { value: 'Replied', label: 'Replied' },
    { value: 'Archived', label: 'Archived' },
  ],
  workshopRegistrations: [
    { value: 'Confirmed', label: 'Confirmed' },
    { value: 'Waitlisted', label: 'Waitlisted' },
    { value: 'Cancelled', label: 'Cancelled' },
  ],
}

export default function AdminDetailModal({
  isOpen,
  record,
  collectionKey,
  onClose,
  onStatusChange,
  onSaveNotes,
}) {
  const [currentStatus, setCurrentStatus] = useState(record?.status || 'Pending')
  const [notes, setNotes] = useState(record?.notes || record?.admin_notes || '')
  const [savedSuccess, setSavedSuccess] = useState('')
  const [actionError, setActionError] = useState('')
  const [isSavingStatus, setIsSavingStatus] = useState(false)
  const [isSavingNotes, setIsSavingNotes] = useState(false)
  const [isDownloadingDoc, setIsDownloadingDoc] = useState(false)

  if (!isOpen || !record) return null

  const statusOptions = STATUS_OPTIONS_BY_COLLECTION[collectionKey] || [
    { value: 'Pending', label: 'Pending' },
    { value: 'Under Review', label: 'Under Review' },
    { value: 'Approved', label: 'Approved' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Rejected', label: 'Rejected' },
  ]

  const recordTargetId = record.dbId || record.id

  const handleStatusUpdate = async (e) => {
    const newStatus = e.target.value
    setActionError('')
    setSavedSuccess('')
    const previousStatus = currentStatus
    setCurrentStatus(newStatus)
    if (onStatusChange) {
      setIsSavingStatus(true)
      const res = await onStatusChange(recordTargetId, newStatus)
      setIsSavingStatus(false)
      if (res?.success === false) {
        setCurrentStatus(previousStatus)
        setActionError(res.error || 'Failed to update status.')
      } else {
        setSavedSuccess('Status updated in Supabase')
        setTimeout(() => setSavedSuccess(''), 2500)
      }
    }
  }

  const handleSaveNotes = async () => {
    setActionError('')
    setSavedSuccess('')
    if (onSaveNotes) {
      setIsSavingNotes(true)
      const res = await onSaveNotes(recordTargetId, notes)
      setIsSavingNotes(false)
      if (res?.success === false) {
        setActionError(res.error || 'Failed to save internal notes.')
      } else {
        setSavedSuccess('Internal notes saved')
        setTimeout(() => setSavedSuccess(''), 2500)
      }
    }
  }

  const handleDownloadDocument = async () => {
    if (!record.documentPath) return
    setActionError('')
    setIsDownloadingDoc(true)
    const res = await getSignedDocumentUrl(record.documentPath)
    setIsDownloadingDoc(false)
    if (res.success && res.signedUrl) {
      window.open(res.signedUrl, '_blank', 'noopener,noreferrer')
    } else {
      setActionError(res.error || 'Unable to generate secure signed URL for document.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl border border-line bg-white shadow-2xl animate-fade-in my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line p-6 bg-ivory/60">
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
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-sm text-charcoal">
          {actionError && (
            <div
              role="alert"
              className="flex items-start gap-2 border border-red-300 bg-red-50 p-3 text-xs font-semibold text-red-900"
            >
              <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
              <span>{actionError}</span>
            </div>
          )}

          {/* Status & Date Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 border border-line bg-ivory/50">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Calendar className="size-4 text-gold" />
              <span>
                Submitted: <strong>{record.date || 'N/A'}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-navy">Status:</span>
              <div className="w-44">
                <Select
                  value={currentStatus}
                  onChange={handleStatusUpdate}
                  disabled={isSavingStatus}
                  options={statusOptions}
                  placeholder=""
                  className="!py-1.5 !text-xs"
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
                    <a href={`mailto:${record.email}`} className="font-mono hover:underline">
                      {record.email}
                    </a>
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

          {/* Request Specific Details */}
          <div className="border border-line p-4 space-y-3 bg-white">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
              Submitted Details
            </h4>
            <div className="space-y-2 text-xs">
              {record.subject && !record.programSubject && (
                <p>
                  <strong>Subject:</strong> {record.subject}
                </p>
              )}
              {record.programSubject && (
                <p>
                  <strong>Target Program / Field:</strong> {record.programSubject}
                </p>
              )}
              {record.topic && (
                <p>
                  <strong>Topic / Assessment Focus:</strong> {record.topic}
                </p>
              )}
              {record.helpType && (
                <p>
                  <strong>Support Type:</strong> {record.helpType}
                </p>
              )}
              {record.deadline && (
                <p>
                  <strong>Target Deadline:</strong> {record.deadline}
                </p>
              )}
              {record.examDetails && (
                <p>
                  <strong>Examination Specification:</strong> {record.examDetails}
                </p>
              )}
              {record.preferredDate && (
                <p>
                  <strong>Preferred Window:</strong> {record.preferredDate}
                </p>
              )}
              {record.specialAccommodations && (
                <p>
                  <strong>Special Accommodations:</strong> {record.specialAccommodations}
                </p>
              )}
              {record.workshopTitle && (
                <p>
                  <strong>Registered Workshop:</strong> {record.workshopTitle}
                </p>
              )}
              {(record.documentPath || record.documentName || record.attachmentName) && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 p-3 bg-ivory border border-line text-xs">
                  <div className="flex items-center gap-2 font-mono">
                    <FileText className="size-4 text-gold shrink-0" />
                    <span>
                      {record.documentName || record.attachmentName || record.documentPath}
                    </span>
                  </div>
                  {record.documentPath && (
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Download}
                      loading={isDownloadingDoc}
                      onClick={handleDownloadDocument}
                    >
                      Download Private File
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Full Inquiry Message */}
          {record.message && (
            <div className="border border-line p-4 space-y-2 bg-white">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                Candidate Message
              </h4>
              <p className="text-xs text-charcoal leading-relaxed whitespace-pre-wrap bg-ivory/40 p-3 border border-line">
                {record.message}
              </p>
            </div>
          )}

          {/* Internal Staff Notes */}
          <div className="border border-line p-4 space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-navy">
                Internal Admin Notes
              </h4>
              {savedSuccess && (
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 animate-fade-in">
                  <CheckCircle2 className="size-3.5" />
                  <span>{savedSuccess}</span>
                </span>
              )}
            </div>
            <Textarea
              rows={3}
              placeholder="Record adviser assignments, verification outcomes, or private internal follow-ups..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="!text-xs"
            />
            <div className="flex justify-end">
              <Button
                variant="secondary"
                size="sm"
                loading={isSavingNotes}
                disabled={isSavingNotes}
                onClick={handleSaveNotes}
              >
                Save Internal Notes
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-line p-4 bg-ivory/50 flex justify-end">
          <Button variant="primary" size="sm" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}
