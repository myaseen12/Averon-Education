import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  AlertCircle,
  FileUp,
  Send,
  ArrowLeft,
  ShieldCheck,
  GraduationCap,
  Lock,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Container,
  Button,
  SectionHeading,
  FormPanel,
  Input,
  Textarea,
  Checkbox,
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

export default function AdmissionAssistancePage() {
  const { whatsappChatUrl, whatsappDisplayNumber, isWhatsAppContactEnabled } = useSiteConfig()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    programSubject: '',
    message: '',
    privacyConsent: false,
  })

  const [selectedFile, setSelectedFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  useEffect(() => {
    document.title = `Admission Assistance Request | ${site.name}`
  }, [])

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    // Clear error for field on change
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
      newErrors.email = 'Please provide a valid email format (e.g. name@domain.com).'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Contact telephone is required.'
    } else if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Please provide a valid phone number (minimum 7 digits).'
    }

    if (!formData.programSubject.trim()) {
      newErrors.programSubject = 'Please indicate your preferred program or subject of study.'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide inquiry details regarding your admissions goals.'
    }

    if (!formData.privacyConsent) {
      newErrors.privacyConsent = 'You must acknowledge the privacy consent to submit an inquiry.'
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
      serviceType: 'admission-assistance',
      prefix: 'ADM',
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
        {/* Breadcrumb / Back Link */}
        <div className="mb-6">
          <Link
            to="/services#admission-assistance"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Services Overview</span>
          </Link>
        </div>

        {/* Section Heading */}
        <SectionHeading
          eyebrow="Service Request"
          title="Admission Assistance Request"
          description="Submit your admissions inquiry, target program interests, and background. Our advisory desk will review your details and provide structured guidance on application procedures."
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
                      Live Supabase credentials are not detected in the local environment. To record submissions directly into your production database cluster and private document bucket, add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>.env</code>.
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
                  Admission Inquiry Received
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
                  <h4 className="font-heading font-semibold text-navy">What Happens Next:</h4>
                  <ul className="space-y-2 text-xs">
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>An admissions adviser will review your preferred program: <strong>{formData.programSubject}</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>We will send an initial assessment and meeting schedule to <strong>{formData.email}</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold font-bold">•</span>
                      <span>Quote reference code <strong>{submissionResult.referenceNumber}</strong> in any future correspondence.</span>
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
                        programSubject: '',
                        message: '',
                        privacyConsent: false,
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
                  <h3 className="type-title text-navy">Candidate & Program Information</h3>
                  <p className="type-small text-muted">
                    Fields marked with an asterisk (<span className="text-gold font-bold">*</span>) are required.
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
                    hint="We will send consultation details to this address."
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
                    label="Preferred Program or Subject"
                    name="programSubject"
                    placeholder="e.g. BSc Computer Science / Law LLB"
                    required
                    value={formData.programSubject}
                    onChange={handleInputChange}
                    error={errors.programSubject}
                    disabled={isSubmitting}
                    hint="Target course, degree level, or academic field."
                  />
                </div>

                <Textarea
                  label="Inquiry Message & Admissions Background"
                  name="message"
                  placeholder="Describe your current qualifications (A-Levels, IB, High School Diploma), target institutions, and specific admissions guidance needed..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  error={errors.message}
                  disabled={isSubmitting}
                />

                {/* Optional Document Upload */}
                <div className="border border-line bg-ivory/50 p-5 rounded-sm">
                  <label htmlFor="admission-file" className="field-label">
                    <span className="flex items-center gap-1.5 font-semibold text-navy">
                      <FileUp className="size-4 text-gold" aria-hidden="true" />
                      <span>Optional Document Upload (Transcripts, Certificates, CV)</span>
                    </span>
                    <span className="text-xs text-muted font-normal">Max 10MB</span>
                  </label>

                  <input
                    id="admission-file"
                    type="file"
                    accept=".pdf,.docx,.doc,.txt,.png,.jpg,.jpeg"
                    onChange={handleFileChange}
                    disabled={isSubmitting}
                    className="mt-2 block w-full text-xs text-charcoal file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border file:border-navy file:text-xs file:font-semibold file:bg-navy file:text-ivory hover:file:bg-navy/90 file:cursor-pointer cursor-pointer"
                  />

                  <p className="mt-2 text-xs text-muted flex items-center gap-1">
                    <Lock className="size-3 text-gold shrink-0" aria-hidden="true" />
                    <span>Uploaded documents are kept private and accessible strictly by authorized admissions personnel.</span>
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

                {/* Privacy Consent Checkbox */}
                <Checkbox
                  label="I agree to BZ Education storing my details to provide admission guidance in accordance with the Privacy Policy."
                  name="privacyConsent"
                  checked={formData.privacyConsent}
                  onChange={handleInputChange}
                  required
                  error={errors.privacyConsent}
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
                    Submit Admission Request
                  </Button>
                </div>
              </FormPanel>
            )}
          </div>

          {/* Right Sidebar: Guidance & Scope */}
          <div className="space-y-6 lg:col-span-4">
            <div className="border border-line bg-white p-6 shadow-rest">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="size-5 text-gold" aria-hidden="true" />
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider">
                  Admissions Guidance Scope
                </h4>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-charcoal leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-gold font-bold">•</span>
                  <span>Entry criteria and prerequisite mapping for selective institutions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold font-bold">•</span>
                  <span>Application timeline and critical deadlines management.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold font-bold">•</span>
                  <span>Document and academic portfolio reviews before submission.</span>
                </li>
              </ul>
            </div>

            <div className="border border-line bg-white p-6 shadow-rest">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="size-5 text-gold" aria-hidden="true" />
                <h4 className="font-heading text-sm font-bold text-navy uppercase tracking-wider">
                  Our Confidentiality Pledge
                </h4>
              </div>

              <p className="mt-3 text-xs text-charcoal leading-relaxed">
                Candidate academic records, transcripts, and contact information are held under strict confidentiality. BZ Education never sells or transfers your information to third-party marketing services.
              </p>
            </div>

            {isWhatsAppContactEnabled && whatsappChatUrl && (
              <div className="border border-line bg-white p-6 shadow-rest space-y-2">
                <span className="type-eyebrow text-[#25D366]">Quick Guidance</span>
                <h4 className="font-heading text-sm font-bold text-navy">
                  Need Immediate Admissions Advice?
                </h4>
                <p className="text-xs text-muted leading-relaxed">
                  Connect with our admissions desk on WhatsApp for prompt responses regarding application timelines and prerequisites.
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
