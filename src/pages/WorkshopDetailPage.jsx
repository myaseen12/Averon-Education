import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Send,
  Users,
  Info,
} from 'lucide-react'
import {
  Container,
  Button,
  SectionHeading,
  FormPanel,
  Input,
} from '../components/ui'
import { site } from '../lib/site'
import { publishedWorkshops } from '../lib/data'
import { isSupabaseConfigured } from '../lib/supabase'
import { fetchPublishedWorkshopById } from '../lib/supabaseService'
import {
  isValidEmail,
  isValidPhone,
  registerForWorkshop,
} from '../lib/inquiryService'

export default function WorkshopDetailPage() {
  const { id } = useParams()
  const initialLocal = publishedWorkshops.find((w) => (w.id === id || w.slug === id) && w.isPublished)
  const [workshop, setWorkshop] = useState(initialLocal || null)
  const [isLoading, setIsLoading] = useState(!initialLocal)
  const [isRemoteData, setIsRemoteData] = useState(false)

  const [regData, setRegData] = useState({
    fullName: '',
    email: '',
    phone: '',
  })
  const [regErrors, setRegErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [regResult, setRegResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  useEffect(() => {
    let isMounted = true
    async function loadWorkshop() {
      const res = await fetchPublishedWorkshopById(id)
      if (isMounted) {
        if (res.data) {
          setWorkshop(res.data)
          setIsRemoteData(res.isRemote)
        }
        setIsLoading(false)
      }
    }
    loadWorkshop()
    return () => {
      isMounted = false
    }
  }, [id])

  useEffect(() => {
    if (workshop) {
      document.title = `${workshop.title} | ${site.name}`
    } else if (!isLoading) {
      document.title = `Workshop Not Found | ${site.name}`
    }
  }, [workshop, isLoading])

  if (isLoading) {
    return (
      <div className="section-spacer py-24 text-center">
        <Container width="narrow">
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
            <p className="text-xs font-semibold text-navy">Loading Workshop Details...</p>
          </div>
        </Container>
      </div>
    )
  }

  if (!workshop) {
    return (
      <div className="section-spacer">
        <Container width="narrow">
          <SectionHeading
            eyebrow="404 Error"
            title="Workshop Not Found"
            description="The requested workshop session could not be located. It may have expired or is not published."
            size="display"
          />
          <div className="mt-8">
            <Button to="/workshops" variant="primary" icon={ArrowLeft}>
              Return to All Workshops
            </Button>
          </div>
        </Container>
      </div>
    )
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setRegData((prev) => ({ ...prev, [name]: value }))
    if (regErrors[name]) {
      setRegErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const validateRegForm = () => {
    const newErrors = {}
    if (!regData.fullName.trim()) newErrors.fullName = 'Full name is required.'
    if (!regData.email.trim()) {
      newErrors.email = 'Email address is required.'
    } else if (!isValidEmail(regData.email)) {
      newErrors.email = 'Please provide a valid email address.'
    }
    if (!regData.phone.trim()) {
      newErrors.phone = 'Phone number is required.'
    } else if (!isValidPhone(regData.phone)) {
      newErrors.phone = 'Please provide a valid phone number (min 7 digits).'
    }
    setRegErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleRegistrationSubmit = async (e) => {
    e.preventDefault()
    if (!validateRegForm()) return

    setIsSubmitting(true)
    const result = await registerForWorkshop({
      workshopId: workshop.dbId || workshop.id,
      fullName: regData.fullName,
      email: regData.email,
      phone: regData.phone,
      allowStagingPreview: allowStagingTest,
    })

    setIsSubmitting(false)
    setRegResult(result)
  }

  return (
    <div className="section-spacer">
      <Container width="wide">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            to="/workshops"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to All Workshops</span>
          </Link>
        </div>

        {/* Live Data / Development Preview Notice */}
        <div className="mb-8 flex items-center gap-2 text-xs font-medium text-muted border-l-2 border-gold pl-3">
          <Info className="size-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>
            {isRemoteData
              ? 'Live Database: Workshop details served directly from your Supabase cluster.'
              : 'Development Preview: Workshop details below reflect sample scheduling pending final client confirmation.'}
          </span>
        </div>

        {/* Workshop Header */}
        <div className="border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="service-card-tag">{workshop.tag}</span>
            <span className="rounded-sm bg-navy/10 px-2.5 py-0.5 text-xs font-semibold text-navy">
              {workshop.format}
            </span>
            <span className="rounded-sm border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-xs font-semibold text-navy">
              {workshop.capacity}
            </span>
          </div>

          <h1 className="type-display mt-4 font-heading font-bold text-navy">
            {workshop.title}
          </h1>

          <p className="type-body mt-4 text-lg text-charcoal leading-relaxed max-w-3xl">
            {workshop.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-charcoal border-t border-line pt-6">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-gold shrink-0" aria-hidden="true" />
              <span className="font-semibold text-navy">{workshop.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-gold shrink-0" aria-hidden="true" />
              <span>{workshop.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="size-4 text-gold shrink-0" aria-hidden="true" />
              <span className="text-muted">{workshop.location}</span>
            </div>
          </div>
        </div>

        {/* Content & Registration Layout */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Details & Agenda */}
          <div className="space-y-8 lg:col-span-7">
            <div className="surface-card p-6 md:p-8">
              <h2 className="type-title text-navy font-heading font-semibold">
                Workshop Overview & Learning Objectives
              </h2>
              <p className="type-body mt-3 text-charcoal leading-relaxed">
                {workshop.fullDetails}
              </p>

              {workshop.agenda && workshop.agenda.length > 0 && (
                <div className="mt-8 border-t border-line pt-6">
                  <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                    Session Syllabus & Key Topics Covered:
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {workshop.agenda.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-charcoal">
                        <CheckCircle2 className="size-4 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="border border-line bg-white p-6 shadow-rest">
              <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                Who Should Attend
              </h3>
              <p className="mt-2 text-xs text-charcoal leading-relaxed">
                This session is tailored for prospective university candidates, sixth-form students, and independent scholars seeking to structure their academic preparation and enhance application depth.
              </p>
            </div>
          </div>

          {/* Dedicated Registration Form Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="surface-card p-6 md:p-8">
                <div className="border-b border-line pb-4">
                  <div className="flex items-center gap-2">
                    <Users className="size-4 text-gold" aria-hidden="true" />
                    <h2 className="type-title text-navy">Reserve Your Seat</h2>
                  </div>
                  <p className="type-small text-muted mt-1">
                    Free registration for {workshop.title}.
                  </p>
                </div>

                {/* Backend Connectivity Status */}
                {!isSupabaseConfigured && (
                  <div className="mt-4 border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="size-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="font-bold text-amber-900">Database Status: Local Standby</span>
                        <label className="mt-1 flex items-center gap-2 cursor-pointer font-semibold text-navy">
                          <input
                            type="checkbox"
                            checked={allowStagingTest}
                            onChange={(e) => setAllowStagingTest(e.target.checked)}
                            className="check-input size-3.5"
                          />
                          <span>Enable Staging Test Mode</span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {regResult && regResult.success ? (
                  <div className="mt-6 text-center">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                      <CheckCircle2 className="size-6" aria-hidden="true" />
                    </div>

                    <h3 className="type-title mt-3 text-navy">Registration Confirmed</h3>
                    <div className="mt-3 rounded-sm border border-gold bg-gold/10 p-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Reference Number:
                      </span>
                      <p className="font-mono text-lg font-bold text-navy mt-0.5">
                        {regResult.referenceNumber}
                      </p>
                    </div>

                    <p className="type-small mt-3 text-charcoal">
                      Your seat has been reserved. A calendar invitation has been generated for <strong>{regData.email}</strong>.
                    </p>

                    <div className="mt-6">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          setRegResult(null)
                          setRegData({ fullName: '', email: '', phone: '' })
                        }}
                      >
                        Register Another Seat
                      </Button>
                    </div>
                  </div>
                ) : (
                  <FormPanel onSubmit={handleRegistrationSubmit} className="mt-6 !p-0 !border-none !shadow-none">
                    {regResult && !regResult.success && (
                      <div className="border border-red-300 bg-red-50 p-3 text-xs font-semibold text-red-900">
                        {regResult.error}
                      </div>
                    )}

                    <Input
                      label="Full Name"
                      name="fullName"
                      placeholder="e.g. Maya Lin"
                      required
                      value={regData.fullName}
                      onChange={handleInputChange}
                      error={regErrors.fullName}
                      disabled={isSubmitting}
                    />

                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="e.g. maya@example.com"
                      required
                      value={regData.email}
                      onChange={handleInputChange}
                      error={regErrors.email}
                      disabled={isSubmitting}
                      hint="Session link will be sent here."
                    />

                    <Input
                      label="Telephone Number"
                      name="phone"
                      type="tel"
                      placeholder="e.g. +44 20 7946 0991"
                      required
                      value={regData.phone}
                      onChange={handleInputChange}
                      error={regErrors.phone}
                      disabled={isSubmitting}
                    />

                    <div className="mt-2 pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        iconRight={Send}
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        fullWidth
                      >
                        Register for This Workshop
                      </Button>
                    </div>
                  </FormPanel>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
