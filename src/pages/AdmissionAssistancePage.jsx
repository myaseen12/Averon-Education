import { useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Button,
  Checkbox,
  Container,
  FileInput,
  FormPanel,
  Input,
  Select,
  Textarea,
} from '../components/ui'
import PageHero from '../components/ui/PageHero'
import { WhatsAppIcon } from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { isSupabaseConfigured } from '../lib/supabase'
import {
  isValidEmail,
  isValidPhone,
  submitServiceInquiry,
  validateAttachment,
} from '../lib/inquiryService'
import { usePageMeta } from '../lib/usePageMeta'

export default function AdmissionAssistancePage() {
  const { config, whatsappChatUrl, whatsappDisplayNumber, isWhatsAppContactEnabled } =
    useSiteConfig()

  usePageMeta(
    `Admission Assistance Request | ${config.name}`,
    'Submit an admission assistance request to BZ Education for structured course entry guidance, document checklists, and timeline support.'
  )

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    degreeLevel: 'Undergraduate',
    programSubject: '',
    targetInstitutions: '',
    message: '',
    privacyConsent: false,
    honeypot: '',
  })

  const [selectedFile, setSelectedFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null
    if (!file) {
      setSelectedFile(null)
      return
    }

    const validation = validateAttachment(file)
    if (!validation.valid) {
      setErrors((prev) => ({ ...prev, file: validation.error }))
      setSelectedFile(null)
    } else {
      setErrors((prev) => ({ ...prev, file: null }))
      setSelectedFile(file)
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (formData.honeypot) return false
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.'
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
    if (!formData.programSubject.trim()) {
      newErrors.programSubject = 'Please indicate your target program or subject of study.'
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details regarding your admissions goals.'
    }
    if (!formData.privacyConsent) {
      newErrors.privacyConsent = 'You must acknowledge the consent statement to submit.'
    }
    if (selectedFile) {
      const fileValidation = validateAttachment(selectedFile)
      if (!fileValidation.valid) {
        newErrors.file = fileValidation.error
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmissionResult(null)

    const result = await submitServiceInquiry({
      serviceType: 'admission-assistance',
      prefix: 'ADM',
      formData: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        programSubject: `${formData.degreeLevel}: ${formData.programSubject}${formData.targetInstitutions ? ` (Target: ${formData.targetInstitutions})` : ''}`,
        message: formData.message,
      },
      file: selectedFile,
      allowStagingPreview: allowStagingTest,
    })

    setIsSubmitting(false)
    setSubmissionResult(result)
  }

  return (
    <div>
      <PageHero
        eyebrow="Service Request · 01"
        title="Admission Support"
        highlight="Request."
        description="Submit your target program interests, academic background, and optional supporting files for structured admissions guidance."
      />

      <section className="section-spacer">
        <Container width="wide">
          <div className="mb-8">
            <Link
              to="/services#admission-assistance"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Back to Services Overview</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              {!isSupabaseConfigured && (
                <div className="rounded-[24px] border border-amber-400/40 bg-amber-500/10 p-5 text-sm">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="size-5 shrink-0 text-amber-500 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="font-heading text-sm font-bold text-[var(--text-heading)]">
                        Backend Storage Connection Status: Standby
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted-ui)]">
                        Live Supabase credentials are not detected locally. Enable Local Staging Test Mode to preview validation and reference confirmation.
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

              {submissionResult && submissionResult.success ? (
                <div className="ui-panel p-8 sm:p-10 space-y-6">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                    <CheckCircle2 className="size-8" aria-hidden="true" />
                  </div>
                  <h2 className="type-headline">Admission Inquiry Received Successfully</h2>
                  <div className="rounded-2xl border border-[var(--color-yellow)]/45 bg-[var(--color-yellow-soft)] p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                      Official Reference Number
                    </span>
                    <p className="font-mono text-2xl font-bold text-[var(--text-heading)] mt-1">
                      {submissionResult.referenceNumber}
                    </p>
                  </div>
                  {submissionResult.isStagingPreview && (
                    <p className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-3.5 text-xs font-medium">
                      {submissionResult.message}
                    </p>
                  )}
                  <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-body)]">
                    <p>• Program interest: <strong>{formData.programSubject}</strong> ({formData.degreeLevel})</p>
                    <p>• Reply address: <strong>{formData.email}</strong></p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => {
                        setSubmissionResult(null)
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          degreeLevel: 'Undergraduate',
                          programSubject: '',
                          targetInstitutions: '',
                          message: '',
                          privacyConsent: false,
                          honeypot: '',
                        })
                        setSelectedFile(null)
                      }}
                    >
                      Submit Another Request
                    </Button>
                    <Button to="/services" variant="secondary">
                      View All Services
                    </Button>
                  </div>
                </div>
              ) : (
                <FormPanel onSubmit={handleSubmit} noValidate>
                  <div className="border-b border-[var(--border-subtle)] pb-4">
                    <h2 className="type-title">Candidate &amp; Program Information</h2>
                    <p className="type-small mt-1">Fields marked with * are required.</p>
                  </div>

                  {submissionResult && !submissionResult.success && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-xs font-semibold text-red-700 dark:text-red-300 flex items-start gap-2.5"
                    >
                      <AlertCircle className="size-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submissionResult.error}</span>
                    </div>
                  )}

                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleInputChange}
                    className="sr-only"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="form-grid">
                    <Input
                      label="Full Name"
                      name="fullName"
                      placeholder="e.g. Liam Montgomery"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      error={errors.fullName}
                      disabled={isSubmitting}
                    />
                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="e.g. liam@example.com"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      error={errors.email}
                      disabled={isSubmitting}
                      hint="Consultation outline will be sent here."
                    />
                  </div>

                  <div className="form-grid">
                    <Input
                      label="Contact Telephone"
                      name="phone"
                      type="tel"
                      placeholder="e.g. 03459364951 / +92 345 9364951"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      error={errors.phone}
                      disabled={isSubmitting}
                    />
                    <Select
                      label="Intended Degree Level"
                      name="degreeLevel"
                      value={formData.degreeLevel}
                      onChange={handleInputChange}
                      options={[
                        { value: 'Undergraduate', label: 'Undergraduate (Bachelor’s / Foundation)' },
                        { value: 'Postgraduate', label: 'Postgraduate (Master’s / PGDip)' },
                        { value: 'Doctoral', label: 'Doctoral (PhD / Research)' },
                        { value: 'Professional', label: 'Professional Diploma / Certificate' },
                      ]}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="form-grid">
                    <Input
                      label="Preferred Program or Subject Area"
                      name="programSubject"
                      placeholder="e.g. BSc Computer Science, Law LLB"
                      required
                      value={formData.programSubject}
                      onChange={handleInputChange}
                      error={errors.programSubject}
                      disabled={isSubmitting}
                    />
                    <Input
                      label="Target Institutions (Optional)"
                      name="targetInstitutions"
                      placeholder="Universities or colleges under consideration"
                      value={formData.targetInstitutions}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                  </div>

                  <Textarea
                    label="Academic Background & Admissions Goals"
                    name="message"
                    placeholder="Describe your current qualifications, intended start term, and specific admissions guidance needed..."
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    error={errors.message}
                    disabled={isSubmitting}
                  />

                  <FileInput
                    label="Academic Transcripts or Draft Statement (Optional)"
                    name="file"
                    accept=".pdf,.docx,.doc,.txt,.rtf,.png,.jpg,.jpeg"
                    hint="Attach transcripts, certificates, or CV (up to 10 MB)."
                    onChange={handleFileChange}
                    error={errors.file}
                    disabled={isSubmitting}
                  />

                  <div className="border-t border-[var(--border-subtle)] pt-3">
                    <Checkbox
                      label="I understand that BZ Education provides independent academic advisory and does not guarantee admission decisions."
                      name="privacyConsent"
                      checked={formData.privacyConsent}
                      onChange={handleInputChange}
                      error={errors.privacyConsent}
                      disabled={isSubmitting}
                      required
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={isSubmitting}
                      iconRight={Send}
                    >
                      Submit Admission Request
                    </Button>
                    <span className="text-xs text-[var(--text-muted-ui)] flex items-center gap-1.5">
                      <Lock className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                      <span>Confidential inquiry</span>
                    </span>
                  </div>
                </FormPanel>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="ui-panel p-6 sm:p-7 space-y-4">
                <span className="type-eyebrow">Service Scope</span>
                <h2 className="type-title">What Advisory Covers</h2>
                <ul className="space-y-3 text-xs leading-relaxed text-[var(--text-body)]">
                  {[
                    'Course entry criteria and qualification matching.',
                    'Document checklist and structural application review.',
                    'Submission timeline planning for target intakes.',
                    'Clarification on institutional requirements and offers.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ShieldCheck className="size-4 shrink-0 text-[var(--color-blue)] dark:text-[var(--color-yellow)] mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <div className="ui-card-soft p-6 space-y-3">
                  <span className="type-eyebrow">Direct Channel</span>
                  <h3 className="type-title">Quick WhatsApp Consultation</h3>
                  <p className="type-small">
                    Prefer speaking directly with an adviser about admission requirements?
                  </p>
                  <a
                    href={whatsappChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm bg-[#0F766E] text-white border-[#0F766E] hover:bg-[#0B5F59] font-bold w-full"
                  >
                    <WhatsAppIcon className="size-4" />
                    <span>Chat ({whatsappDisplayNumber})</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
