import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  AlertCircle,
  Send,
  ArrowLeft,
  CalendarCheck,
  ShieldAlert,
  Info,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Container,
  Button,
  SectionHeading,
  FormPanel,
  Input,
  Textarea,
} from '../components/ui'
import { WhatsAppIcon } from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { site } from '../lib/site'
import { isSupabaseConfigured } from '../lib/supabase'
import {
  isValidEmail,
  isValidPhone,
  submitServiceInquiry,
} from '../lib/inquiryService'

export default function ExaminationArrangementsPage() {
  const { whatsappChatUrl, whatsappDisplayNumber, isWhatsAppContactEnabled } = useSiteConfig()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    examDetails: '',
    preferredDate: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  useEffect(() => {
    document.title = `Examination Arrangements Request | ${site.name}`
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

    if (!formData.examDetails.trim()) {
      newErrors.examDetails = 'Please specify the examination or subject details.'
    }

    if (!formData.preferredDate.trim()) {
      newErrors.preferredDate = 'Please specify your preferred date or examination window.'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide inquiry details regarding your coordination requirements.'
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
      serviceType: 'examination-arrangements',
      prefix: 'EXM',
      formData,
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
            to="/services#examination-arrangements"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Services Overview</span>
          </Link>
        </div>

        {/* Section Heading */}
        <SectionHeading
          eyebrow="Service Request"
          title="Examination Arrangements Request"
          description="Inquire about examination logistics, schedule information, external candidate registration, and special accommodation coordination."
          size="display"
        />

        {/* Explicit Compliance Notice Banner */}
        <div className="mt-8 border border-amber-300 bg-amber-50/80 p-5 shadow-rest">
          <div className="flex items-start gap-3">
            <ShieldAlert className="size-5 shrink-0 text-amber-800 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-amber-950">
                Official Compliance & Role Clarification
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-amber-900 font-medium">
                BZ Education acts strictly as an educational advisory and candidate coordination facilitator. BZ Education does not possess, represent, or imply official authority to conduct university examinations or award formal academic degrees.
              </p>
            </div>
          </div>
        </div>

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
                  Examination Inquiry Logged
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
                  <h4 className="font-heading font-semibold text-navy">Recorded Specifications:</h4>
                  <ul className="space-y-2 text-xs">
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>Examination Details: <strong>{formData.examDetails}</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>Target Window / Date: <strong>{formData.preferredDate}</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>Our coordination team will review testing formalities and respond to <strong>{formData.email}</strong>.</span>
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
                        examDetails: '',
                        preferredDate: '',
                        message: '',
                      })
                    }}
                  >
                    Submit Another Inquiry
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
                  <h3 className="type-title text-navy">Assessment Coordination Details</h3>
                  <p className="type-small text-muted">
                    Please provide full details on the examination, exam board, or qualification you are preparing for.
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
                    placeholder="e.g. Marcus Sterling"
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
                    placeholder="e.g. marcus@example.com"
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
                    label="Exam or Subject Details"
                    name="examDetails"
                    placeholder="e.g. A-Level Mathematics / Awarding Examination Board"
                    required
                    value={formData.examDetails}
                    onChange={handleInputChange}
                    error={errors.examDetails}
                    disabled={isSubmitting}
                    hint="Qualification level, subject code, or awarding institution."
                  />
                </div>

                <Input
                  label="Preferred Date or Target Examination Window"
                  name="preferredDate"
                  placeholder="e.g. May/June 2027 Series or Specific Date"
                  required
                  value={formData.preferredDate}
                  onChange={handleInputChange}
                  error={errors.preferredDate}
                  disabled={isSubmitting}
                  hint="Provide your targeted assessment session or month."
                />

                <Textarea
                  label="Inquiry Message & Coordination Needs"
                  name="message"
                  placeholder="Detail any special accommodation logistics, timetable inquiries, external registration questions, or preparation guidance needed..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  error={errors.message}
                  disabled={isSubmitting}
                />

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
                    Submit Examination Inquiry
                  </Button>
                </div>
              </FormPanel>
            )}
          </div>

          {/* Right Sidebar: Coordination Scope & Information */}
          <div className="space-y-6 lg:col-span-4">
            <div className="border border-line bg-white p-6 shadow-rest">
              <div className="flex items-center gap-2.5">
                <CalendarCheck className="size-5 text-gold" aria-hidden="true" />
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider">
                  Scope of Support
                </h4>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-charcoal leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-gold font-bold">•</span>
                  <span>Assessment date tracking and external candidate entry advisory.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold font-bold">•</span>
                  <span>Coordination of special examination accommodations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold font-bold">•</span>
                  <span>Pre-exam briefing on venue rules and allowed materials.</span>
                </li>
              </ul>
            </div>

            <div className="border border-line bg-white p-6 shadow-rest">
              <div className="flex items-center gap-2.5">
                <Info className="size-5 text-gold" aria-hidden="true" />
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider">
                  Important Clarification
                </h4>
              </div>

              <p className="mt-3 text-xs text-charcoal leading-relaxed">
                BZ Education is an independent advisory and logistical coordination facilitator. Candidates sit examinations with authorized external examination centers and examination boards.
              </p>
            </div>

            {isWhatsAppContactEnabled && whatsappChatUrl && (
              <div className="border border-line bg-white p-6 shadow-rest space-y-2">
                <span className="type-eyebrow text-[#25D366]">Exam Coordination</span>
                <h4 className="font-heading text-sm font-bold text-navy">
                  Assessment Schedule Questions?
                </h4>
                <p className="text-xs text-muted leading-relaxed">
                  Chat directly with our examination logistics desk on WhatsApp for date confirmations and venue guidance.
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
          </div>
        </div>
      </Container>
    </div>
  )
}
