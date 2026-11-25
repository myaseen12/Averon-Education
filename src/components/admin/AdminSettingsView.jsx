import { useState } from 'react'
import { Save, CheckCircle2, RefreshCw, AlertCircle, Link2 } from 'lucide-react'
import { Button, Input, Textarea } from '../ui'
import { WhatsAppIcon, WhatsAppCommunityIcon, FacebookIcon } from '../brand/SocialIcons'
import { buildWhatsAppChatUrl, formatWhatsAppDisplayNumber } from '../../lib/site'

export default function AdminSettingsView({ settings, onSaveSettings, onResetDefaults }) {
  const [formData, setFormData] = useState({ ...settings })
  const [errors, setErrors] = useState({})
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
  }

  const validateForm = () => {
    const newErrors = {}

    // WhatsApp phone number validation
    if (formData.enableWhatsAppContact) {
      if (!formData.whatsappNumber || !formData.whatsappNumber.trim()) {
        newErrors.whatsappNumber = 'WhatsApp phone number is required when WhatsApp contact is enabled.'
      } else {
        const clean = formData.whatsappNumber.replace(/\D/g, '')
        if (clean.length < 10 || clean.length > 15) {
          newErrors.whatsappNumber = 'Please provide a valid 10-15 digit phone number (e.g. 03459364951 or 923459364951).'
        }
      }
    }

    // WhatsApp Community URL validation
    if (formData.enableWhatsAppCommunity) {
      if (!formData.whatsappCommunityUrl || !formData.whatsappCommunityUrl.trim()) {
        newErrors.whatsappCommunityUrl = 'WhatsApp community URL is required when community link is enabled.'
      } else if (!formData.whatsappCommunityUrl.startsWith('https://chat.whatsapp.com/')) {
        newErrors.whatsappCommunityUrl = 'WhatsApp community link must begin with https://chat.whatsapp.com/'
      }
    }

    // Facebook page URL validation
    if (formData.enableFacebook) {
      if (!formData.facebookUrl || !formData.facebookUrl.trim()) {
        newErrors.facebookUrl = 'Facebook page URL is required when Facebook integration is enabled.'
      } else if (!formData.facebookUrl.startsWith('https://www.facebook.com/') && !formData.facebookUrl.startsWith('https://facebook.com/')) {
        newErrors.facebookUrl = 'Facebook URL must begin with https://www.facebook.com/'
      }
    }

    // Prefilled message validation
    if (formData.enableWhatsAppContact && (!formData.whatsappPrefilledMessage || !formData.whatsappPrefilledMessage.trim())) {
      newErrors.whatsappPrefilledMessage = 'Please provide a prefilled message for WhatsApp inquiries.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    await onSaveSettings(formData)
    setIsSubmitting(false)
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3500)
  }

  // Live preview calculations
  const previewChatUrl = buildWhatsAppChatUrl(
    formData.whatsappNumber,
    formData.whatsappPrefilledMessage,
    formData.whatsappCountryCode || '92'
  )
  const previewDisplayNumber = formatWhatsAppDisplayNumber(formData.whatsappNumber)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border border-line bg-white p-6 shadow-rest">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Site Configuration</span>
            <h3 className="type-title text-navy mt-1">Social Media & Contact Settings</h3>
            <p className="type-small text-muted">
              Configure verified WhatsApp channels, WhatsApp community links, Facebook page, and operational details.
            </p>
          </div>
          {isSaved && (
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xs animate-fade-in">
              <CheckCircle2 className="size-4 text-emerald-600" />
              <span>Settings saved & synchronized across site</span>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="border border-line bg-white p-6 shadow-rest space-y-8">
        {/* Global Errors Alert */}
        {Object.keys(errors).length > 0 && (
          <div className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900">
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
            <div>
              <p className="font-bold">Please correct the following errors before saving:</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5 font-normal">
                {Object.values(errors).map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* SECTION 1: WHATSAPP DIRECT CONTACT */}
        <div className="border border-line p-6 bg-surface/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <WhatsAppIcon className="size-5 text-[#25D366]" />
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                1. WhatsApp Direct Contact Integration
              </h4>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="enableWhatsAppContact"
                checked={formData.enableWhatsAppContact ?? true}
                onChange={handleChange}
                className="rounded border-line text-gold focus:ring-gold size-4"
              />
              <span className="text-xs font-semibold text-navy">
                Enable WhatsApp Contact Link
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <Input
                label="WhatsApp Phone Number"
                name="whatsappNumber"
                value={formData.whatsappNumber || ''}
                onChange={handleChange}
                error={errors.whatsappNumber}
                placeholder="e.g. 03459364951"
                hint="Domestic (0345...) or international with country code."
                disabled={!formData.enableWhatsAppContact}
              />
            </div>

            <div>
              <Input
                label="Country Dialing Code"
                name="whatsappCountryCode"
                value={formData.whatsappCountryCode || '92'}
                onChange={handleChange}
                placeholder="92"
                hint="Confirmed country code for Pakistan is 92."
                disabled={!formData.enableWhatsAppContact}
              />
            </div>
          </div>

          <div>
            <Textarea
              label="WhatsApp Prefilled Message"
              name="whatsappPrefilledMessage"
              rows={2}
              value={formData.whatsappPrefilledMessage || ''}
              onChange={handleChange}
              error={errors.whatsappPrefilledMessage}
              placeholder="Assalam-o-Alaikum, I would like to get information about BZ Education services."
              hint="Initial greeting message pre-populated in candidate's chat window."
              disabled={!formData.enableWhatsAppContact}
            />
          </div>

          {/* Live Link Preview */}
          {formData.enableWhatsAppContact && previewChatUrl && (
            <div className="p-3 bg-white border border-line rounded-xs text-xs space-y-1">
              <span className="font-semibold text-navy flex items-center gap-1.5">
                <Link2 className="size-3.5 text-gold" />
                <span>Generated WhatsApp Direct URL:</span>
              </span>
              <p className="font-mono text-[11px] text-muted break-all">
                {previewChatUrl}
              </p>
              <p className="text-[11px] text-charcoal">
                Public display formatting: <strong>{previewDisplayNumber}</strong>
              </p>
            </div>
          )}
        </div>

        {/* SECTION 2: WHATSAPP COMMUNITY */}
        <div className="border border-line p-6 bg-surface/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <WhatsAppCommunityIcon className="size-5 text-[#25D366]" />
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                2. Official WhatsApp Student Community
              </h4>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="enableWhatsAppCommunity"
                checked={formData.enableWhatsAppCommunity ?? true}
                onChange={handleChange}
                className="rounded border-line text-gold focus:ring-gold size-4"
              />
              <span className="text-xs font-semibold text-navy">
                Enable WhatsApp Community Link
              </span>
            </label>
          </div>

          <div>
            <Input
              label="WhatsApp Community Invitation Link"
              name="whatsappCommunityUrl"
              value={formData.whatsappCommunityUrl || ''}
              onChange={handleChange}
              error={errors.whatsappCommunityUrl}
              placeholder="https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT"
              hint="Official invitation link for student cohort broadcasts and workshop announcements."
              disabled={!formData.enableWhatsAppCommunity}
            />
          </div>
        </div>

        {/* SECTION 3: FACEBOOK OFFICIAL PAGE */}
        <div className="border border-line p-6 bg-surface/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2.5">
              <FacebookIcon className="size-5 text-[#1877F2]" />
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                3. Facebook Official Channel
              </h4>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="enableFacebook"
                checked={formData.enableFacebook ?? true}
                onChange={handleChange}
                className="rounded border-line text-gold focus:ring-gold size-4"
              />
              <span className="text-xs font-semibold text-navy">
                Enable Facebook Link & Follow Button
              </span>
            </label>
          </div>

          <div>
            <Input
              label="Official Facebook Page URL"
              name="facebookUrl"
              value={formData.facebookUrl || ''}
              onChange={handleChange}
              error={errors.facebookUrl}
              placeholder="https://www.facebook.com/share/1L28BhZsWq/"
              hint="Exact Facebook share URL for BZ Education."
              disabled={!formData.enableFacebook}
            />
          </div>
        </div>

        {/* SECTION 4: OPERATIONAL DETAILS */}
        <div className="border border-line p-6 space-y-4">
          <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy border-b border-line pb-3">
            4. Operational Office Details & Hours
          </h4>

          <Input
            label="Operating Hours"
            name="officeHours"
            value={formData.officeHours || ''}
            onChange={handleChange}
            placeholder="Monday – Friday, Standard Business Hours"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Physical Campus Location"
              name="address"
              value={formData.address || ''}
              onChange={handleChange}
              placeholder="[Physical address pending client confirmation]"
            />

            <Input
              label="Direct Email"
              name="email"
              value={formData.email || ''}
              onChange={handleChange}
              placeholder="[Pending client confirmation]"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer pt-2">
            <input
              type="checkbox"
              name="allowPublicInquiries"
              checked={formData.allowPublicInquiries ?? true}
              onChange={handleChange}
              className="rounded border-line text-gold focus:ring-gold size-4"
            />
            <span className="text-xs font-semibold text-navy">
              Accept Public Consultation Requests (Form Submissions)
            </span>
          </label>
        </div>

        {/* Actions Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            icon={RefreshCw}
            onClick={onResetDefaults}
          >
            Reset to Baseline
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="md"
            iconRight={Save}
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Save Contact & Social Settings
          </Button>
        </div>
      </form>
    </div>
  )
}
