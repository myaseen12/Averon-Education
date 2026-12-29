import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react'
import {
  Badge,
  Button,
  Container,
  FormPanel,
  Input,
} from '../components/ui'
import PageHero from '../components/ui/PageHero'
import { useSiteConfig } from '../context/useSiteConfig'
import { publishedWorkshops } from '../lib/data'
import {
  isValidEmail,
  isValidPhone,
  registerForWorkshop,
} from '../lib/inquiryService'
import { isSupabaseConfigured } from '../lib/supabase'
import { fetchPublishedWorkshopById } from '../lib/supabaseService'
import { usePageMeta } from '../lib/usePageMeta'

export default function WorkshopDetailPage() {
  const { id } = useParams()
  const { config } = useSiteConfig()

  const initialLocal = publishedWorkshops.find(
    (w) => (w.id === id || w.slug === id) && w.isPublished
  )
  const [workshop, setWorkshop] = useState(initialLocal || null)
  const [isLoading, setIsLoading] = useState(!initialLocal)

  const [regData, setRegData] = useState({
    fullName: '',
    email: '',
    phone: '',
    honeypot: '',
  })
  const [regErrors, setRegErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [regResult, setRegResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  usePageMeta(
    workshop
      ? `${workshop.title} | ${config.name}`
      : isLoading
      ? `Loading Workshop | ${config.name}`
      : `Workshop Not Found | ${config.name}`,
    workshop?.description || 'Academic workshop details and seat registration at BZ Education.'
  )

  useEffect(() => {
    let isMounted = true
    async function loadWorkshop() {
      const res = await fetchPublishedWorkshopById(id)
      if (isMounted) {
        if (res.data && res.data.isPublished) {
          setWorkshop(res.data)
        }
        setIsLoading(false)
      }
    }
    loadWorkshop()
    return () => {
      isMounted = false
    }
  }, [id])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setRegData((prev) => ({ ...prev, [name]: value }))
    if (regErrors[name]) {
      setRegErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const validateRegForm = () => {
    const newErrors = {}
    if (regData.honeypot) return false
    if (!regData.fullName.trim()) newErrors.fullName = 'Full name is required.'
    if (!regData.email.trim()) {
      newErrors.email = 'Email address is required.'
    } else if (!isValidEmail(regData.email)) {
      newErrors.email = 'Please provide a valid email format.'
    }
    if (!regData.phone.trim()) {
      newErrors.phone = 'Phone number is required.'
    } else if (!isValidPhone(regData.phone)) {
      newErrors.phone = 'Please provide a valid phone number (minimum 7 digits).'
    }
    setRegErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleRegistrationSubmit = async (e) => {
    e.preventDefault()
    if (!validateRegForm()) return

    setIsSubmitting(true)
    setRegResult(null)

    const result = await registerForWorkshop({
      workshopId: workshop?.dbId || workshop?.id || id,
      fullName: regData.fullName,
      email: regData.email,
      phone: regData.phone,
      allowStagingPreview: allowStagingTest,
    })

    setIsSubmitting(false)
    setRegResult(result)
  }

  if (isLoading) {
    return (
      <div className="section-spacer py-24 text-center">
        <Container width="narrow">
          <div className="flex flex-col items-center gap-3">
            <div className="size-9 animate-spin rounded-full border-2 border-[var(--color-blue)] border-t-transparent" />
            <p className="text-sm font-semibold text-[var(--text-heading)]">
              Loading workshop details...
            </p>
          </div>
        </Container>
      </div>
    )
  }

  if (!workshop || !workshop.isPublished) {
    return (
      <div className="section-spacer">
        <Container width="narrow">
          <div className="ui-panel p-12 text-center space-y-5">
            <BookOpen className="mx-auto size-12 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
            <h1 className="type-headline">Workshop Not Found or Unpublished</h1>
            <p className="type-body mx-auto max-w-md text-sm">
              The requested academic workshop session could not be located or is no longer active.
            </p>
            <div>
              <Button to="/workshops" variant="primary" icon={ArrowLeft}>
                Return to All Workshops
              </Button>
            </div>
          </div>
        </Container>
      </div>
    )
  }

  return (
    <div>
      <PageHero
        eyebrow={`${workshop.tag || workshop.format || 'Workshop'}${workshop.status ? ` · ${workshop.status}` : ''}`}
        title={workshop.title}
        description={workshop.description}
      >
        <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-[#F3F5F4]">
          {workshop.date && (
            <span className="inline-flex items-center gap-2">
              <Calendar className="size-4 text-[#FFC83D]" aria-hidden="true" />
              <span>{workshop.date}</span>
            </span>
          )}
          {workshop.time && (
            <span className="inline-flex items-center gap-2">
              <Clock className="size-4 text-[#FFC83D]" aria-hidden="true" />
              <span>{workshop.time}</span>
            </span>
          )}
          {workshop.location && (
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-[#FFC83D]" aria-hidden="true" />
              <span>{workshop.location}</span>
            </span>
          )}
          {workshop.capacity && (
            <span className="inline-flex items-center gap-2">
              <Users className="size-4 text-[#FFC83D]" aria-hidden="true" />
              <span>{workshop.capacity}</span>
            </span>
          )}
        </div>
      </PageHero>

      <section className="section-spacer">
        <Container width="wide">
          <div className="mb-8">
            <Link
              to="/workshops"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Back to All Workshops</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Overview & Syllabus */}
            <div className="lg:col-span-7 space-y-8">
              <div className="ui-panel p-7 sm:p-9 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="yellow">{workshop.category}</Badge>
                  {workshop.status && (
                    <Badge variant="success" dot>
                      {workshop.status}
                    </Badge>
                  )}
                </div>
                <h2 className="type-title">Session Overview</h2>
                <p className="type-body text-[var(--text-body)]">
                  {workshop.fullDetails || workshop.description}
                </p>
              </div>

              {workshop.agenda && workshop.agenda.length > 0 && (
                <div className="ui-panel p-7 sm:p-9 space-y-5">
                  <h3 className="type-title flex items-center gap-2.5">
                    <ShieldCheck className="size-5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                    <span>Syllabus &amp; Session Agenda</span>
                  </h3>
                  <ul className="space-y-3.5">
                    {workshop.agenda.map((item, index) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[var(--text-body)]">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white dark:bg-[#5FD0C0] dark:text-[#1F2933] text-xs font-bold">
                          {index + 1}
                        </span>
                        <span className="leading-relaxed pt-0.5">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="ui-card-soft p-6 text-xs text-[var(--text-muted-ui)] space-y-2">
                <p>
                  • <strong className="text-[var(--text-heading)]">Attendance Guidance:</strong> Participants are encouraged to bring current academic drafts or syllabus prompts relevant to the session.
                </p>
                <p>
                  • <strong className="text-[var(--text-heading)]">Digital Resources:</strong> Session notes and access links are shared directly with registered attendees.
                </p>
              </div>
            </div>

            {/* Registration Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 space-y-5">
                {!isSupabaseConfigured && (
                  <div className="rounded-[24px] border border-amber-400/40 bg-amber-500/10 p-4 text-xs">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="size-4 shrink-0 text-amber-500 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-bold text-[var(--text-heading)]">
                          Backend Database Status: Local Standby
                        </p>
                        <p className="mt-1 leading-relaxed text-[var(--text-muted-ui)]">
                          Live credentials are not configured in <code>.env</code>. Enable Local Staging Test Mode to preview ticket confirmation.
                        </p>
                        <label className="mt-2 inline-flex min-h-[40px] items-center gap-2 cursor-pointer font-semibold text-[var(--text-heading)]">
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

                {regResult && regResult.success ? (
                  <div className="ui-panel p-8 space-y-5">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                      <CheckCircle2 className="size-7" aria-hidden="true" />
                    </div>
                    <h3 className="type-title">Registration Confirmed</h3>
                    <div className="rounded-2xl border border-[var(--color-yellow)]/45 bg-[var(--color-yellow-soft)] p-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                        Participant Ticket Code
                      </span>
                      <p className="font-mono text-xl font-bold text-[var(--text-heading)] mt-1">
                        {regResult.referenceNumber}
                      </p>
                    </div>
                    {regResult.isStagingPreview && (
                      <p className="text-xs font-medium rounded-2xl border border-amber-400/40 bg-amber-500/10 p-3">
                        {regResult.message}
                      </p>
                    )}
                    <p className="text-xs text-[var(--text-body)] leading-relaxed">
                      Confirmation recorded for <strong>{regData.email}</strong>. Access details will follow prior to commencement.
                    </p>
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setRegResult(null)
                        setRegData({ fullName: '', email: '', phone: '', honeypot: '' })
                      }}
                    >
                      Register Another Participant
                    </Button>
                  </div>
                ) : (
                  <FormPanel onSubmit={handleRegistrationSubmit} noValidate>
                    <div className="border-b border-[var(--border-subtle)] pb-3">
                      <h3 className="type-title">Register for This Workshop</h3>
                      <p className="type-small mt-1">Reserve your seat in this session.</p>
                    </div>

                    {regResult && !regResult.success && (
                      <div
                        role="alert"
                        className="rounded-2xl border border-red-500/35 bg-red-500/10 p-3 text-xs font-semibold text-red-700 dark:text-red-300 flex items-start gap-2"
                      >
                        <AlertCircle className="size-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{regResult.error}</span>
                      </div>
                    )}

                    <input
                      type="text"
                      name="honeypot"
                      value={regData.honeypot}
                      onChange={handleInputChange}
                      className="sr-only"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />

                    <Input
                      label="Full Name"
                      name="fullName"
                      placeholder="e.g. Eleanor Vance"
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
                      placeholder="e.g. eleanor@example.com"
                      required
                      value={regData.email}
                      onChange={handleInputChange}
                      error={regErrors.email}
                      disabled={isSubmitting}
                      hint="Session link will be sent here."
                    />

                    <Input
                      label="Contact Telephone"
                      name="phone"
                      type="tel"
                      placeholder="e.g. 03459364951 / +92 345 9364951"
                      required
                      value={regData.phone}
                      onChange={handleInputChange}
                      error={regErrors.phone}
                      disabled={isSubmitting}
                    />

                    <div className="pt-2 space-y-2.5">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        loading={isSubmitting}
                        iconRight={Send}
                      >
                        Confirm Registration
                      </Button>
                      <p className="text-center text-xs text-[var(--text-muted-ui)] flex items-center justify-center gap-1.5">
                        <Lock className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                        <span>Confidential participant registration</span>
                      </p>
                    </div>
                  </FormPanel>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
