import { useEffect, useState } from 'react'
import {
  AlertCircle,
  Archive,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  Send,
  Users,
} from 'lucide-react'
import { useLocation } from 'react-router-dom'
import {
  Badge,
  Button,
  Container,
  FormPanel,
  Input,
  SectionHeading,
  Select,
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
import { fetchPublishedWorkshops } from '../lib/supabaseService'
import { usePageMeta } from '../lib/usePageMeta'

export default function WorkshopsPage() {
  const location = useLocation()
  const { config } = useSiteConfig()

  usePageMeta(
    `Workshops & Events | ${config.name}`,
    'Browse upcoming academic workshops, study skills seminars, and admissions briefing sessions at BZ Education and register online.'
  )

  const [activeTab, setActiveTab] = useState('upcoming')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [workshops, setWorkshops] = useState(
    publishedWorkshops.filter((w) => w.isPublished)
  )
  const [isLoadingWorkshops, setIsLoadingWorkshops] = useState(false)

  const [regData, setRegData] = useState({
    fullName: '',
    email: '',
    phone: '',
    workshopId: publishedWorkshops[0]?.id || '',
    honeypot: '',
  })
  const [regErrors, setRegErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [regResult, setRegResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  useEffect(() => {
    let isMounted = true
    async function loadWorkshops() {
      setIsLoadingWorkshops(true)
      const res = await fetchPublishedWorkshops()
      if (isMounted && res.data) {
        setWorkshops(res.data)
        if (res.data.length > 0) {
          setRegData((prev) =>
            prev.workshopId ? prev : { ...prev, workshopId: res.data[0].id }
          )
        }
      }
      if (isMounted) setIsLoadingWorkshops(false)
    }
    loadWorkshops()
    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (location.hash === '#register') {
      const el = document.getElementById('register')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [location.hash])

  const categories = ['All', 'Admissions', 'Academic Skills']
  const publishedOnly = workshops.filter((w) => w.isPublished === true)

  const visibleWorkshops = publishedOnly.filter((w) => {
    const isArchived =
      w.status === 'Archived' || w.status === 'Completed' || w.isArchived === true
    if (activeTab === 'upcoming' && isArchived) return false
    if (activeTab === 'archived' && !isArchived) return false
    if (selectedCategory !== 'All' && w.category !== selectedCategory) return false
    return true
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setRegData((prev) => ({ ...prev, [name]: value }))
    if (regErrors[name]) {
      setRegErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const handleSelectWorkshopToRegister = (workshopId) => {
    setRegData((prev) => ({ ...prev, workshopId }))
    const el = document.getElementById('register')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const validateRegForm = () => {
    const newErrors = {}
    if (regData.honeypot) return false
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
    if (!regData.workshopId) {
      newErrors.workshopId = 'Please select a workshop session.'
    }
    setRegErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleRegistrationSubmit = async (e) => {
    e.preventDefault()
    if (!validateRegForm()) return

    setIsSubmitting(true)
    setRegResult(null)

    const selectedWorkshop = workshops.find((w) => w.id === regData.workshopId)
    const result = await registerForWorkshop({
      workshopId: selectedWorkshop?.dbId || regData.workshopId,
      fullName: regData.fullName,
      email: regData.email,
      phone: regData.phone,
      allowStagingPreview: allowStagingTest,
    })

    setIsSubmitting(false)
    setRegResult(result)
  }

  return (
    <div>
      {/* 1. NAVY HERO */}
      <PageHero
        eyebrow="Interactive Academic Sessions"
        title="Workshops, seminars &amp;"
        highlight="briefing forums."
        description="Explore scheduled educational sessions, study skills seminars, and admissions clinics designed to deliver practical academic clarity."
        actions={
          <>
            <a href="#workshops-list" className="btn btn-lg btn-accent">
              Browse Workshops
            </a>
            <a href="#register" className="btn btn-lg btn-outline-white">
              Fast Registration
            </a>
          </>
        }
      />

      {/* 2. WORKSHOPS LISTING */}
      <section
        id="workshops-list"
        className="section-spacer scroll-mt-20"
        aria-labelledby="upcoming-heading"
      >
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[var(--border-subtle)] pb-8">
            <SectionHeading
              eyebrow="Published Schedule"
              title="Workshops & academic forums"
              description="Review confirmed workshop dates, modes, venues, and cohort capacities."
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('upcoming')}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'upcoming'
                      ? 'bg-[#0F766E] text-white dark:bg-[#5FD0C0] dark:text-[#1F2933]'
                      : 'text-[var(--text-heading)] hover:text-[var(--color-blue)]'
                  }`}
                >
                  Scheduled (
                  {
                    publishedOnly.filter(
                      (w) => w.status !== 'Archived' && w.status !== 'Completed'
                    ).length
                  }
                  )
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('archived')}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'archived'
                      ? 'bg-[#0F766E] text-white dark:bg-[#5FD0C0] dark:text-[#1F2933]'
                      : 'text-[var(--text-heading)] hover:text-[var(--color-blue)]'
                  }`}
                >
                  <Archive className="size-3.5" aria-hidden="true" />
                  <span>Archived</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#0F766E] text-white font-bold'
                        : 'border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-heading)] hover:border-[var(--color-blue)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isLoadingWorkshops && (
            <div className="py-16 text-center">
              <div className="mx-auto size-9 animate-spin rounded-full border-2 border-[var(--color-blue)] border-t-transparent" />
              <p className="mt-3 text-sm font-semibold text-[var(--text-heading)]">
                Loading published workshops...
              </p>
            </div>
          )}

          {!isLoadingWorkshops && visibleWorkshops.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
              {visibleWorkshops.map((ws) => (
                <article
                  key={ws.id}
                  className="surface-card flex flex-col justify-between p-7 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="yellow" size="sm">
                          {ws.tag || ws.format}
                        </Badge>
                        <Badge variant="soft" size="sm">
                          {ws.category}
                        </Badge>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted-ui)]">
                        <Calendar className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                        <span>{ws.date}</span>
                      </span>
                    </div>

                    <h3 className="type-title mt-5">{ws.title}</h3>
                    <p className="type-body mt-3 text-sm">{ws.description}</p>

                    <div className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted-ui)]">
                      {ws.time && (
                        <div className="flex items-center gap-2">
                          <Clock className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)] shrink-0" aria-hidden="true" />
                          <span>Time: {ws.time}</span>
                        </div>
                      )}
                      {ws.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)] shrink-0" aria-hidden="true" />
                          <span>Venue: {ws.location}</span>
                        </div>
                      )}
                      {ws.capacity && (
                        <div className="flex items-center gap-2">
                          <Users className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)] shrink-0" aria-hidden="true" />
                          <span>Cohort Size: {ws.capacity}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[var(--border-subtle)] pt-5 flex flex-wrap items-center justify-between gap-3">
                    <Button
                      to={`/workshops/${ws.id}`}
                      variant="primary"
                      size="sm"
                      iconRight={ArrowRight}
                    >
                      View Workshop Details
                    </Button>
                    <button
                      type="button"
                      onClick={() => handleSelectWorkshopToRegister(ws.id)}
                      className="min-h-[44px] px-3 text-xs font-bold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline cursor-pointer"
                    >
                      Quick Register ↓
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            !isLoadingWorkshops && (
              <div className="mt-10 ui-panel p-12 text-center">
                <BookOpen className="mx-auto size-12 text-[var(--color-blue)] dark:text-[var(--color-yellow)] opacity-85" aria-hidden="true" />
                <h3 className="type-title mt-4">
                  {activeTab === 'upcoming'
                    ? 'No Scheduled Workshops Currently Available'
                    : 'No Archived Workshops on Record'}
                </h3>
                <p className="type-body mx-auto mt-2 max-w-md text-sm">
                  {activeTab === 'upcoming'
                    ? 'Public educational sessions are published periodically according to academic terms.'
                    : 'Historical workshop archives appear here once past sessions conclude.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Button to="/contact" variant="primary" size="sm">
                    Inquire for Custom Sessions
                  </Button>
                  {activeTab === 'archived' && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setActiveTab('upcoming')}
                    >
                      View Scheduled Workshops
                    </Button>
                  )}
                </div>
              </div>
            )
          )}
        </Container>
      </section>

      {/* 3. REGISTRATION FORM SECTION */}
      <section
        id="register"
        className="section-spacer section-soft scroll-mt-20"
        aria-labelledby="register-heading"
      >
        <Container width="narrow">
          <SectionHeading
            eyebrow="Participant Registration"
            title="Register for a scheduled workshop"
            description="Complete the form below to reserve your seat. Session details are sent to your email."
            align="center"
          />

          {!isSupabaseConfigured && (
            <div className="mt-8 rounded-[24px] border border-amber-400/40 bg-amber-500/10 p-5 text-sm">
              <div className="flex items-start gap-3">
                <AlertCircle className="size-5 shrink-0 text-amber-500 mt-0.5" aria-hidden="true" />
                <div>
                  <h4 className="font-heading text-sm font-bold text-[var(--text-heading)]">
                    Backend Database Status: Local Standby
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted-ui)]">
                    Live Supabase credentials are not detected locally. Enable Local Staging Test Mode to preview validation and ticket code output.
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

          {regResult && regResult.success ? (
            <div className="mt-8 ui-panel p-8 sm:p-10 space-y-6">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                <CheckCircle2 className="size-8" aria-hidden="true" />
              </div>

              <h3 className="type-headline">Workshop Registration Confirmed</h3>

              <div className="rounded-[20px] border border-[var(--color-yellow)]/45 bg-[var(--color-yellow-soft)] p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                  Official Registration Ticket Code
                </span>
                <p className="font-mono text-2xl font-bold tracking-wider text-[var(--text-heading)] mt-1">
                  {regResult.referenceNumber}
                </p>
              </div>

              {regResult.isStagingPreview && (
                <p className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-3.5 text-xs font-medium text-[var(--text-heading)]">
                  {regResult.message}
                </p>
              )}

              <div className="space-y-2 text-sm text-[var(--text-body)] border-t border-[var(--border-subtle)] pt-4">
                <p>• Confirmation email recorded for <strong>{regData.email}</strong>.</p>
                <p>• Session joining link and syllabus arrive prior to commencement.</p>
              </div>

              <Button
                type="button"
                variant="primary"
                onClick={() => {
                  setRegResult(null)
                  setRegData({
                    fullName: '',
                    email: '',
                    phone: '',
                    workshopId: publishedWorkshops[0]?.id || '',
                    honeypot: '',
                  })
                }}
              >
                Register Another Participant
              </Button>
            </div>
          ) : (
            <div className="mt-8">
              <FormPanel onSubmit={handleRegistrationSubmit} noValidate>
                {regResult && !regResult.success && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-xs font-semibold text-red-700 dark:text-red-300"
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

                <Select
                  label="Select Workshop Session"
                  name="workshopId"
                  value={regData.workshopId}
                  onChange={handleInputChange}
                  options={workshops.map((w) => ({
                    value: w.id,
                    label: `${w.title} (${w.date || 'Scheduled Date'})`,
                  }))}
                  required
                  error={regErrors.workshopId}
                  disabled={isSubmitting}
                />

                <div className="form-grid">
                  <Input
                    label="Full Name"
                    name="fullName"
                    placeholder="e.g. Zara Vance"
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
                    placeholder="e.g. zara@example.com"
                    required
                    value={regData.email}
                    onChange={handleInputChange}
                    error={regErrors.email}
                    disabled={isSubmitting}
                    hint="Session link will be sent here."
                  />
                </div>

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

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={isSubmitting}
                    iconRight={Send}
                  >
                    Confirm Registration
                  </Button>
                  <span className="text-xs text-[var(--text-muted-ui)] flex items-center gap-1.5">
                    <Lock className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                    <span>Secure participant enrollment</span>
                  </span>
                </div>
              </FormPanel>
            </div>
          )}
        </Container>
      </section>
    </div>
  )
}
