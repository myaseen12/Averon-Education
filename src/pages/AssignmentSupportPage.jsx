import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  AlertCircle,
  FileUp,
  Send,
  ArrowLeft,
  BookOpenCheck,
  Lock,
  Calendar,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Container,
  Button,
  SectionHeading,
  FormPanel,
  Input,
  Textarea,
  Select,
} from '../components/ui'
import { WhatsAppIcon } from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { site } from '../lib/site'
import { isSupabaseConfigured } from '../lib/supabase'
import {
  isValidEmail,
  isValidPhone,
  validateAttachment,
  submitServiceInquiry,
} from '../lib/inquiryService'

export default function AssignmentSupportPage() {
  const { whatsappChatUrl, whatsappDisplayNumber, isWhatsAppContactEnabled } = useSiteConfig()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    topic: '',
    deadline: '',
    helpType: 'Tutoring',
    message: '',
  })

  const [selectedFile, setSelectedFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  useEffect(() => {
    document.title = `Assignment Support Request | ${site.name}`
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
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

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.'
    }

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

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject or discipline is required.'
    }

    if (!formData.topic.trim()) {
      newErrors.topic = 'Assignment topic or module title is required.'
    }

    if (!formData.deadline) {
      newErrors.deadline = 'Submission deadline is required.'
    }

    if (!formData.helpType) {
      newErrors.helpType = 'Please select a help type.'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details on the guidance needed or specific rubric criteria.'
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

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    const result = await submitServiceInquiry({
      serviceType: 'assignment-support',
      prefix: 'ASG',
      formData,
      file: selectedFile,
      allowStagingPreview: allowStagingTest,
    })

    setIsSubmitting(false)
    setSubmissionResult(result)
  }

  return (
    <div className="section-spacer">
      <Container width="wide">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            to="/services#assignment-support"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Services Overview</span>
          </Link>
        </div>

        {/* Section Heading */}
        <SectionHeading
          eyebrow="Service Request"
          title="Assignment Support Request"
          description="Request academic guidance, tutoring, concept explanations, and constructive proofreading for your coursework and research assignments."
          size="display"
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Main Form Column */}
          <div className="lg:col-span-8">
            {/* Backend Connectivity Status Alert */}
            {!isSupabaseConfigured && (
              <div className="mb-8 border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950 shadow-rest">
                <div className="flex items-start gap-3">
                  <AlertCircle className="size-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="font-heading font-semibold text-amber-900">
                      Backend Storage Connection Status: Standby
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-amber-900/90">
                      Live Supabase database connection is not configured in local environment. Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in <code>.env</code> to store submissions in production.
                    </p>
                    <label className="mt-3 flex items-center gap-2 cursor-pointer text-xs font-semibold text-navy">
                      <input
                        type="checkbox"
                        checked={allowStagingTest}
                        onChange={(e) => setAllowStagingTest(e.target.checked)}
                        className="check-input size-4"
                      />
                      <span>Enable Local Staging Test Mode (allows form testing & reference number preview)</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Submission Confirmation State */}
            {submissionResult && submissionResult.success ? (
              <div className="surface-card p-8 md:p-12 border-t-4 border-t-gold">
                <div className="flex size-14 items-center justify-center rounded-sm bg-navy text-gold">
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </div>

                <h3 className="type-headline mt-6 text-navy">
                  Assignment Request Received
                </h3>

                <div className="mt-4 rounded-sm border border-gold bg-gold/10 p-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Official Reference Number:
                  </span>
                  <p className="font-mono text-2xl font-bold tracking-wider text-navy mt-1">
                    {submissionResult.referenceNumber}
                  </p>
                </div>

                {submissionResult.isStagingPreview && (
                  <p className="mt-4 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 p-3 rounded-sm">
                    {submissionResult.message}
                  </p>
                )}

                <div className="mt-6 space-y-3 text-sm text-charcoal border-t border-line pt-6">
                  <h4 className="font-heading font-semibold text-navy">Request Summary:</h4>
                  <ul className="space-y-2 text-xs">
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>Subject & Topic: <strong>{formData.subject}</strong> — {formData.topic}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>Selected Help Type: <strong>{formData.helpType}</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>Target Deadline: <strong>{formData.deadline}</strong></span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-4 pt-4 border-t border-line">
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
                        helpType: 'Tutoring',
                        message: '',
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
              /* Request Form */
              <FormPanel onSubmit={handleSubmit}>
                <div className="border-b border-line pb-4">
                  <h3 className="type-title text-navy">Assignment Specifications</h3>
                  <p className="type-small text-muted">
                    Please provide detailed criteria so our advisers can assign the appropriate subject specialist.
                  </p>
                </div>

                {/* Submission Error Banner */}
                {submissionResult && !submissionResult.success && (
                  <div className="border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900 flex items-start gap-2.5">
                    <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                    <span>{submissionResult.error}</span>
                  </div>
                )}

                <div className="form-grid">
                  <Input
                    label="Full Name"
                    name="fullName"
                    placeholder="e.g. Eleanor Vance"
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
                    placeholder="e.g. eleanor@example.com"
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
                    placeholder="e.g. +44 20 7946 0991"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    error={errors.phone}
                    disabled={isSubmitting}
                  />

                  <Input
                    label="Subject / Academic Discipline"
                    name="subject"
                    placeholder="e.g. Corporate Law / Macroeconomics"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    error={errors.subject}
                    disabled={isSubmitting}
                  />
                </div>

                <div className="form-grid">
                  <Input
                    label="Assignment Topic or Module Title"
                    name="topic"
                    placeholder="e.g. Contractual Remedies in Common Law"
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

                {/* Help Type Selection */}
                <Select
                  label="Help Type Required"
                  name="helpType"
                  value={formData.helpType}
                  onChange={handleInputChange}
                  required
                  error={errors.helpType}
                  disabled={isSubmitting}
                  options={[
                    { value: 'Tutoring', label: 'Tutoring (Individual concept discussions & understanding)' },
                    { value: 'Feedback', label: 'Feedback (Critical review of draft structure & arguments)' },
                    { value: 'Proofreading', label: 'Proofreading (Grammar, academic tone, syntax & citations)' },
                    { value: 'Concept Explanation', label: 'Concept Explanation (Detailed breakdown of theories/models)' },
                  ]}
                  placeholder=""
                  hint="Select the specific mode of guidance you require."
                />

                <Textarea
                  label="Inquiry Message & Assignment Brief"
                  name="message"
                  placeholder="Detail your assignment objectives, word count guidelines, specific challenges faced, and what you would like the adviser to focus on..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  error={errors.message}
                  disabled={isSubmitting}
                />

                {/* Optional Attachment with Safe File Restrictions */}
                <div className="border border-line bg-ivory/50 p-5 rounded-sm">
                  <label htmlFor="assignment-file" className="field-label">
                    <span className="flex items-center gap-1.5 font-semibold text-navy">
                      <FileUp className="size-4 text-gold" aria-hidden="true" />
                      <span>Optional Attachment (Draft, Brief, Rubric)</span>
                    </span>
                    <span className="text-xs text-muted font-normal">Max 10MB</span>
                  </label>

                  <input
                    id="assignment-file"
                    type="file"
                    accept=".pdf,.docx,.doc,.txt,.rtf"
                    onChange={handleFileChange}
                    disabled={isSubmitting}
                    className="mt-2 block w-full text-xs text-charcoal file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border file:border-navy file:text-xs file:font-semibold file:bg-navy file:text-ivory hover:file:bg-navy/90 file:cursor-pointer cursor-pointer"
                  />

                  <p className="mt-2 text-xs text-muted flex items-center gap-1">
                    <Lock className="size-3 text-gold shrink-0" aria-hidden="true" />
                    <span>Safe file formats accepted: PDF, Word (.docx, .doc), Plain Text (.txt), and RTF (.rtf).</span>
                  </p>

                  {errors.file && (
                    <p className="mt-2 text-xs font-semibold text-red-700" role="alert">
                      {errors.file}
                    </p>
                  )}
                  {selectedFile && !errors.file && (
                    <p className="mt-2 text-xs font-medium text-emerald-800">
                      Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(0)} KB)
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-line">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    iconRight={Send}
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    fullWidth
                  >
                    Submit Assignment Support Request
                  </Button>
                </div>
              </FormPanel>
            )}
          </div>

          {/* Right Sidebar: Academic Integrity Policy */}
          <div className="space-y-6 lg:col-span-4">
            <div className="border border-line bg-white p-6 shadow-rest">
              <div className="flex items-center gap-2.5">
                <BookOpenCheck className="size-5 text-gold" aria-hidden="true" />
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider">
                  Academic Ethics Standard
                </h4>
              </div>

              <p className="mt-3 text-xs text-charcoal leading-relaxed">
                BZ Education provides legitimate academic tutoring, structural review, feedback, and concept explanation. We strictly support student authorship: we do not complete, write, or ghostwrite assessments on behalf of candidates.
              </p>
            </div>

            {isWhatsAppContactEnabled && whatsappChatUrl && (
              <div className="border border-line bg-white p-6 shadow-rest space-y-2">
                <span className="type-eyebrow text-[#25D366]">Urgent Deadlines</span>
                <h4 className="font-heading text-sm font-bold text-navy">
                  Time-Sensitive Assignment Inquiry?
                </h4>
                <p className="text-xs text-muted leading-relaxed">
                  Message our academic support desk on WhatsApp for prompt scheduling and immediate tutor allocation.
                </p>
                <div className="pt-2">
                  <a
                    href={whatsappChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-navy hover:text-[#25D366] transition-colors"
                  >
                    <WhatsAppIcon className="size-4 text-[#25D366]" />
                    <span>Chat on WhatsApp ({whatsappDisplayNumber})</span>
                  </a>
                </div>
              </div>
            )}

            <div className="border border-line bg-white p-6 shadow-rest">
              <div className="flex items-center gap-2.5">
                <Calendar className="size-5 text-gold" aria-hidden="true" />
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider">
                  Turnaround Expectations
                </h4>
              </div>

              <p className="mt-3 text-xs text-charcoal leading-relaxed">
                Requests are reviewed during standard working hours. We recommend submitting support requests at least 5 business days prior to your official institution deadline.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
