import { useState } from 'react'
import { Save, CheckCircle2, RefreshCw, AlertCircle, Link2, Database, Mail } from 'lucide-react'
import { Button, Input, Textarea } from '../ui'
import {
  WhatsAppIcon,
  WhatsAppCommunityIcon,
  FacebookIcon,
  YouTubeIcon,
} from '../brand/SocialIcons'
import {
  buildWhatsAppChatUrl,
  buildMailtoUrl,
  formatWhatsAppDisplayNumber,
  DEFAULT_SITE_CONFIG,
} from '../../lib/site'
import { isValidEmail } from '../../lib/inquiryService'
import { isSupabaseConfigured, getActiveSupabaseUrl } from '../../lib/supabase'

function isValidYouTubeUrl(url) {
  if (!url || typeof url !== 'string') return false
  try {
    const parsed = new URL(url.trim())
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false
    const host = parsed.hostname.toLowerCase()
    return (
      host === 'youtube.com' ||
      host === 'www.youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtu.be'
    )
  } catch {
    return false
  }
}

function isValidFacebookUrl(url) {
  if (!url || typeof url !== 'string') return false
  try {
    const parsed = new URL(url.trim())
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false
    const host = parsed.hostname.toLowerCase()
    return host === 'facebook.com' || host === 'www.facebook.com' || host === 'fb.com' || host === 'www.fb.com'
  } catch {
    return false
  }
}

function isValidWhatsAppCommunityUrl(url) {
  if (!url || typeof url !== 'string') return false
  try {
    const parsed = new URL(url.trim())
    return parsed.protocol === 'https:' && parsed.hostname.toLowerCase() === 'chat.whatsapp.com' && parsed.pathname.length > 1
  } catch {
    return false
  }
}

export default function AdminSettingsView({ settings, onSaveSettings }) {
  const [formData, setFormData] = useState({
    whatsappNumber: settings.whatsappNumber ?? DEFAULT_SITE_CONFIG.whatsappNumber,
    whatsappCountryCode: settings.whatsappCountryCode ?? DEFAULT_SITE_CONFIG.whatsappCountryCode,
    whatsappCommunityUrl: settings.whatsappCommunityUrl ?? DEFAULT_SITE_CONFIG.whatsappCommunityUrl,
    facebookUrl: settings.facebookUrl ?? DEFAULT_SITE_CONFIG.facebookUrl,
    youtubeUrl: settings.youtubeUrl ?? DEFAULT_SITE_CONFIG.youtubeUrl,
    email: settings.email ?? DEFAULT_SITE_CONFIG.email,
    whatsappPrefilledMessage:
      settings.whatsappPrefilledMessage ?? DEFAULT_SITE_CONFIG.whatsappPrefilledMessage,
    enableWhatsAppContact: settings.enableWhatsAppContact ?? true,
    enableWhatsAppCommunity: settings.enableWhatsAppCommunity ?? true,
    enableFacebook: settings.enableFacebook ?? true,
    enableYouTube: settings.enableYouTube ?? true,
    enableEmail: settings.enableEmail ?? true,
    allowPublicInquiries: settings.allowPublicInquiries ?? true,
    officeHours: settings.officeHours || '',
    address: settings.address || '',
  })

  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [isSaved, setIsSaved] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
    setIsSaved(false)
    setSaveError('')
  }

  const validateForm = () => {
    const newErrors = {}

    // 1. WhatsApp phone validation
    if (formData.enableWhatsAppContact || formData.whatsappNumber?.trim()) {
      if (!formData.whatsappNumber?.trim()) {
        newErrors.whatsappNumber = 'WhatsApp phone number is required when enabled.'
      } else {
        const clean = formData.whatsappNumber.replace(/\D/g, '')
        if (clean.length < 10 || clean.length > 15) {
          newErrors.whatsappNumber =
            'Provide a valid 10-15 digit phone number (e.g. 03459364951 or 923459364951).'
        }
      }
      if (formData.enableWhatsAppContact && !formData.whatsappPrefilledMessage?.trim()) {
        newErrors.whatsappPrefilledMessage =
          'Provide a prefilled greeting message for WhatsApp consultations.'
      }
    }

    // 2. WhatsApp Community URL validation
    if (formData.enableWhatsAppCommunity || formData.whatsappCommunityUrl?.trim()) {
      if (!formData.whatsappCommunityUrl?.trim()) {
        newErrors.whatsappCommunityUrl = 'WhatsApp community invitation URL is required when enabled.'
      } else if (!isValidWhatsAppCommunityUrl(formData.whatsappCommunityUrl)) {
        newErrors.whatsappCommunityUrl =
          'WhatsApp community link must be a valid https://chat.whatsapp.com/... URL.'
      }
    }

    // 3. Facebook URL validation
    if (formData.enableFacebook || formData.facebookUrl?.trim()) {
      if (!formData.facebookUrl?.trim()) {
        newErrors.facebookUrl = 'Facebook page URL is required when enabled.'
      } else if (!isValidFacebookUrl(formData.facebookUrl)) {
        newErrors.facebookUrl = 'Facebook URL must be a valid https://www.facebook.com/... URL.'
      }
    }

    // 4. YouTube URL validation
    if (formData.enableYouTube || formData.youtubeUrl?.trim()) {
      if (!formData.youtubeUrl?.trim()) {
        newErrors.youtubeUrl = 'YouTube channel URL is required when enabled.'
      } else if (!isValidYouTubeUrl(formData.youtubeUrl)) {
        newErrors.youtubeUrl =
          'YouTube URL must be a valid https://youtube.com/... or https://youtu.be/... channel link.'
      }
    }

    // 5. Email format validation
    if (formData.enableEmail || formData.email?.trim()) {
      if (!formData.email?.trim()) {
        newErrors.email = 'Official email address is required when email display is enabled.'
      } else if (!isValidEmail(formData.email)) {
        newErrors.email = 'Provide a valid email address (e.g. bakhtzada.6451@gmail.com).'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleResetOfficialDefaults = () => {
    setFormData((prev) => ({
      ...prev,
      whatsappNumber: DEFAULT_SITE_CONFIG.whatsappNumber,
      whatsappCountryCode: DEFAULT_SITE_CONFIG.whatsappCountryCode,
      whatsappCommunityUrl: DEFAULT_SITE_CONFIG.whatsappCommunityUrl,
      facebookUrl: DEFAULT_SITE_CONFIG.facebookUrl,
      youtubeUrl: DEFAULT_SITE_CONFIG.youtubeUrl,
      email: DEFAULT_SITE_CONFIG.email,
      whatsappPrefilledMessage: DEFAULT_SITE_CONFIG.whatsappPrefilledMessage,
      enableWhatsAppContact: true,
      enableWhatsAppCommunity: true,
      enableFacebook: true,
      enableYouTube: true,
      enableEmail: true,
    }))
    setErrors({})
    setIsSaved(false)
    setSaveError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setSaveError('')
    setIsSaved(false)
    setIsSubmitting(true)
    const res = await onSaveSettings({
      ...formData,
      email: formData.email.trim(),
      youtubeUrl: formData.youtubeUrl.trim(),
      facebookUrl: formData.facebookUrl.trim(),
      whatsappCommunityUrl: formData.whatsappCommunityUrl.trim(),
      whatsappNumber: formData.whatsappNumber.trim(),
      phone: formData.whatsappNumber.trim(),
    })
    setIsSubmitting(false)

    if (res?.success) {
      setIsSaved(true)
      setTimeout(() => setIsSaved(false), 3500)
    } else {
      setSaveError(res?.error || 'Failed to save settings to Supabase.')
    }
  }

  const previewChatUrl = buildWhatsAppChatUrl(
    formData.whatsappNumber,
    formData.whatsappPrefilledMessage,
    formData.whatsappCountryCode || '92'
  )
  const previewDisplayNumber = formatWhatsAppDisplayNumber(formData.whatsappNumber)
  const previewMailtoUrl = buildMailtoUrl(formData.email)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border border-line bg-white p-6 shadow-rest sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Settings</span>
            <h2 className="type-title text-navy mt-1">Social Media &amp; Contact Information</h2>
            <p className="type-small text-muted">
              Manage official WhatsApp, Community, Facebook, YouTube, and Gmail advisory channels stored in Supabase.
            </p>
          </div>
          {isSaved && (
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xs">
              <CheckCircle2 className="size-4 text-emerald-600" />
              <span>Settings saved &amp; synced to Supabase</span>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="border border-line bg-white p-6 shadow-rest space-y-8">
        {saveError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900"
          >
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
            <span>{saveError}</span>
          </div>
        )}

        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900"
          >
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
            <div>
              <p className="font-bold">Please fix the following validation errors:</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5 font-normal">
                {Object.values(errors).map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* 1. WHATSAPP DIRECT CONTACT */}
        <div className="border border-line p-6 bg-ivory/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <WhatsAppIcon className="size-5 text-[#0F766E]" />
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                1. WhatsApp Direct Contact
              </h3>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="enableWhatsAppContact"
                checked={formData.enableWhatsAppContact}
                onChange={handleChange}
                className="rounded border-line text-gold focus:ring-gold size-4"
              />
              <span className="text-xs font-semibold text-navy">Enable WhatsApp Chat Links</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Input
              label="WhatsApp Number"
              name="whatsappNumber"
              value={formData.whatsappNumber}
              onChange={handleChange}
              error={errors.whatsappNumber}
              placeholder="03459364951"
              hint="Official number: 03459364951 (International: 923459364951)"
              disabled={!formData.enableWhatsAppContact || isSubmitting}
            />

            <Input
              label="Country Code"
              name="whatsappCountryCode"
              value={formData.whatsappCountryCode}
              onChange={handleChange}
              placeholder="92"
              hint="International dialing prefix (92 for Pakistan)."
              disabled={!formData.enableWhatsAppContact || isSubmitting}
            />
          </div>

          <Textarea
            label="WhatsApp Prefilled Message"
            name="whatsappPrefilledMessage"
            rows={2}
            value={formData.whatsappPrefilledMessage}
            onChange={handleChange}
            error={errors.whatsappPrefilledMessage}
            disabled={!formData.enableWhatsAppContact || isSubmitting}
          />

          {formData.enableWhatsAppContact && previewChatUrl && (
            <div className="p-3.5 bg-white border border-line rounded-xs text-xs space-y-1">
              <span className="font-semibold text-navy flex items-center gap-1.5">
                <Link2 className="size-3.5 text-gold" />
                <span>Generated International URL:</span>
              </span>
              <p className="font-mono text-[11px] text-muted break-all">{previewChatUrl}</p>
              <p className="text-[11px] text-charcoal">
                Public formatting: <strong>{previewDisplayNumber}</strong>
              </p>
            </div>
          )}
        </div>

        {/* 2. WHATSAPP COMMUNITY */}
        <div className="border border-line p-6 bg-ivory/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <WhatsAppCommunityIcon className="size-5 text-[#0F766E]" />
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                2. Official WhatsApp Community
              </h3>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="enableWhatsAppCommunity"
                checked={formData.enableWhatsAppCommunity}
                onChange={handleChange}
                className="rounded border-line text-gold focus:ring-gold size-4"
              />
              <span className="text-xs font-semibold text-navy">Enable Community Link</span>
            </label>
          </div>

          <Input
            label="WhatsApp Community Invitation URL"
            name="whatsappCommunityUrl"
            value={formData.whatsappCommunityUrl}
            onChange={handleChange}
            error={errors.whatsappCommunityUrl}
            placeholder="https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT"
            disabled={!formData.enableWhatsAppCommunity || isSubmitting}
          />
        </div>

        {/* 3. FACEBOOK OFFICIAL PAGE */}
        <div className="border border-line p-6 bg-ivory/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <FacebookIcon className="size-5 text-[#0F766E]" />
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                3. Official Facebook Page
              </h3>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="enableFacebook"
                checked={formData.enableFacebook}
                onChange={handleChange}
                className="rounded border-line text-gold focus:ring-gold size-4"
              />
              <span className="text-xs font-semibold text-navy">Enable Facebook Link</span>
            </label>
          </div>

          <Input
            label="Facebook Page URL"
            name="facebookUrl"
            value={formData.facebookUrl}
            onChange={handleChange}
            error={errors.facebookUrl}
            placeholder="https://www.facebook.com/share/1L28BhZsWq/"
            disabled={!formData.enableFacebook || isSubmitting}
          />
        </div>

        {/* 4. OFFICIAL YOUTUBE CHANNEL */}
        <div className="border border-line p-6 bg-ivory/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <YouTubeIcon className="size-5 text-[#0F766E]" />
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                4. Official YouTube Channel
              </h3>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="enableYouTube"
                checked={formData.enableYouTube}
                onChange={handleChange}
                className="rounded border-line text-gold focus:ring-gold size-4"
              />
              <span className="text-xs font-semibold text-navy">Enable YouTube Link</span>
            </label>
          </div>

          <Input
            label="YouTube Channel URL"
            name="youtubeUrl"
            value={formData.youtubeUrl}
            onChange={handleChange}
            error={errors.youtubeUrl}
            placeholder="https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0"
            hint="Displayed in website footer, Contact page, About page, and Homepage channel banner."
            disabled={!formData.enableYouTube || isSubmitting}
          />
        </div>

        {/* 5. OFFICIAL EMAIL ADDRESS */}
        <div className="border border-line p-6 bg-ivory/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <Mail className="size-5 text-gold" aria-hidden="true" />
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                5. Official Email Address
              </h3>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="enableEmail"
                checked={formData.enableEmail}
                onChange={handleChange}
                className="rounded border-line text-gold focus:ring-gold size-4"
              />
              <span className="text-xs font-semibold text-navy">Enable Email Contact Links</span>
            </label>
          </div>

          <Input
            label="Official Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="bakhtzada.6451@gmail.com"
            hint="Used for public mailto: contact buttons, website footer, and inquiry confirmations."
            disabled={!formData.enableEmail || isSubmitting}
          />

          {formData.enableEmail && previewMailtoUrl && !errors.email && (
            <div className="p-3.5 bg-white border border-line rounded-xs text-xs space-y-1">
              <span className="font-semibold text-navy flex items-center gap-1.5">
                <Mail className="size-3.5 text-gold" aria-hidden="true" />
                <span>Generated Mailto Link:</span>
              </span>
              <p className="font-mono text-[11px] text-muted break-all">{previewMailtoUrl}</p>
            </div>
          )}
        </div>

        {/* 6. OPTIONAL OPERATIONAL DETAILS */}
        <div className="border border-line p-6 space-y-4">
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy border-b border-line pb-3">
            6. Operational Details &amp; Form Controls
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Operating Hours (Optional)"
              name="officeHours"
              value={formData.officeHours}
              onChange={handleChange}
              placeholder="By appointment"
              disabled={isSubmitting}
            />
            <Input
              label="Office Address (Optional)"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Leave blank if unconfirmed"
              disabled={isSubmitting}
            />
          </div>

          <label className="flex items-center gap-2.5 cursor-pointer pt-2">
            <input
              type="checkbox"
              name="allowPublicInquiries"
              checked={formData.allowPublicInquiries}
              onChange={handleChange}
              className="rounded border-line text-gold focus:ring-gold size-4"
            />
            <span className="text-xs font-semibold text-navy">
              Allow Public Consultation &amp; Service Form Submissions
            </span>
          </label>
        </div>

        {/* Infrastructure Status */}
        <div className="border border-line p-4 bg-ivory/40 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <Database className="size-4 text-gold" />
            <span className="font-semibold text-navy">Supabase Endpoint:</span>
            <span className="font-mono text-muted">
              {isSupabaseConfigured ? getActiveSupabaseUrl() : 'Not configured in .env'}
            </span>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            icon={RefreshCw}
            onClick={handleResetOfficialDefaults}
            disabled={isSubmitting}
          >
            Load Official Defaults
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="md"
            iconRight={Save}
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Save Social &amp; Contact Settings
          </Button>
        </div>
      </form>
    </div>
  )
}
