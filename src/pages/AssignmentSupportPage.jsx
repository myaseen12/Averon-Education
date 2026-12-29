import { useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  BookOpenCheck,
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

export default function AssignmentSupportPage() {
  const { config, whatsappChatUrl, whatsappDisplayNumber, isWhatsAppContactEnabled } =
    useSiteConfig()

  usePageMeta(
    `Assignment Learning Support | ${config.name}`,
    'Request academic tutoring, concept explanation, structural outline feedback, and proofreading support from BZ Education.'
  )

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    topic: '',
    deadline: '',
    helpType: 'Concept Tutoring',
    academicLevel: 'Undergraduate',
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
      newErrors.email = 'Please provide a valid email format.'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Contact telephone is required.'
    } else if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Please provide a valid phone number (minimum 7 digits).'
    }
    if (!formData.subject.trim()) newErrors.subject = 'Academic subject is required.'
    if (!formData.topic.trim()) newErrors.topic = 'Assignment title or topic is required.'
    if (!formData.deadline) newErrors.deadline = 'Target review deadline is required.'
    if (!formData.message.trim()) {
      newErrors.message = 'Please describe the tutoring or feedback focus required.'
    }
    if (!formData.privacyConsent) {
      newErrors.privacyConsent = 'You must confirm the academic integrity policy.'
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
      serviceType: 'assignment-support',
      prefix: 'ASG',
      formData: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: `${formData.subject} (${formData.academicLevel})`,
        topic: formData.topic,
        deadline: formData.deadline,
        helpType: formData.helpType,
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
        eyebrow="Service Request · 02"
        title="Assignment Learning"
        highlight="Support."
        description="Request focused subject tutoring, concept clarification, structural outline reviews, and proofreading within strict academic ethics."
      />

      <section className="section-spacer">
        <Container width="wide">
          <div className="mb-8">
            <Link
              to="/services#assignment-support"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Back to Services Overview</span>
            </Link>
          </div>

          <div className="mb-8 rounded-[24px] border border-[var(--color-yellow)]/45 bg-[var(--color-yellow-soft)] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <BookOpenCheck className="size-5 shrink-0 text-[var(--text-heading)] mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-heading text-sm font-bold text-[var(--text-heading)]">
                  Academic Integrity &amp; Learning Support Policy
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-body)]">
                  BZ Education supports students through tutoring, proofreading, constructive feedback, and concept explanation. <strong>We do not write, rewrite, or complete coursework on behalf of students.</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              {!isSupabaseConfigured && (
                <div className="rounded-[24px] border border-amber-400/40 bg-amber-500/10 p-5 text-sm">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="size-5 shrink-0 text-amber-500 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-heading text-sm font-bold text-[var(--text-heading)]">
                        Backend Storage Connection Status: Standby
                      </h3>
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
                  <h2 className="type-headline">Learning Support Request Received</h2>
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
                    <p>• Subject &amp; topic: <strong>{formData.subject}</strong> — {formData.topic}</p>
                    <p>• Requested support: <strong>{formData.helpType}</strong></p>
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
                          subject: '',
                          topic: '',
                          deadline: '',
                          helpType: 'Concept Tutoring',
                          academicLevel: 'Undergraduate',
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
                    <h2 className="type-title">Assignment &amp; Coursework Details</h2>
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
                      placeholder="e.g. Maya Al-Mansoor"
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
                      placeholder="e.g. maya@example.com"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      error={errors.email}
                      disabled={isSubmitting}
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
                      label="Academic Level"
                      name="academicLevel"
                      value={formData.academicLevel}
                      onChange={handleInputChange}
                      options={[
                        { value: 'Undergraduate', label: 'Undergraduate (Year 1 – 3)' },
                        { value: 'Postgraduate', label: 'Postgraduate (Master’s / MSc / MA)' },
                        { value: 'Doctoral', label: 'Doctoral (PhD Candidate)' },
                        { value: 'Pre-University', label: 'Pre-University / Foundation' },
                      ]}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="form-grid">
                    <Input
                      label="Academic Subject / Discipline"
                      name="subject"
                      placeholder="e.g. Economics, Law, Engineering"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      error={errors.subject}
                      disabled={isSubmitting}
                    />
                    <Select
                      label="Primary Support Focus"
                      name="helpType"
                      value={formData.helpType}
                      onChange={handleInputChange}
                      options={[
                        { value: 'Concept Tutoring', label: 'Concept Explanation & Subject Tutoring' },
                        { value: 'Structural Outline Review', label: 'Structural Outline & Argument Review' },
                        { value: 'Proofreading & Clarity', label: 'Academic Proofreading (Grammar & Flow)' },
                        { value: 'Referencing & Citation', label: 'Referencing & Citation Guidance' },
                        { value: 'Rubric Diagnostic', label: 'Assessment Rubric Diagnostic' },
                      ]}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="form-grid">
                    <Input
                      label="Assignment Title / Topic"
                      name="topic"
                      placeholder="e.g. Fiscal Policy Literature Review"
                      required
                      value={formData.topic}
                      onChange={handleInputChange}
                      error={errors.topic}
                      disabled={isSubmitting}
                    />
                    <Input
                      label="Target Submission Deadline"
                      name="deadline"
                      type="date"
                      required
                      value={formData.deadline}
                      onChange={handleInputChange}
                      error={errors.deadline}
                      disabled={isSubmitting}
                    />
                  </div>

                  <Textarea
                    label="Learning Guidance Needs"
                    name="message"
                    placeholder="Describe where you need tutoring, feedback, structure review, or proofreading..."
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    error={errors.message}
                    disabled={isSubmitting}
                  />

                  <FileInput
                    label="Assignment Prompt, Rubric, or Draft (Optional)"
                    name="file"
                    accept=".pdf,.docx,.doc,.txt,.rtf,.png,.jpg,.jpeg"
                    hint="PDF, Word, or image up to 10 MB."
                    onChange={handleFileChange}
                    error={errors.file}
                    disabled={isSubmitting}
                  />

                  <div className="border-t border-[var(--border-subtle)] pt-3">
                    <Checkbox
                      label="I understand that BZ Education provides tutoring, proofreading, and learning guidance, and strictly upholds student authorship."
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
                      Submit Learning Support Request
                    </Button>
                    <span className="text-xs text-[var(--text-muted-ui)] flex items-center gap-1.5">
                      <Lock className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                      <span>Confidential student inquiry</span>
                    </span>
                  </div>
                </FormPanel>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="ui-panel p-6 sm:p-7 space-y-4">
                <span className="type-eyebrow">Ethical Standards</span>
                <h2 className="type-title">What Our Tutors Provide</h2>
                <ul className="space-y-3 text-xs leading-relaxed text-[var(--text-body)]">
                  {[
                    'Individualized concept explanation and analytical feedback.',
                    'Feedback on clarity, grammar, flow, and academic style.',
                    'Referencing and source attribution guidance.',
                    'Rubric alignment reviews to guide independent revision.',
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
                  <h3 className="type-title">Deadline Inquiries</h3>
                  <p className="type-small">
                    Approaching a review deadline? Reach our advisory desk directly via WhatsApp.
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
