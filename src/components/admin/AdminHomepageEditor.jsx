import { useEffect, useState } from 'react'
import {
  Layout,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  Megaphone,
  BookOpen,
  HelpCircle,
  Plus,
  Trash2,
  Upload,
  FileText,
  PanelBottom,
} from 'lucide-react'
import { Button, Input, Textarea } from '../ui'
import { DEFAULT_SITE_CONFIG } from '../../lib/site'
import { uploadMediaFile } from '../../lib/supabaseAdminService'
import { resolveMediaImageUrl } from '../../lib/supabaseService'

export default function AdminHomepageEditor({ settings, onSaveSettings }) {
  const [formData, setFormData] = useState({
    name: settings.name || DEFAULT_SITE_CONFIG.name,
    tagline: settings.tagline || DEFAULT_SITE_CONFIG.tagline,
    heroHeading: settings.heroHeading || DEFAULT_SITE_CONFIG.heroHeading,
    heroSubheading: settings.heroSubheading || DEFAULT_SITE_CONFIG.heroSubheading,
    heroPrimaryCta: settings.heroPrimaryCta || DEFAULT_SITE_CONFIG.heroPrimaryCta,
    heroSecondaryCta: settings.heroSecondaryCta || DEFAULT_SITE_CONFIG.heroSecondaryCta,
    heroImageUrl: settings.heroImageUrl || DEFAULT_SITE_CONFIG.heroImageUrl,
    aboutHeading: settings.aboutHeading || DEFAULT_SITE_CONFIG.aboutHeading,
    aboutDescription: settings.aboutDescription || DEFAULT_SITE_CONFIG.aboutDescription,
    aboutMission: settings.aboutMission || DEFAULT_SITE_CONFIG.aboutMission,
    aboutImageUrl: settings.aboutImageUrl || DEFAULT_SITE_CONFIG.aboutImageUrl,
    admissionSummary: settings.admissionSummary || DEFAULT_SITE_CONFIG.admissionSummary,
    assignmentSummary: settings.assignmentSummary || DEFAULT_SITE_CONFIG.assignmentSummary,
    examinationSummary: settings.examinationSummary || DEFAULT_SITE_CONFIG.examinationSummary,
    footerTagline: settings.footerTagline || DEFAULT_SITE_CONFIG.footerTagline,
    footerCopyright: settings.footerCopyright || DEFAULT_SITE_CONFIG.footerCopyright,
    bannerEnabled: settings.bannerEnabled ?? false,
    bannerText: settings.bannerText || DEFAULT_SITE_CONFIG.bannerText,
    bannerLink: settings.bannerLink || DEFAULT_SITE_CONFIG.bannerLink,
    faqs:
      Array.isArray(settings.faqs) && settings.faqs.length > 0
        ? settings.faqs
        : DEFAULT_SITE_CONFIG.faqs,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadingField, setUploadingField] = useState('')
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [imagePreviews, setImagePreviews] = useState({})

  useEffect(() => {
    let active = true
    Promise.all([
      resolveMediaImageUrl(formData.heroImageUrl),
      resolveMediaImageUrl(formData.aboutImageUrl),
    ]).then(([heroImageUrl, aboutImageUrl]) => {
      if (active) setImagePreviews({ heroImageUrl, aboutImageUrl })
    })
    return () => {
      active = false
    }
  }, [formData.heroImageUrl, formData.aboutImageUrl])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSaveSuccess(false)
    setSaveError('')
  }

  const handleImageUpload = async (fieldName, e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setSaveError('')
    setUploadingField(fieldName)
    const res = await uploadMediaFile(file, 'homepage')
    setUploadingField('')
    if (res.success && res.file?.path) {
      setFormData((prev) => ({ ...prev, [fieldName]: res.file.path }))
      setImagePreviews((prev) => ({ ...prev, [fieldName]: res.file.signedUrl || '' }))
    } else {
      setSaveError(res.error || 'Failed to upload image.')
    }
  }

  const handleFaqChange = (index, field, value) => {
    setFormData((prev) => {
      const nextFaqs = [...prev.faqs]
      nextFaqs[index] = { ...nextFaqs[index], [field]: value }
      return { ...prev, faqs: nextFaqs }
    })
    setSaveSuccess(false)
  }

  const handleAddFaq = () => {
    setFormData((prev) => ({
      ...prev,
      faqs: [...prev.faqs, { id: `faq-${Date.now()}`, question: '', answer: '' }],
    }))
    setSaveSuccess(false)
  }

  const handleRemoveFaq = (index) => {
    setFormData((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index),
    }))
    setSaveSuccess(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaveError('')
    setSaveSuccess(false)
    setIsSubmitting(true)
    const res = await onSaveSettings(formData)
    setIsSubmitting(false)

    if (res?.success) {
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3500)
    } else {
      setSaveError(res?.error || 'Failed to persist homepage changes to Supabase.')
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="border border-line bg-white p-6 shadow-rest sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Website Builder</span>
            <h2 className="type-title mt-1 text-navy">Homepage & Editorial Editor</h2>
            <p className="type-small mt-1 text-muted">
              Update hero headlines, CTA labels, About copy, images, footer text, service summaries, and FAQ items in Supabase.
            </p>
          </div>
          {saveSuccess && (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xs">
              <CheckCircle2 className="size-4 text-emerald-600" />
              <span>Saved to PostgreSQL</span>
            </div>
          )}
        </div>

        {saveError && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900"
          >
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
            <span>{saveError}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 1. Hero Section Editor */}
        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center gap-2.5 border-b border-line pb-3">
            <Layout className="size-5 text-gold" />
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              1. Hero Section & Primary Imagery
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Brand Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
            <Input
              label="Official Tagline"
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
          </div>

          <Input
            label="Hero Heading"
            name="heroHeading"
            value={formData.heroHeading}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />

          <Textarea
            label="Hero Description"
            name="heroSubheading"
            value={formData.heroSubheading}
            onChange={handleChange}
            rows={3}
            required
            disabled={isSubmitting}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Primary CTA Button Label"
              name="heroPrimaryCta"
              value={formData.heroPrimaryCta}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            <Input
              label="Secondary CTA Button Label"
              name="heroSecondaryCta"
              value={formData.heroSecondaryCta}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>

          {/* Hero Image Uploader */}
          <div className="border border-line bg-ivory/40 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                Hero Feature Photograph
              </span>
              <label className="inline-flex items-center gap-1.5 rounded-xs border border-navy/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-gold cursor-pointer">
                <Upload className="size-3.5 text-gold" />
                <span>{uploadingField === 'heroImageUrl' ? 'Uploading...' : 'Upload Image'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleImageUpload('heroImageUrl', e)}
                  className="sr-only"
                  disabled={isSubmitting || Boolean(uploadingField)}
                />
              </label>
            </div>
            <Input
              label="Hero Image URL"
              name="heroImageUrl"
              value={formData.heroImageUrl}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {formData.heroImageUrl && (
              <img
                src={imagePreviews.heroImageUrl || ''}
                alt="Hero preview"
                className="h-36 w-full max-w-md object-cover border border-line bg-white p-1"
              />
            )}
          </div>

          {/* Live Hero Preview */}
          <div className="rounded-xs border border-line bg-ivory/60 p-5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted font-heading uppercase tracking-wider">
              <Eye className="size-3.5 text-gold" />
              <span>Hero Live Preview</span>
            </div>
            <h4 className="font-heading text-xl font-bold text-navy">{formData.heroHeading}</h4>
            <p className="text-xs text-charcoal max-w-2xl leading-relaxed">{formData.heroSubheading}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-xs bg-navy px-3.5 py-1.5 text-xs font-semibold text-ivory">
                {formData.heroPrimaryCta}
              </span>
              <span className="rounded-xs border border-navy/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy">
                {formData.heroSecondaryCta}
              </span>
            </div>
          </div>
        </div>

        {/* 2. About Section Editor */}
        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center gap-2.5 border-b border-line pb-3">
            <FileText className="size-5 text-gold" />
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              2. About Section Content & Imagery
            </h3>
          </div>

          <Input
            label="About Section Heading"
            name="aboutHeading"
            value={formData.aboutHeading}
            onChange={handleChange}
            disabled={isSubmitting}
          />

          <Textarea
            label="About Primary Narrative"
            name="aboutDescription"
            value={formData.aboutDescription}
            onChange={handleChange}
            rows={3}
            disabled={isSubmitting}
          />

          <Textarea
            label="Institutional Approach / Mission Paragraph"
            name="aboutMission"
            value={formData.aboutMission}
            onChange={handleChange}
            rows={3}
            disabled={isSubmitting}
          />

          <div className="border border-line bg-ivory/40 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                About Section Feature Photograph
              </span>
              <label className="inline-flex items-center gap-1.5 rounded-xs border border-navy/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-gold cursor-pointer">
                <Upload className="size-3.5 text-gold" />
                <span>{uploadingField === 'aboutImageUrl' ? 'Uploading...' : 'Upload Image'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleImageUpload('aboutImageUrl', e)}
                  className="sr-only"
                  disabled={isSubmitting || Boolean(uploadingField)}
                />
              </label>
            </div>
            <Input
              label="About Image URL"
              name="aboutImageUrl"
              value={formData.aboutImageUrl}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* 3. Service Descriptions & Announcement Banner */}
        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center gap-2.5 border-b border-line pb-3">
            <BookOpen className="size-5 text-gold" />
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              3. Homepage Service Summaries
            </h3>
          </div>

          <Textarea
            label="Admission Assistance Summary"
            name="admissionSummary"
            value={formData.admissionSummary}
            onChange={handleChange}
            rows={2}
            disabled={isSubmitting}
          />

          <Textarea
            label="Assignment Support Summary"
            name="assignmentSummary"
            value={formData.assignmentSummary}
            onChange={handleChange}
            rows={2}
            hint="Must focus strictly on tutoring, proofreading, feedback, and concept explanation."
            disabled={isSubmitting}
          />

          <Textarea
            label="Examination Coordination Summary"
            name="examinationSummary"
            value={formData.examinationSummary}
            onChange={handleChange}
            rows={2}
            hint="Must not imply official authority to conduct university examinations."
            disabled={isSubmitting}
          />
        </div>

        {/* 4. Top Alert Banner */}
        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <Megaphone className="size-5 text-gold" />
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                4. Global Top Banner
              </h3>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="bannerEnabled"
                checked={formData.bannerEnabled}
                onChange={handleChange}
                className="size-4 rounded-xs border-line text-gold focus:ring-gold"
              />
              <span className="text-xs font-semibold text-navy">Enable Top Banner</span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <Input
                label="Banner Text"
                name="bannerText"
                value={formData.bannerText}
                onChange={handleChange}
                disabled={!formData.bannerEnabled || isSubmitting}
              />
            </div>
            <Input
              label="Banner Link"
              name="bannerLink"
              value={formData.bannerLink}
              onChange={handleChange}
              disabled={!formData.bannerEnabled || isSubmitting}
            />
          </div>
        </div>

        {/* 5. Footer Content */}
        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center gap-2.5 border-b border-line pb-3">
            <PanelBottom className="size-5 text-gold" />
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              5. Footer Editorial Content
            </h3>
          </div>

          <Textarea
            label="Footer Brand Summary"
            name="footerTagline"
            value={formData.footerTagline}
            onChange={handleChange}
            rows={2}
            disabled={isSubmitting}
          />

          <Input
            label="Footer Copyright Notice"
            name="footerCopyright"
            value={formData.footerCopyright}
            onChange={handleChange}
            disabled={isSubmitting}
          />
        </div>

        {/* 6. FAQ Entries */}
        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="size-5 text-gold" />
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                  6. Homepage FAQ Entries
                </h3>
                <p className="text-[11px] text-muted mt-0.5">
                  Manage questions and answers displayed in the homepage FAQ accordion.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              icon={Plus}
              onClick={handleAddFaq}
              disabled={isSubmitting}
            >
              Add FAQ
            </Button>
          </div>

          <div className="space-y-4">
            {formData.faqs.map((faq, index) => (
              <div
                key={faq.id || index}
                className="p-4 border border-line bg-ivory/40 rounded-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                    FAQ #{index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFaq(index)}
                    className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-xs transition-colors"
                    aria-label={`Delete FAQ #${index + 1}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <Input
                  label="Question"
                  value={faq.question}
                  onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                  required
                  disabled={isSubmitting}
                />

                <Textarea
                  label="Answer"
                  value={faq.answer}
                  onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                  rows={2}
                  required
                  disabled={isSubmitting}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Save Action */}
        <div className="flex items-center justify-between pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            icon={Save}
            loading={isSubmitting}
            disabled={isSubmitting || Boolean(uploadingField)}
          >
            Save Homepage & Footer Changes
          </Button>
          {saveSuccess && (
            <span className="text-xs font-semibold text-emerald-800">
              All changes persisted to Supabase.
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
