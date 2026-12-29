import { useState } from 'react'
import {
  Globe,
  Save,
  CheckCircle2,
  AlertCircle,
  Search,
  Share2,
  Shield,
} from 'lucide-react'
import { Button, Input, Textarea } from '../ui'

export default function AdminSeoView({ settings, onSaveSettings }) {
  const [formData, setFormData] = useState({
    metaTitleTemplate:
      settings.metaTitleTemplate || '%title% | BZ Education — Your Pathway to Achievement',
    defaultMetaDescription:
      settings.defaultMetaDescription ||
      'BZ Education provides premium academic consulting, university admission guidance, assignment tutoring support, and professional examination coordination.',
    metaKeywords:
      settings.metaKeywords ||
      'BZ Education, admission support, university guidance, coursework tutoring, proofreading, examination coordination, academic advisory',
    canonicalBaseUrl: settings.canonicalBaseUrl || 'https://bzeducation.org',
    ogTitle: settings.ogTitle || 'BZ Education — Your Pathway to Achievement',
    ogDescription:
      settings.ogDescription ||
      'Empowering ambitious students through tailored academic advisory, ethical tutoring, and structured examination coordination.',
    ogImage: settings.ogImage || 'https://bzeducation.org/og-banner.jpg',
    allowIndexation: settings.allowIndexation ?? true,
    googleSearchConsoleTag: settings.googleSearchConsoleTag || '',
  })

  const [isSaved, setIsSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setIsSaved(false)
    setSaveError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaveError('')
    setIsSaved(false)
    setIsSubmitting(true)
    const res = await onSaveSettings(formData)
    setIsSubmitting(false)
    if (res?.success) {
      setIsSaved(true)
      setTimeout(() => setIsSaved(false), 3500)
    } else {
      setSaveError(res?.error || 'Failed to save SEO settings to Supabase.')
    }
  }

  const previewTitle = formData.metaTitleTemplate.replace('%title%', 'Official Portal')
  const descriptionCharCount = formData.defaultMetaDescription?.length || 0

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="border border-line bg-white p-6 shadow-rest sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Search Engine Optimization</span>
            <h2 className="type-title mt-1 text-navy">SEO & Indexation Settings</h2>
            <p className="type-small mt-1 text-muted">
              Configure search engine visibility, meta tags, OpenGraph social cards, and canonical routing in Supabase.
            </p>
          </div>
          {isSaved && (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xs">
              <CheckCircle2 className="size-4 text-emerald-600" />
              <span>SEO settings saved</span>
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

      {/* Google SERP Live Preview */}
      <div className="border border-line bg-white p-6 shadow-rest space-y-3">
        <div className="flex items-center gap-2 border-b border-line pb-3">
          <Search className="size-4 text-gold" />
          <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
            Search Engine Results (SERP) Preview
          </h3>
        </div>

        <div className="rounded-xs border border-line bg-[#f8f9fa] p-5 font-sans space-y-1 max-w-2xl">
          <div className="flex items-center gap-1.5 text-xs text-[#202124]">
            <span className="text-[#5f6368] font-mono">{formData.canonicalBaseUrl}</span>
          </div>
          <h4 className="text-base text-[#1a0dab] font-medium truncate">{previewTitle}</h4>
          <p className="text-xs text-[#4d5156] leading-relaxed line-clamp-2">
            {formData.defaultMetaDescription}
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] text-muted pt-1">
          <span>
            Meta Description Length:{' '}
            <strong className={descriptionCharCount > 160 ? 'text-amber-800' : 'text-emerald-800'}>
              {descriptionCharCount} / 160 characters
            </strong>
          </span>
          <span>Optimal range: 140–160 characters</span>
        </div>
      </div>

      {/* Main SEO Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center gap-2.5 border-b border-line pb-3">
            <Globe className="size-5 text-gold" />
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              1. Core Search Engine Meta Tags
            </h3>
          </div>

          <Input
            label="Meta Title Pattern"
            name="metaTitleTemplate"
            value={formData.metaTitleTemplate}
            onChange={handleChange}
            required
            hint="Use %title% as placeholder for page names."
            disabled={isSubmitting}
          />

          <Textarea
            label="Default Meta Description"
            name="defaultMetaDescription"
            value={formData.defaultMetaDescription}
            onChange={handleChange}
            rows={3}
            required
            disabled={isSubmitting}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Primary Meta Keywords"
              name="metaKeywords"
              value={formData.metaKeywords}
              onChange={handleChange}
              disabled={isSubmitting}
            />

            <Input
              label="Canonical Base URL"
              name="canonicalBaseUrl"
              value={formData.canonicalBaseUrl}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center gap-2.5 border-b border-line pb-3">
            <Share2 className="size-5 text-gold" />
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              2. OpenGraph (OG) Social Share Cards
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="OpenGraph Title"
              name="ogTitle"
              value={formData.ogTitle}
              onChange={handleChange}
              disabled={isSubmitting}
            />

            <Input
              label="OpenGraph Share Image URL"
              name="ogImage"
              value={formData.ogImage}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>

          <Textarea
            label="OpenGraph Description"
            name="ogDescription"
            value={formData.ogDescription}
            onChange={handleChange}
            rows={2}
            disabled={isSubmitting}
          />
        </div>

        <div className="border border-line bg-white p-6 shadow-rest space-y-5">
          <div className="flex items-center gap-2.5 border-b border-line pb-3">
            <Shield className="size-5 text-gold" />
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              3. Indexing & Verification
            </h3>
          </div>

          <div className="flex items-center justify-between p-4 border border-line bg-ivory/40 rounded-xs">
            <div>
              <span className="font-semibold text-navy text-xs block">
                Allow Public Search Engine Indexation
              </span>
              <p className="text-muted text-[11px] mt-0.5">
                {formData.allowIndexation
                  ? 'Set to index, follow for public educational pages.'
                  : 'Set to noindex, nofollow to restrict search indexation.'}
              </p>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="allowIndexation"
                checked={formData.allowIndexation}
                onChange={handleChange}
                className="size-4 rounded-xs border-line text-gold focus:ring-gold"
              />
              <span className="text-xs font-semibold text-navy">Indexable</span>
            </label>
          </div>

          <Input
            label="Google Search Console Verification Meta Tag"
            name="googleSearchConsoleTag"
            value={formData.googleSearchConsoleTag}
            onChange={handleChange}
            placeholder="google-site-verification=..."
            disabled={isSubmitting}
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            icon={Save}
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Save SEO Settings
          </Button>
          {isSaved && (
            <span className="text-xs font-semibold text-emerald-800">
              SEO configuration updated in Supabase.
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
