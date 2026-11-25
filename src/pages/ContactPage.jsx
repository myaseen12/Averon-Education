import { useEffect, useState } from 'react'
import { CheckCircle2, Send, Clock, MapPin, Mail, ExternalLink, AlertCircle, Phone } from 'lucide-react'
import { Container, Button, SectionHeading, FormPanel, Input, Textarea, Checkbox } from '../components/ui'
import { WhatsAppIcon, WhatsAppCommunityIcon, FacebookIcon } from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { isValidEmail, isValidPhone, submitServiceInquiry } from '../lib/inquiryService'
import { isSupabaseConfigured } from '../lib/supabase'

export default function ContactPage() {
  const {
    config,
    whatsappChatUrl,
    whatsappDisplayNumber,
    whatsappCommunityUrl,
    facebookUrl,
    isWhatsAppContactEnabled,
    isWhatsAppCommunityEnabled,
    isFacebookEnabled,
  } = useSiteConfig()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    consent: false,
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(true)

  useEffect(() => {
    document.title = `Contact Us | ${config.name}`
  }, [config.name])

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

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please provide a valid email format (e.g. name@domain.com).'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.'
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
      formData,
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
      subject: '',
      message: '',
      consent: false,
    })
    setErrors({})
    setSubmissionResult(null)
  }

  return (
    <div className="section-spacer">
      <Container width="wide">
        {/* Premium Hero */}
        <SectionHeading
          eyebrow="Advisory Desk"
          title="Contact BZ Education"
          description="Connect with our academic advisory team regarding admissions, coursework support, examination arrangements, and structured student guidance."
          size="display"
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Main Inquiry Column */}
          <div className="lg:col-span-7">
            {submissionResult && submissionResult.success ? (
              /* Success Confirmation */
              <div className="border border-line bg-white p-8 shadow-rest md:p-10">
                <div className="flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </div>

                <h3 className="type-headline mt-6 text-navy">
                  Inquiry Successfully Received
                </h3>

                <div className="mt-4 rounded-sm border border-gold bg-[#B89A62]/10 p-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Your Official Reference Code:
                  </span>
                  <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-navy">
                    {submissionResult.referenceNumber}
                  </p>
                </div>

                {submissionResult.isStagingPreview && (
                  <p className="mt-4 rounded-sm border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
                    {submissionResult.message}
                  </p>
                )}

                <div className="mt-6 space-y-3 border-t border-line pt-6 text-sm text-charcoal">
                  <h4 className="font-heading font-semibold text-navy">Advisory Next Steps:</h4>
                  <ul className="space-y-2 text-xs">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-gold">•</span>
                      <span>An educational adviser will review your subject: <strong>{formData.subject}</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-gold">•</span>
                      <span>A written consultation response will be sent to <strong>{formData.email}</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-gold">•</span>
                      <span>Please retain your reference number <strong>{submissionResult.referenceNumber}</strong> for any follow-up inquiries.</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-4 border-t border-line pt-4">
                  <Button type="button" variant="primary" onClick={handleReset}>
                    Submit Another Inquiry
                  </Button>
                  <Button to="/services" variant="secondary">
                    Explore Educational Services
                  </Button>
                </div>
              </div>
            ) : (
              /* Contact Form */
              <FormPanel onSubmit={handleSubmit}>
                <div className="border-b border-line pb-4">
                  <h3 className="type-title text-navy">Submit an Educational Inquiry</h3>
                  <p className="type-small text-muted">
                    Fields marked with an asterisk (<span className="font-bold text-gold">*</span>) are required for advisory consultation.
                  </p>
                </div>

                {submissionResult && !submissionResult.success && (
                  <div className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900">
                    <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{submissionResult.error}</span>
                  </div>
                )}

                {/* Form Fields: Name, Email, Phone, Subject, Message */}
                <div className="form-grid">
                  <Input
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
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="e.g. rachel@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    disabled={isSubmitting}
                  />
                </div>

                <div className="form-grid">
                  <Input
                    label="Phone / Mobile"
                    name="phone"
                    type="tel"
                    placeholder="e.g. +44 20 7946 0991"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    disabled={isSubmitting}
                    hint="International numbers with country code accepted."
                  />

                  <Input
                    label="Subject"
                    name="subject"
                    placeholder="e.g. Admission Guidance / Coursework Review"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    error={errors.subject}
                    disabled={isSubmitting}
                  />
                </div>

                <Textarea
                  label="Inquiry Message"
                  name="message"
                  placeholder="Describe your current educational stage, target qualifications or examinations, and specific assistance needed..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  error={errors.message}
                  disabled={isSubmitting}
                />

                <Checkbox
                  label="I agree to be contacted by BZ Education regarding my educational support inquiry."
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  error={errors.consent}
                  disabled={isSubmitting}
                />

                {/* Developer Staging Mode Toggle for Local Evaluation */}
                {!isSupabaseConfigured && (
                  <div className="rounded-sm border border-line bg-surface/50 p-3 text-xs text-muted">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={allowStagingTest}
                        onChange={(e) => setAllowStagingTest(e.target.checked)}
                        className="rounded border-line text-gold focus:ring-gold"
                      />
                      <span>
                        Local Evaluation Mode: Generate reference number and test full confirmation flow locally (Supabase is currently awaiting client credentials).
                      </span>
                    </label>
                  </div>
                )}

                <div className="mt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    iconRight={Send}
                    size="lg"
                    fullWidth
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Recording Inquiry...' : 'Submit Inquiry'}
                  </Button>
                </div>
              </FormPanel>
            )}
          </div>

          {/* Verified Business Details & Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            {/* Verified Business Information */}
            <div className="border border-line bg-white p-6 shadow-rest md:p-8">
              <span className="type-eyebrow">Direct Office Information</span>
              <h3 className="type-title mt-2 text-navy">Verified Contact Details</h3>

              <div className="mt-6 space-y-5 text-sm">
                <div>
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                    <Clock className="size-3.5 text-gold" aria-hidden="true" />
                    <span>Operating Hours</span>
                  </span>
                  <p className="mt-1 font-medium text-navy">{config.officeHours}</p>
                </div>

                {isWhatsAppContactEnabled && whatsappChatUrl && (
                  <div>
                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                      <Phone className="size-3.5 text-gold" aria-hidden="true" />
                      <span>WhatsApp / Telephone</span>
                    </span>
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-mono font-semibold text-navy hover:text-gold transition-colors"
                    >
                      {whatsappDisplayNumber}
                    </a>
                  </div>
                )}

                <div>
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                    <Mail className="size-3.5 text-gold" aria-hidden="true" />
                    <span>Direct Email Inquiries</span>
                  </span>
                  <p className="mt-1 text-xs text-charcoal">
                    {config.email || '[Official direct email pending client confirmation. Inquiries are managed through our secure portal & WhatsApp.]'}
                  </p>
                </div>

                <div>
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                    <MapPin className="size-3.5 text-gold" aria-hidden="true" />
                    <span>Physical Office Location</span>
                  </span>
                  <p className="mt-1 text-xs text-charcoal">
                    {config.address || '[Physical campus address pending client confirmation. In accordance with verification rules, map display is held until confirmed.]'}
                  </p>
                </div>
              </div>
            </div>

            {/* Official WhatsApp Advisory & Community */}
            {(isWhatsAppContactEnabled || isWhatsAppCommunityEnabled) && (
              <div className="border border-line bg-white p-6 shadow-rest space-y-4">
                <span className="type-eyebrow text-[#25D366]">Instant Messaging</span>
                <h4 className="type-title text-navy">Official WhatsApp Channels</h4>
                <p className="type-small text-charcoal">
                  Connect directly with BZ Education academic mentors or join our student network for immediate assistance.
                </p>

                <div className="pt-2 space-y-3">
                  {isWhatsAppContactEnabled && whatsappChatUrl && (
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-sm border border-[#25D366] bg-[#25D366]/10 px-4 py-3 text-xs font-semibold text-navy hover:bg-[#25D366] hover:text-white transition-all duration-200"
                    >
                      <div className="flex items-center gap-2.5">
                        <WhatsAppIcon className="size-4 text-[#25D366] group-hover:text-white" />
                        <span>Chat on WhatsApp ({whatsappDisplayNumber})</span>
                      </div>
                      <ExternalLink className="size-3.5 opacity-80" />
                    </a>
                  )}

                  {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                    <a
                      href={whatsappCommunityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-sm border border-navy/20 bg-ivory px-4 py-3 text-xs font-semibold text-navy hover:border-[#25D366] hover:bg-[#25D366]/15 transition-all duration-200"
                    >
                      <div className="flex items-center gap-2.5">
                        <WhatsAppCommunityIcon className="size-4 text-[#25D366]" />
                        <span>Join Student WhatsApp Community</span>
                      </div>
                      <ExternalLink className="size-3.5 opacity-80" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Official Facebook Social Link */}
            {isFacebookEnabled && facebookUrl && (
              <div className="border border-line bg-white p-6 shadow-rest">
                <span className="type-eyebrow">Verified Social Network</span>
                <h4 className="type-title mt-1 text-navy">Official Facebook Page</h4>
                <p className="type-small mt-2 text-charcoal">
                  Follow the official BZ Education Facebook page for term updates, announcements, and academic discussions.
                </p>
                <div className="mt-4">
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-navy bg-navy px-4 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase transition-colors duration-200 hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <FacebookIcon className="size-4" />
                    <span>Follow on Facebook</span>
                    <ExternalLink className="size-3.5 opacity-80" />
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
