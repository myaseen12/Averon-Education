import { useState } from 'react'
import { X } from 'lucide-react'
import { Button, Input, Textarea, Select } from '../ui'

function getInitialFormValues(type, initialData) {
  if (initialData) return { ...initialData }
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
      description: '',
    }
  }
  if (type === 'announcement') {
    return {
      title: '',
      category: 'Admissions',
      tag: 'Admissions Notice',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
      summary: '',
      content: '',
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
  mode = 'create', // 'create' or 'edit'
  type = 'workshop', // 'workshop' | 'announcement' | 'examSchedule' | 'service' | 'settings'
  initialData = null,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState(() => getInitialFormValues(type, initialData))

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value, type: inputType, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: inputType === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const titles = {
    workshop: mode === 'create' ? 'Create New Workshop' : 'Edit Workshop Details',
    announcement: mode === 'create' ? 'Publish New Announcement' : 'Edit Announcement',
    examSchedule: mode === 'create' ? 'Add Exam Schedule' : 'Edit Exam Schedule',
    service: 'Edit Service Specification',
    settings: 'Update Website Contact & Operational Settings',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl border border-line bg-white shadow-2xl animate-fade-in my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-line p-6 bg-surface/50">
          <div>
            <h3 className="font-heading text-lg font-bold text-navy">
              {titles[type] || 'Manage Item'}
            </h3>
            <p className="text-xs text-muted">
              Ensure details adhere to verified educational guidelines and institutional neutrality.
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
                />

                <Select
                  label="Status"
                  name="status"
                  value={formData.status || 'Published'}
                  onChange={handleChange}
                  options={[
                    { value: 'Published', label: 'Published' },
                    { value: 'Draft', label: 'Draft' },
                    { value: 'Archived', label: 'Archived' },
                  ]}
                  placeholder=""
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Date"
                  name="date"
                  required
                  value={formData.date || ''}
                  onChange={handleChange}
                  placeholder="e.g. 15 January 2027"
                />

                <Input
                  label="Time & Timezone"
                  name="time"
                  required
                  value={formData.time || ''}
                  onChange={handleChange}
                  placeholder="e.g. 2:00 PM – 4:00 PM (GMT)"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Format / Mode"
                  name="format"
                  value={formData.format || ''}
                  onChange={handleChange}
                  placeholder="Online Mode / In-Person"
                />

                <Input
                  label="Max Capacity (Seats)"
                  name="capacity"
                  type="number"
                  value={formData.capacity || 30}
                  onChange={handleChange}
                />
              </div>

              <Input
                label="Location / Link Details"
                name="location"
                value={formData.location || ''}
                onChange={handleChange}
                placeholder="Interactive Virtual Classroom (Link provided upon registration)"
              />

              <Textarea
                label="Short Description"
                name="description"
                rows={3}
                value={formData.description || ''}
                onChange={handleChange}
                placeholder="Overview of syllabus, prerequisites, and learning objectives..."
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
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Category"
                  name="category"
                  value={formData.category || ''}
                  onChange={handleChange}
                  placeholder="e.g. Admissions / Academic Notices"
                />

                <Input
                  label="Editorial Tag"
                  name="tag"
                  value={formData.tag || ''}
                  onChange={handleChange}
                  placeholder="e.g. Admissions Notice"
                />
              </div>

              <Input
                label="Publication Date"
                name="date"
                value={formData.date || ''}
                onChange={handleChange}
              />

              <Textarea
                label="Summary (Display Card Preview)"
                name="summary"
                rows={2}
                required
                value={formData.summary || ''}
                onChange={handleChange}
                placeholder="Concise overview shown on listings..."
              />

              <Textarea
                label="Full Article / Notice Content"
                name="content"
                rows={5}
                required
                value={formData.content || ''}
                onChange={handleChange}
                placeholder="Detailed announcement text..."
              />

              <label className="flex items-center gap-2 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  name="isPublished"
                  checked={formData.isPublished ?? true}
                  onChange={handleChange}
                  className="rounded border-line text-gold focus:ring-gold"
                />
                <span className="text-xs font-semibold text-navy">
                  Published (Visible to public visitors on /announcements)
                </span>
              </label>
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
              />

              <Input
                label="Awarding Examination Board"
                name="awardingBody"
                required
                value={formData.awardingBody || ''}
                onChange={handleChange}
                placeholder="e.g. National Assessment Council"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Registration Deadline"
                  name="registrationDeadline"
                  required
                  value={formData.registrationDeadline || ''}
                  onChange={handleChange}
                  placeholder="YYYY-MM-DD"
                />

                <Input
                  label="Examination Window"
                  name="examWindow"
                  required
                  value={formData.examWindow || ''}
                  onChange={handleChange}
                  placeholder="e.g. 12 May 2027 – 18 May 2027"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Venue / Center Format"
                  name="venueType"
                  value={formData.venueType || ''}
                  onChange={handleChange}
                  placeholder="External Accredited Examination Center"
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
                />
              </div>
            </>
          )}

          {/* Service Edit Form */}
          {type === 'service' && (
            <>
              <Input
                label="Service Title"
                name="title"
                required
                value={formData.title || ''}
                onChange={handleChange}
              />

              <Input
                label="Editorial Tag"
                name="tag"
                value={formData.tag || ''}
                onChange={handleChange}
              />

              <Textarea
                label="Summary"
                name="summary"
                rows={2}
                value={formData.summary || ''}
                onChange={handleChange}
              />

              <Textarea
                label="Full Description"
                name="fullDescription"
                rows={4}
                value={formData.fullDescription || ''}
                onChange={handleChange}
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
                hint="Each line will appear as an included bullet point on the public service page."
              />
            </>
          )}

          {/* Website Settings Form */}
          {type === 'settings' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Brand Name"
                  name="siteName"
                  value={formData.siteName || ''}
                  onChange={handleChange}
                />

                <Input
                  label="Brand Tagline"
                  name="tagline"
                  value={formData.tagline || ''}
                  onChange={handleChange}
                />
              </div>

              <Input
                label="Operating Hours"
                name="officeHours"
                value={formData.officeHours || ''}
                onChange={handleChange}
              />

              <Input
                label="Official Facebook Channel"
                name="facebookUrl"
                value={formData.facebookUrl || ''}
                onChange={handleChange}
                hint="Verified social link displayed in header, footer and contact."
              />

              <Input
                label="Official Physical Address"
                name="address"
                value={formData.address || ''}
                onChange={handleChange}
                placeholder="[Pending client confirmation]"
                hint="Leave empty or set placeholder until officially verified by client."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Direct Contact Email"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleChange}
                  placeholder="[Pending client confirmation]"
                />

                <Input
                  label="Direct Contact Phone"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleChange}
                  placeholder="[Pending client confirmation]"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  name="allowPublicInquiries"
                  checked={formData.allowPublicInquiries ?? true}
                  onChange={handleChange}
                  className="rounded border-line text-gold focus:ring-gold"
                />
                <span className="text-xs font-semibold text-navy">
                  Accept Public Inquiry Submissions
                </span>
              </label>
            </>
          )}

          {/* Modal Footer Actions */}
          <div className="border-t border-line pt-4 flex items-center justify-end gap-3 mt-6">
            <Button variant="ghost" size="sm" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              {mode === 'create' ? 'Create Record' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
