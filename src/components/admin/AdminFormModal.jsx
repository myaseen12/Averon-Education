import { useEffect, useState } from 'react'
import { X, Upload, AlertCircle, Image as ImageIcon } from 'lucide-react'
import { Button, Input, Textarea, Select } from '../ui'
import { uploadMediaFile } from '../../lib/supabaseAdminService'
import { resolveMediaImageUrl } from '../../lib/supabaseService'

function getInitialFormValues(type, initialData) {
  if (initialData) {
    return {
      ...initialData,
      agendaRaw: Array.isArray(initialData.agenda) ? initialData.agenda.join('\n') : '',
      includedRaw: Array.isArray(initialData.included) ? initialData.included.join('\n') : '',
    }
  }
  if (type === 'workshop') {
    return {
      title: '',
      category: 'Admissions',
      date: '',
      time: '2:00 PM – 4:00 PM (GMT)',
      format: 'Online Mode',
      location: 'Interactive Virtual Classroom',
      capacity: 30,
      status: 'Published',
      registrationOpen: true,
      imageUrl: '',
      description: '',
      fullDetails: '',
      agendaRaw: '',
    }
  }
  if (type === 'announcement') {
    return {
      title: '',
      category: 'Admissions',
      tag: 'Admissions Notice',
      date: new Date().toISOString().split('T')[0],
      imageUrl: '',
      summary: '',
      content: '',
      status: 'Published',
      isPublished: true,
    }
  }
  if (type === 'examSchedule') {
    return {
      examTitle: '',
      awardingBody: '',
      registrationDeadline: '',
      examWindow: '',
      venueType: 'External Accredited Examination Center',
      status: 'Upcoming',
    }
  }
  return {}
}

export default function AdminFormModal({
  isOpen,
  mode = 'create',
  type = 'workshop',
  initialData = null,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState(() => getInitialFormValues(type, initialData))
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isUploadingImage, setIsUploadingImage] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [imagePreviewUrl, setImagePreviewUrl] = useState('')

  useEffect(() => {
    let active = true
    resolveMediaImageUrl(formData.imageUrl).then((url) => {
      if (active) setImagePreviewUrl(url)
    })
    return () => {
      active = false
    }
  }, [formData.imageUrl])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value, type: inputType, checked } = e.target
    setFormData((prev) => {
      const next = {
        ...prev,
        [name]: inputType === 'checkbox' ? checked : value,
      }
      if (type === 'announcement') {
        if (name === 'status') {
          next.isPublished = value === 'Published'
        } else if (name === 'isPublished') {
          next.status = checked ? 'Published' : 'Draft'
        }
      }
      return next
    })
    if (submitError) setSubmitError('')
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setSubmitError('')
    setIsUploadingImage(true)
    const folder = type === 'announcement' ? 'announcements' : 'workshops'
    const res = await uploadMediaFile(file, folder)
    setIsUploadingImage(false)

    if (res.success && res.file?.path) {
      setFormData((prev) => ({
        ...prev,
        imageUrl: res.file.path,
      }))
      setImagePreviewUrl(res.file.signedUrl || '')
    } else {
      setSubmitError(res.error || 'Failed to upload image to Supabase Storage.')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    setIsSubmitting(true)
    const res = await onSubmit(formData)
    setIsSubmitting(false)
    if (res?.success === false) {
      setSubmitError(res.error || 'Operation failed. Please verify database permissions.')
    }
  }

  const titles = {
    workshop: mode === 'create' ? 'Create New Workshop' : 'Edit Workshop Details',
    announcement: mode === 'create' ? 'Create Announcement' : 'Edit Announcement',
    examSchedule: mode === 'create' ? 'Add Exam Schedule' : 'Edit Exam Schedule',
    service: mode === 'create' ? 'Add Educational Service' : 'Edit Service Specification',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl border border-line bg-white shadow-2xl animate-fade-in my-8 max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-line p-6 bg-ivory/60">
          <div>
            <h3 className="font-heading text-lg font-bold text-navy">
              {titles[type] || 'Manage Item'}
            </h3>
            <p className="text-xs text-muted">
              Changes persist directly to BZ Education Supabase PostgreSQL tables.
            </p>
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

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1 text-sm">
          {submitError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs font-semibold text-red-900"
            >
              <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Workshop Form */}
          {type === 'workshop' && (
            <>
              <Input
                label="Workshop Title"
                name="title"
                required
                value={formData.title || ''}
                onChange={handleChange}
                placeholder="e.g. Higher Education Admissions Preparation"
                disabled={isSubmitting}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Category"
                  name="category"
                  value={formData.category || 'Admissions'}
                  onChange={handleChange}
                  options={[
                    { value: 'Admissions', label: 'Admissions' },
                    { value: 'Academic Skills', label: 'Academic Skills' },
                    { value: 'Assessment', label: 'Assessment' },
                    { value: 'Specialist Seminar', label: 'Specialist Seminar' },
                  ]}
                  placeholder=""
                  disabled={isSubmitting}
                />

                <Select
                  label="Publication Status"
                  name="status"
                  value={formData.status || 'Published'}
                  onChange={handleChange}
                  options={[
                    { value: 'Published', label: 'Published (Live)' },
                    { value: 'Draft', label: 'Draft (Hidden)' },
                    { value: 'Archived', label: 'Archived' },
                  ]}
                  placeholder=""
                  disabled={isSubmitting}
                />
              </div>

              <label className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-[var(--text-heading)]">
                <input
                  type="checkbox"
                  name="registrationOpen"
                  checked={formData.registrationOpen !== false}
                  onChange={handleChange}
                  className="check-input"
                  disabled={isSubmitting}
                />
                <span>Registration is open</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Date Label"
                  name="date"
                  required
                  value={formData.date || ''}
                  onChange={handleChange}
                  placeholder="e.g. 15 January 2027"
                  disabled={isSubmitting}
                />

                <Input
                  label="Time & Timezone"
                  name="time"
                  required
                  value={formData.time || ''}
                  onChange={handleChange}
                  placeholder="e.g. 2:00 PM – 4:00 PM (GMT)"
                  disabled={isSubmitting}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Format / Mode"
                  name="format"
                  value={formData.format || ''}
                  onChange={handleChange}
                  placeholder="Online Mode / In-Person"
                  disabled={isSubmitting}
                />

                <Input
                  label="Max Capacity (Seats)"
                  name="capacity"
                  type="number"
                  min={1}
                  value={formData.capacity || 30}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>

              <Input
                label="Location / Link Details"
                name="location"
                value={formData.location || ''}
                onChange={handleChange}
                placeholder="Interactive Virtual Classroom"
                disabled={isSubmitting}
              />

              {/* Image Upload / URL for Workshop */}
              <div className="border border-line bg-ivory/40 p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="size-4 text-gold" />
                    <span className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                      Workshop Banner Image
                    </span>
                  </div>
                  <label className="inline-flex items-center gap-1.5 rounded-xs border border-navy/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-gold hover:bg-ivory cursor-pointer transition-colors">
                    <Upload className="size-3.5 text-gold" />
                    <span>{isUploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      onChange={handleImageUpload}
                      disabled={isUploadingImage || isSubmitting}
                      className="sr-only"
                    />
                  </label>
                </div>

                <Input
                  label="Or Paste Image URL"
                  name="imageUrl"
                  value={formData.imageUrl || ''}
                  onChange={handleChange}
                  placeholder="https://... (uploaded to Media Library or external URL)"
                  disabled={isSubmitting}
                />

                {formData.imageUrl && (
                  <div className="border border-line bg-white p-2">
                    <img
                      src={imagePreviewUrl}
                      alt="Workshop preview"
                      className="h-32 w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <Textarea
                label="Short Summary / Description"
                name="description"
                rows={3}
                required
                value={formData.description || ''}
                onChange={handleChange}
                placeholder="Overview of syllabus, prerequisites, and learning objectives..."
                disabled={isSubmitting}
              />

              <Textarea
                label="Detailed Workshop Overview (Optional)"
                name="fullDetails"
                rows={3}
                value={formData.fullDetails || ''}
                onChange={handleChange}
                placeholder="Extended curriculum context displayed on workshop detail page..."
                disabled={isSubmitting}
              />

              <Textarea
                label="Agenda Topics (One topic per line)"
                name="agendaRaw"
                rows={3}
                value={formData.agendaRaw || ''}
                onChange={handleChange}
                placeholder="Understanding Admissions Criteria&#10;Personal Statement Structure&#10;Interactive Q&A"
                disabled={isSubmitting}
              />
            </>
          )}

          {/* Announcement Form */}
          {type === 'announcement' && (
            <>
              <Input
                label="Announcement Title"
                name="title"
                required
                value={formData.title || ''}
                onChange={handleChange}
                placeholder="e.g. Consultation Registrations Open for Upcoming Term"
                disabled={isSubmitting}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="Category"
                  name="category"
                  required
                  value={formData.category || ''}
                  onChange={handleChange}
                  placeholder="e.g. Admissions"
                  disabled={isSubmitting}
                />

                <Input
                  label="Editorial Tag"
                  name="tag"
                  required
                  value={formData.tag || ''}
                  onChange={handleChange}
                  placeholder="e.g. Admissions Notice"
                  disabled={isSubmitting}
                />

                <Select
                  label="State"
                  name="status"
                  value={formData.status || 'Published'}
                  onChange={handleChange}
                  options={[
                    { value: 'Published', label: 'Published (Live)' },
                    { value: 'Draft', label: 'Draft (Hidden)' },
                    { value: 'Archived', label: 'Archived' },
                  ]}
                  placeholder=""
                  disabled={isSubmitting}
                />
              </div>

              <Input
                label="Publication Date (YYYY-MM-DD)"
                name="date"
                type="date"
                value={formData.date || ''}
                onChange={handleChange}
                disabled={isSubmitting}
              />

              {/* Image Upload / URL for Announcement */}
              <div className="border border-line bg-ivory/40 p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="size-4 text-gold" />
                    <span className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                      Announcement Cover Image (Optional)
                    </span>
                  </div>
                  <label className="inline-flex items-center gap-1.5 rounded-xs border border-navy/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-gold hover:bg-ivory cursor-pointer transition-colors">
                    <Upload className="size-3.5 text-gold" />
                    <span>{isUploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      onChange={handleImageUpload}
                      disabled={isUploadingImage || isSubmitting}
                      className="sr-only"
                    />
                  </label>
                </div>

                <Input
                  label="Image URL"
                  name="imageUrl"
                  value={formData.imageUrl || ''}
                  onChange={handleChange}
                  placeholder="https://..."
                  disabled={isSubmitting}
                />

                {formData.imageUrl && (
                  <div className="border border-line bg-white p-2">
                    <img
                      src={imagePreviewUrl}
                      alt="Announcement cover preview"
                      className="h-32 w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <Textarea
                label="Summary (Display Card Preview)"
                name="summary"
                rows={2}
                required
                value={formData.summary || ''}
                onChange={handleChange}
                placeholder="Concise overview shown on listings..."
                disabled={isSubmitting}
              />

              <Textarea
                label="Full Notice Content"
                name="content"
                rows={5}
                required
                value={formData.content || ''}
                onChange={handleChange}
                placeholder="Detailed announcement text..."
                disabled={isSubmitting}
              />
            </>
          )}

          {/* Exam Schedule Form */}
          {type === 'examSchedule' && (
            <>
              <Input
                label="Exam / Assessment Title"
                name="examTitle"
                required
                value={formData.examTitle || ''}
                onChange={handleChange}
                placeholder="e.g. Higher Mathematics & Quantitative Qualification"
                disabled={isSubmitting}
              />

              <Input
                label="Awarding Examination Board"
                name="awardingBody"
                required
                value={formData.awardingBody || ''}
                onChange={handleChange}
                placeholder="e.g. National Assessment Council"
                disabled={isSubmitting}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Registration Deadline"
                  name="registrationDeadline"
                  type="date"
                  required
                  value={formData.registrationDeadline || ''}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />

                <Input
                  label="Examination Window"
                  name="examWindow"
                  required
                  value={formData.examWindow || ''}
                  onChange={handleChange}
                  placeholder="e.g. 12 May 2027 – 18 May 2027"
                  disabled={isSubmitting}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Venue / Center Format"
                  name="venueType"
                  value={formData.venueType || ''}
                  onChange={handleChange}
                  placeholder="External Accredited Examination Center"
                  disabled={isSubmitting}
                />

                <Select
                  label="Status"
                  name="status"
                  value={formData.status || 'Upcoming'}
                  onChange={handleChange}
                  options={[
                    { value: 'Upcoming', label: 'Upcoming' },
                    { value: 'Active', label: 'Active' },
                    { value: 'Archived', label: 'Archived' },
                  ]}
                  placeholder=""
                  disabled={isSubmitting}
                />
              </div>
            </>
          )}

          {/* Service Edit / Create Form */}
          {type === 'service' && (
            <>
              <Input
                label="Service Title"
                name="title"
                required
                value={formData.title || ''}
                onChange={handleChange}
                disabled={isSubmitting}
              />

              <Input
                label="Editorial Tag"
                name="tag"
                value={formData.tag || ''}
                onChange={handleChange}
                disabled={isSubmitting}
              />

              <Textarea
                label="Summary"
                name="summary"
                rows={2}
                required
                value={formData.summary || ''}
                onChange={handleChange}
                disabled={isSubmitting}
              />

              <Textarea
                label="Full Description"
                name="fullDescription"
                rows={4}
                required
                value={formData.fullDescription || ''}
                onChange={handleChange}
                disabled={isSubmitting}
              />

              <Input
                label="Service Image URL"
                name="imageSrc"
                value={formData.imageSrc || ''}
                onChange={handleChange}
                placeholder="https://..."
                disabled={isSubmitting}
              />

              <Textarea
                label="What's Included (one item per line)"
                name="includedRaw"
                rows={5}
                value={
                  formData.includedRaw !== undefined
                    ? formData.includedRaw
                    : Array.isArray(formData.included)
                    ? formData.included.join('\n')
                    : ''
                }
                onChange={handleChange}
                hint="Each line appears as a listed benefit under this service."
                disabled={isSubmitting}
              />

              <Textarea
                label="Compliance / Integrity Note (Optional)"
                name="complianceNote"
                rows={2}
                value={formData.complianceNote || ''}
                onChange={handleChange}
                hint="e.g. Exam coordination advisory scope disclosure."
                disabled={isSubmitting}
              />
            </>
          )}

          {/* Modal Footer Actions */}
          <div className="border-t border-line pt-4 flex items-center justify-end gap-3 mt-6">
            <Button variant="ghost" size="sm" type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="submit"
              loading={isSubmitting}
              disabled={isSubmitting || isUploadingImage}
            >
              {mode === 'create' ? 'Create Record' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
