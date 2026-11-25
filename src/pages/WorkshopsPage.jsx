import { useEffect, useState } from 'react'
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Send,
  Users,
  Info,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import {
  Container,
  Button,
  SectionHeading,
  FormPanel,
  Input,
  Select,
} from '../components/ui'
import { site } from '../lib/site'
import { publishedWorkshops, verifiedPastWorkshops } from '../lib/data'
import { isSupabaseConfigured } from '../lib/supabase'
import { fetchPublishedWorkshops } from '../lib/supabaseService'
import {
  isValidEmail,
  isValidPhone,
  registerForWorkshop,
} from '../lib/inquiryService'

export default function WorkshopsPage() {
  const location = useLocation()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [workshops, setWorkshops] = useState(publishedWorkshops.filter((w) => w.isPublished))
  const [, setIsLoadingWorkshops] = useState(false)
  const [isRemoteData, setIsRemoteData] = useState(false)

  // Registration Form State
  const [regData, setRegData] = useState({
    fullName: '',
    email: '',
    phone: '',
    workshopId: publishedWorkshops[0]?.id || '',
  })
  const [regErrors, setRegErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [regResult, setRegResult] = useState(null)
  const [allowStagingTest, setAllowStagingTest] = useState(false)

  useEffect(() => {
    document.title = `Workshops & Events | ${site.name}`
  }, [])

  // Fetch published workshops from Supabase or fallback
  useEffect(() => {
    let isMounted = true
    async function loadWorkshops() {
      setIsLoadingWorkshops(true)
      const res = await fetchPublishedWorkshops()
      if (isMounted && res.data) {
        setWorkshops(res.data)
        setIsRemoteData(res.isRemote)
        if (res.data.length > 0) {
          setRegData((prev) => (prev.workshopId ? prev : { ...prev, workshopId: res.data[0].id }))
        }
      }
      if (isMounted) setIsLoadingWorkshops(false)
    }
    loadWorkshops()
    return () => {
      isMounted = false
    }
  }, [])

  // Auto-scroll to register if navigated with #register
  useEffect(() => {
    if (location.hash === '#register') {
      const el = document.getElementById('register')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [location.hash])

  // Filter published upcoming workshops
  const categories = ['All', 'Admissions', 'Academic Skills']
  const upcomingWorkshops = workshops.filter((w) => {
    if (!w.isPublished) return false
    if (selectedCategory === 'All') return true
    return w.category === selectedCategory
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
      {/* 1. HERO SECTION */}
      <section className="section-spacer pt-12 md:pt-20 border-b border-line bg-white" aria-labelledby="workshops-hero">
        <Container width="wide">
          <div className="max-w-3xl">
            <div className="rise-in">
              <span className="type-eyebrow">Interactive Academic Sessions</span>
            </div>

            <h1
              id="workshops-hero"
              className="rise-in type-display mt-6 font-heading font-bold text-navy"
            >
              Workshops, Events and Academic Seminars.
            </h1>

            <div className="rise-in mt-6 h-0.5 w-24 bg-gold" />

            <p className="rise-in type-body mt-6 text-lg leading-relaxed text-charcoal">
              Explore scheduled educational briefings, study skills seminars, and admissions preparation workshops. Every session is designed to deliver practical, actionable scholarly guidance.
            </p>

            <div className="rise-in mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#upcoming"
                className="btn btn-primary"
              >
                Browse Upcoming Workshops
              </a>
              <a
                href="#register"
                className="btn btn-secondary"
              >
                Registration Form
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. UPCOMING WORKSHOPS SECTION */}
      <section id="upcoming" className="section-spacer scroll-mt-20" aria-labelledby="upcoming-heading">
        <Container width="wide">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-line pb-8">
            <SectionHeading
              eyebrow="Published Schedule"
              title="Upcoming Workshops"
              description="Review published workshop dates, syllabi, format modes, and available cohort capacities."
            />

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-muted mr-1">Filter:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-navy text-ivory'
                      : 'border border-line bg-white text-navy hover:border-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Live Data / Development Preview Notice */}
          <div className="mt-6 flex items-center gap-2 text-xs font-medium text-muted border-l-2 border-gold pl-3">
            <Info className="size-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>
              {isRemoteData
                ? 'Live Database: Published workshops are served directly from your Supabase cluster.'
                : 'Development Preview: Workshop dates and syllabi below reflect sample scheduling pending final client calendar confirmation.'}
            </span>
          </div>

          {/* Workshops Cards Grid */}
          {upcomingWorkshops.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {upcomingWorkshops.map((ws) => (
                <article key={ws.id} className="surface-card p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    {/* Header Badges */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                      <div className="flex items-center gap-2">
                        <span className="service-card-tag">{ws.tag}</span>
                        <span className="rounded-sm bg-navy/10 px-2.5 py-0.5 text-xs font-semibold text-navy">
                          {ws.format}
                        </span>
                      </div>
                      <span className="rounded-sm border border-gold/40 bg-gold/10 px-2 py-0.5 text-xs font-semibold text-navy">
                        {ws.capacity}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h2 className="type-title mt-4 text-navy font-heading font-semibold">
                      {ws.title}
                    </h2>
                    <p className="type-body mt-3 text-sm text-charcoal leading-relaxed">
                      {ws.description}
                    </p>

                    {/* Schedule Metadata */}
                    <div className="mt-6 space-y-2 border-t border-line pt-4 text-xs text-charcoal">
                      <div className="flex items-center gap-2.5">
                        <Calendar className="size-4 text-gold shrink-0" aria-hidden="true" />
                        <span className="font-medium text-navy">{ws.date}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock className="size-4 text-gold shrink-0" aria-hidden="true" />
                        <span>{ws.time}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MapPin className="size-4 text-gold shrink-0" aria-hidden="true" />
                        <span className="text-muted">{ws.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 pt-4 border-t border-line flex flex-wrap items-center gap-3">
                    <Link
                      to={`/workshops/${ws.id}`}
                      className="btn btn-secondary btn-sm"
                    >
                      View Details & Syllabus
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleSelectWorkshopToRegister(ws.id)}
                      className="btn btn-primary btn-sm inline-flex items-center gap-1.5"
                    >
                      <span>Register for Session</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-line bg-white p-12 text-center shadow-rest">
              <BookOpen className="mx-auto size-10 text-gold opacity-80" aria-hidden="true" />
              <h3 className="type-title mt-3 text-navy">No Workshops in Selected Category</h3>
              <p className="type-body mx-auto mt-2 max-w-md text-sm text-charcoal">
                There are currently no sessions scheduled under this category. Please check back shortly or reset your filter.
              </p>
              <div className="mt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedCategory('All')}
                >
                  View All Workshops
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 3. WORKSHOP REGISTRATION FORM SECTION */}
      <section id="register" className="section-spacer border-t border-line bg-white scroll-mt-20" aria-labelledby="register-heading">
        <Container width="narrow">
          <SectionHeading
            eyebrow="Participant Registration"
            title="Reserve Your Workshop Seat"
            description="Complete the registration form to sign up for an upcoming BZ Education workshop. Confirmation and session access links will be sent to your email."
            align="center"
          />

          <div className="mt-10">
            {/* Backend Connectivity Status */}
            {!isSupabaseConfigured && (
              <div className="mb-6 border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 shadow-rest">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="size-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-bold text-amber-900">Database Status: Local Standby</span>
                    <p className="mt-0.5 text-amber-900/90 leading-relaxed">
                      Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in <code>.env</code> to store registrations in production.
                    </p>
                    <label className="mt-2 flex items-center gap-2 cursor-pointer font-semibold text-navy">
                      <input
                        type="checkbox"
                        checked={allowStagingTest}
                        onChange={(e) => setAllowStagingTest(e.target.checked)}
                        className="check-input size-3.5"
                      />
                      <span>Enable Local Staging Test Mode (allows test submission & reference code preview)</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {regResult && regResult.success ? (
              <div className="surface-card p-8 text-center border-t-4 border-t-gold">
                <div className="mx-auto flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                  <CheckCircle2 className="size-7" aria-hidden="true" />
                </div>

                <h3 className="type-headline mt-4 text-navy">
                  Registration Confirmed
                </h3>

                <div className="mx-auto mt-4 max-w-sm rounded-sm border border-gold bg-gold/10 p-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Registration Reference:
                  </span>
                  <p className="font-mono text-xl font-bold tracking-wider text-navy mt-0.5">
                    {regResult.referenceNumber}
                  </p>
                </div>

                {regResult.isStagingPreview && (
                  <p className="mt-3 text-xs text-amber-900 bg-amber-50 border border-amber-200 p-2.5 rounded-sm">
                    {regResult.message}
                  </p>
                )}

                <p className="type-body mx-auto mt-4 max-w-md text-sm text-charcoal">
                  Thank you, <strong>{regData.fullName}</strong>. A session calendar invitation and access instructions will be delivered to <strong>{regData.email}</strong>.
                </p>

                <div className="mt-6 pt-4 border-t border-line">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setRegResult(null)
                      setRegData({
                        fullName: '',
                        email: '',
                        phone: '',
                        workshopId: workshops[0]?.id || '',
                      })
                    }}
                  >
                    Register Another Participant
                  </Button>
                </div>
              </div>
            ) : (
              <FormPanel onSubmit={handleRegistrationSubmit}>
                {regResult && !regResult.success && (
                  <div className="border border-red-300 bg-red-50 p-3.5 text-xs font-semibold text-red-900 flex items-start gap-2">
                    <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                    <span>{regResult.error}</span>
                  </div>
                )}

                {/* Workshop Selection */}
                <Select
                  label="Select Workshop Session"
                  name="workshopId"
                  value={regData.workshopId}
                  onChange={handleInputChange}
                  required
                  error={regErrors.workshopId}
                  disabled={isSubmitting}
                  options={workshops
                    .filter((w) => w.isPublished)
                    .map((w) => ({
                      value: w.id,
                      label: `${w.title} (${w.date || 'Scheduled'})`,
                    }))}
                  placeholder=""
                />

                <div className="form-grid">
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
                    hint="Virtual room link will be sent here."
                  />
                </div>

                <Input
                  label="Contact Telephone"
                  name="phone"
                  type="tel"
                  placeholder="e.g. +44 20 7946 0991"
                  required
                  value={regData.phone}
                  onChange={handleInputChange}
                  error={regErrors.phone}
                  disabled={isSubmitting}
                  hint="For SMS reminder and registration confirmation."
                />

                <div className="mt-2 pt-3 border-t border-line">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    iconRight={Send}
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    fullWidth
                  >
                    Complete Workshop Registration
                  </Button>
                </div>
              </FormPanel>
            )}
          </div>
        </Container>
      </section>

      {/* 4. PAST WORKSHOPS (VERIFIED RECORDS ONLY) */}
      <section className="section-spacer border-t border-line" aria-labelledby="past-workshops-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Archive & Records"
            title="Past Workshops"
            description="Verified historical records and archives of previously conducted BZ Education workshops."
          />

          {verifiedPastWorkshops.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {verifiedPastWorkshops.map((ws) => (
                <div key={ws.id} className="surface-card p-6 opacity-75">
                  <span className="text-xs font-semibold text-muted">{ws.date}</span>
                  <h3 className="type-title mt-2 text-navy">{ws.title}</h3>
                  <p className="type-body mt-2 text-xs text-charcoal">{ws.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-line bg-white p-8 shadow-rest">
              <div className="flex items-start gap-3">
                <Users className="size-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h4 className="font-heading text-sm font-semibold text-navy">
                    No Historical Archives Cataloged Yet
                  </h4>
                  <p className="mt-1 text-xs text-charcoal leading-relaxed">
                    In adherence to verified data standards, past workshops are only listed when confirmed historical records exist. Records of completed cohorts, workshop syllabi, and attendee resources will be archived here following the conclusion of current sessions.
                  </p>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  )
}
