import { useState } from 'react'
import { AlertCircle, CheckCircle2, Lock, Send } from 'lucide-react'
import Button from './Button'
import { Checkbox, FormPanel, Input, Select, Textarea } from './Form'
import { useSiteConfig } from '../../context/useSiteConfig'
import { isValidEmail, isValidPhone, submitServiceInquiry } from '../../lib/inquiryService'
import { isSupabaseConfigured } from '../../lib/supabase'

/**
 * Reusable accessible educational inquiry form connected to Supabase (`contact_messages`).
 * Used on both the Home page Contact section and the dedicated Contact page.
 */
export default function ContactInquiryForm({
  idPrefix = 'contact',
  initialInterest = 'Admission Support',
  title = 'Submit an Educational Inquiry',
  subtitle = 'Share your academic stage and question. Our advisory desk responds directly via email or WhatsApp.',
  compact = false,
}) {
  const {
    whatsappChatUrl,
    whatsappDisplayNumber,
    email,
    mailtoUrl,
    isWhatsAppContactEnabled,
    isEmailEnabled,
  } = useSiteConfig()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceInterest: initialInterest,
    subject: '',
    message: '',
    consent: false,
    honeypot: '',
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (formData.honeypot) {
      return false
    }

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please provide a valid email format (e.g. name@domain.com).'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Contact telephone is required.'
    } else if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Please provide a valid phone number (minimum 7 digits).'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject or area of inquiry is required.'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Inquiry message is required.'
    }

    if (!formData.consent) {
      newErrors.consent = 'Please confirm that you agree to be contacted regarding your educational request.'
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
    setSubmissionResult(null)

    const result = await submitServiceInquiry({
      serviceType: 'general-contact',
      prefix: 'CNT',
      formData: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: `[${formData.serviceInterest}] ${formData.subject}`,
        message: formData.message,
      },
      allowStagingPreview: allowStagingTest,
    })

    setIsSubmitting(false)
    setSubmissionResult(result)
  }

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      serviceInterest: initialInterest,
      subject: '',
      message: '',
      consent: false,
      honeypot: '',
    })
    setErrors({})
    setSubmissionResult(null)
  }

  if (submissionResult && submissionResult.success) {
    return (
      <div className="ui-panel p-7 sm:p-10 space-y-6">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </div>

        <div>
          <h3 className="type-headline">Inquiry Received Successfully</h3>
          <p className="type-small mt-2">
            Your message has been logged for review by the BZ Education advisory team.
          </p>
        </div>

        <div className="rounded-[20px] border border-[var(--color-yellow)]/45 bg-[var(--color-yellow-soft)] p-5">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
            Official Reference Code
          </span>
          <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[var(--text-heading)]">
            {submissionResult.referenceNumber}
          </p>
        </div>

        {submissionResult.isStagingPreview && (
          <p className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-3.5 text-xs font-medium text-[var(--text-heading)]">
            {submissionResult.message}
          </p>
        )}

        <ul className="space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-body)]">
          <li>
            <strong>Topic:</strong> {formData.subject} ({formData.serviceInterest})
          </li>
          <li>
            <strong>Reply Address:</strong> {formData.email}
          </li>
          {((isEmailEnabled && email && mailtoUrl) || (isWhatsAppContactEnabled && whatsappChatUrl)) && (
            <li className="pt-1 text-xs text-[var(--text-muted-ui)]">
              Direct follow-up:{' '}
              {isEmailEnabled && email && mailtoUrl && (
                <a href={mailtoUrl} className="font-semibold underline hover:text-[var(--color-blue)]">
                  {email}
                </a>
              )}
              {isEmailEnabled && email && mailtoUrl && isWhatsAppContactEnabled && whatsappChatUrl && ' · '}
              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline hover:text-[#0F766E]"
                >
                  WhatsApp ({whatsappDisplayNumber})
                </a>
              )}
            </li>
          )}
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button type="button" variant="primary" onClick={handleReset}>
            Submit Another Inquiry
          </Button>
          <Button to="/services" variant="secondary">
            Explore Services
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {!isSupabaseConfigured && (
        <div className="rounded-[24px] border border-amber-400/40 bg-amber-500/10 p-5 text-sm text-[var(--text-body)]">
          <div className="flex items-start gap-3">
            <AlertCircle className="size-5 shrink-0 text-amber-500 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-heading text-sm font-bold text-[var(--text-heading)]">
                Backend Storage Status: Local Standby
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted-ui)]">
                Live Supabase credentials are not configured in this local environment. Enable Local Staging Test Mode below to preview validation and reference confirmation, or configure <code>.env</code> for live PostgreSQL persistence.
              </p>
              <label className="mt-3 inline-flex min-h-[44px] items-center gap-2.5 cursor-pointer text-xs font-semibold text-[var(--text-heading)]">
                <input
                  type="checkbox"
                  checked={allowStagingTest}
                  onChange={(e) => setAllowStagingTest(e.target.checked)}
                  className="check-input"
                />
                <span>Enable Local Staging Test Mode</span>
              </label>
            </div>
          </div>
        </div>
      )}

      <FormPanel onSubmit={handleSubmit} noValidate>
        <div className="border-b border-[var(--border-subtle)] pb-4">
          <h3 className="type-title">{title}</h3>
          <p className="type-small mt-1">{subtitle}</p>
        </div>

        {submissionResult && !submissionResult.success && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-xs font-semibold text-red-700 dark:text-red-300"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{submissionResult.error}</span>
          </div>
        )}

        {/* Hidden Honeypot Spam Protection */}
        <input
          type="text"
          name="honeypot"
          value={formData.honeypot}
          onChange={handleChange}
          className="sr-only"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="form-grid">
          <Input
            id={`${idPrefix}-fullName`}
            label="Full Name"
            name="fullName"
            placeholder="e.g. Rachel Adams"
            required
            value={formData.fullName}
            onChange={handleChange}
            error={errors.fullName}
            disabled={isSubmitting}
          />

          <Input
            id={`${idPrefix}-email`}
            label="Email Address"
            name="email"
            type="email"
            placeholder="e.g. rachel@example.com"
            required
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            disabled={isSubmitting}
            hint={compact ? undefined : 'We will reply directly to this address.'}
          />
        </div>

        <div className="form-grid">
          <Input
            id={`${idPrefix}-phone`}
            label="Contact Telephone / WhatsApp"
            name="phone"
            type="tel"
            placeholder="e.g. 03459364951 / +92 345 9364951"
            required
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
            disabled={isSubmitting}
          />

          <Select
            id={`${idPrefix}-serviceInterest`}
            label="Area of Support"
            name="serviceInterest"
            value={formData.serviceInterest}
            onChange={handleChange}
            options={[
              { value: 'Admission Support', label: 'Admission Assistance & Guidance' },
              { value: 'Assignment Learning Support', label: 'Assignment & Study Support' },
              { value: 'Examination Coordination', label: 'Examination Arrangements' },
              { value: 'Workshops & Events', label: 'Workshops & Academic Seminars' },
              { value: 'General Academic Inquiry', label: 'General Student Support' },
            ]}
            required
            disabled={isSubmitting}
          />
        </div>

        <Input
          id={`${idPrefix}-subject`}
          label="Inquiry Subject"
          name="subject"
          placeholder="e.g. Guidance on upcoming intake / study support"
          required
          value={formData.subject}
          onChange={handleChange}
          error={errors.subject}
          disabled={isSubmitting}
        />

        <Textarea
          id={`${idPrefix}-message`}
          label="Inquiry Details"
          name="message"
          placeholder="Describe your current educational stage, target goals, and how our advisory desk can help..."
          rows={compact ? 4 : 5}
          required
          value={formData.message}
          onChange={handleChange}
          error={errors.message}
          disabled={isSubmitting}
        />

        <div className="border-t border-[var(--border-subtle)] pt-3">
          <Checkbox
            id={`${idPrefix}-consent`}
            label="I agree to be contacted by BZ Education regarding my educational inquiry."
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            error={errors.consent}
            disabled={isSubmitting}
            required
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <Button
            type="submit"
            variant="primary"
            iconRight={Send}
            size="lg"
            loading={isSubmitting}
          >
            {isSubmitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
          </Button>
          <span className="text-xs text-[var(--text-muted-ui)] flex items-center gap-1.5">
            <Lock className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
            <span>Confidential student inquiry</span>
          </span>
        </div>
      </FormPanel>
    </div>
  )
}
