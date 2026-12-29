import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  BookOpenCheck,
  Calendar,
  CalendarCheck2,
  ChevronDown,
  Clock,
  Compass,
  FileText,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Presentation,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, Container, SectionHeading } from '../components/ui'
import ContactInquiryForm from '../components/ui/ContactInquiryForm'
import {
  FacebookIcon,
  WhatsAppCommunityIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import {
  publishedAnnouncements,
  publishedWorkshops,
  verifiedServices,
} from '../lib/data'
import { buildWhatsAppChatUrl } from '../lib/site'
import {
  fetchPublishedAnnouncements,
  fetchPublishedWorkshops,
} from '../lib/supabaseService'
import { usePageMeta } from '../lib/usePageMeta'

const HELP_OPTIONS = [
  {
    id: 'admission',
    label: 'Admission',
    title: 'Admission Guidance & Registration Support',
    description:
      'Get clarity on entry criteria, document checklists, deadlines, and structured application guidance.',
    whatsappMessage:
      'Assalam-o-Alaikum BZ Education, I need help with Admission guidance and registration requirements.',
    route: '/services/admission-assistance',
  },
  {
    id: 'studies',
    label: 'Studies',
    title: 'Personalized Study Planning & Mentorship',
    description:
      'Build a structured study roadmap, clarify foundational concepts, and stay consistent with exam readiness.',
    whatsappMessage:
      'Assalam-o-Alaikum BZ Education, I would like guidance on study planning and academic mentorship.',
    route: '/services#student-support',
  },
  {
    id: 'assignment',
    label: 'Assignment',
    title: 'Assignment Structure, Feedback & Proofreading',
    description:
      'Receive tutoring, concept explanation, citation checks, and structural feedback that preserves academic integrity.',
    whatsappMessage:
      'Assalam-o-Alaikum BZ Education, I need Assignment support (tutoring, proofreading, or concept guidance).',
    route: '/services/assignment-support',
  },
  {
    id: 'workshop',
    label: 'Workshop',
    title: 'Interactive Academic Workshops & Seminars',
    description:
      'Explore scheduled academic workshops on application essays, research methodology, and study readiness.',
    whatsappMessage:
      'Assalam-o-Alaikum BZ Education, I would like information about upcoming Workshops and seat registration.',
    route: '/workshops',
  },
]

const JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Message us',
    description:
      'Reach out on WhatsApp or via our consultation form with your current study stage and questions.',
    icon: MessageCircle,
  },
  {
    number: '02',
    title: 'Get a plan',
    description:
      'Review prerequisites, timelines, and support options together to map an organized path forward.',
    icon: Compass,
  },
  {
    number: '03',
    title: 'Learn',
    description:
      'Build confidence through structured tutoring, document reviews, workshops, and clear academic guidance.',
    icon: BookOpenCheck,
  },
  {
    number: '04',
    title: 'Achieve',
    description:
      'Submit complete applications, present stronger coursework, and approach assessments with clarity.',
    icon: Target,
  },
]

const SERVICE_ICONS = {
  'admission-assistance': GraduationCap,
  'assignment-support': BookOpenCheck,
  'examination-arrangements': CalendarCheck2,
  'workshops-events': Presentation,
  'student-support': HeartHandshake,
}

const SERVICE_ROUTES = {
  'admission-assistance': '/services/admission-assistance',
  'assignment-support': '/services/assignment-support',
  'examination-arrangements': '/services/examination-arrangements',
  'workshops-events': '/workshops',
  'student-support': '/services#student-support',
}

const FALLBACK_FAQS = [
  {
    id: 'faq-1',
    question: 'What types of academic guidance does BZ Education provide?',
    answer:
      'BZ Education provides structured educational support across admissions assistance, assignment tutoring and proofreading, examination coordination, interactive academic workshops, and ongoing student guidance.',
  },
  {
    id: 'faq-2',
    question: 'How do I schedule an initial consultation or submit an inquiry?',
    answer:
      'You can message us directly on WhatsApp, email bakhtzada.6451@gmail.com, or complete the contact form directly below. Our advisory team reviews your goals and responds with practical next steps.',
  },
  {
    id: 'faq-3',
    question: 'Are workshops conducted online or in person?',
    answer:
      'We organize online virtual workshops as well as scheduled in-person sessions when announced. Each workshop listing displays the format, date, time, and registration details.',
  },
  {
    id: 'faq-4',
    question: 'What should I prepare when requesting admission or study support?',
    answer:
      'Sharing your current qualification level, intended field or course, and target deadlines helps our advisers provide relevant guidance right away.',
  },
]

export default function HomePage() {
  const {
    config,
    whatsappChatUrl,
    whatsappDisplayNumber,
    whatsappCommunityUrl,
    facebookUrl,
    youtubeUrl,
    email,
    mailtoUrl,
    isWhatsAppContactEnabled,
    isWhatsAppCommunityEnabled,
    isFacebookEnabled,
    isYouTubeEnabled,
    isEmailEnabled,
  } = useSiteConfig()

  usePageMeta(
    `${config.name} | ${config.tagline || 'Your Pathway to Achievement.'}`,
    config.heroSubheading ||
      'Structured educational guidance, admission assistance, assignment tutoring, examination coordination, and academic workshops at BZ Education.'
  )

  const [selectedHelpId, setSelectedHelpId] = useState('admission')
  const selectedHelp =
    HELP_OPTIONS.find((opt) => opt.id === selectedHelpId) || HELP_OPTIONS[0]

  const topicWhatsAppHref = isWhatsAppContactEnabled
    ? buildWhatsAppChatUrl(
        config.whatsappNumber,
        selectedHelp.whatsappMessage,
        config.whatsappCountryCode
      )
    : ''

  const [activeWorkshops, setActiveWorkshops] = useState(
    publishedWorkshops.filter((w) => w.isPublished)
  )
  const [activeAnnouncements, setActiveAnnouncements] = useState(
    publishedAnnouncements.filter((a) => a.isPublished)
  )

  const activeFaqs = config.faqs && config.faqs.length > 0 ? config.faqs : FALLBACK_FAQS
  const [expandedFaq, setExpandedFaq] = useState(() => activeFaqs[0]?.id || 'faq-1')

  useEffect(() => {
    let isMounted = true
    async function loadData() {
      const [wsRes, annRes] = await Promise.all([
        fetchPublishedWorkshops(),
        fetchPublishedAnnouncements(),
      ])
      if (isMounted) {
        if (wsRes.data && wsRes.data.length > 0) setActiveWorkshops(wsRes.data)
        if (annRes.data && annRes.data.length > 0) setActiveAnnouncements(annRes.data)
      }
    }
    loadData()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div>
      {/* 2. NAVY HERO WITH CONCENTRIC RINGS & INTERACTIVE HELP CARD */}
      <section
        className="hero-navy py-16 sm:py-20 lg:py-24"
        aria-labelledby="hero-heading"
      >
        <div className="hero-rings" aria-hidden="true">
          <span className="hero-ring hero-ring-1" />
          <span className="hero-ring hero-ring-2" />
          <span className="hero-ring hero-ring-3" />
          <span className="hero-ring hero-ring-4" />
        </div>

        <Container width="wide" className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="rise-in lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FFC83D] backdrop-blur-xs">
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>{config.name} · Academic Guidance &amp; Student Support</span>
              </div>

              <h1
                id="hero-heading"
                className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-white leading-[1.06]"
              >
                Your pathway to{' '}
                <span className="text-[#FFC83D]">achievement.</span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#F3F5F4] max-w-2xl">
                {config.heroSubheading ||
                  'Explore structured educational support, comprehensive admissions advisory, assignment preparation, and academic workshops designed to help ambitious scholars move forward with confidence.'}
              </p>

              <div className="button-row pt-2">
                <Button to="/services" variant="accent" size="lg" iconRight={ArrowRight}>
                  {config.heroPrimaryCta || 'Explore Services'}
                </Button>
                <Button
                  href="#home-contact"
                  variant="outline-white"
                  size="lg"
                >
                  {config.heroSecondaryCta || 'Request Consultation'}
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs text-[#D5E4E0]">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#FFC83D]" aria-hidden="true" />
                  <span>Ethical Academic Guidance</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="size-4 text-[#FFC83D]" aria-hidden="true" />
                  <span>Admissions &amp; Study Mentorship</span>
                </span>
                {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                  <a
                    href={whatsappCommunityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F3F5F4] hover:text-[#5FD0C0] transition-colors underline underline-offset-4"
                  >
                    <WhatsAppCommunityIcon className="size-3.5 text-[#5FD0C0]" />
                    <span>Join WhatsApp Community</span>
                  </a>
                )}
              </div>
            </div>

            {/* Interactive "What do you need help with?" Card */}
            <div className="rise-in lg:col-span-5">
              <div className="rounded-[32px] border border-white/15 bg-[#20262A]/95 p-6 sm:p-8 text-[#F3F5F4] shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#FFC83D]">
                    Quick Guidance Finder
                  </span>
                  <span className="rounded-full bg-[#0F766E]/35 px-3 py-1 text-[11px] font-semibold text-[#F3F5F4]">
                    Instant Support
                  </span>
                </div>

                <h2 className="help-finder-title mt-3 font-heading text-xl sm:text-2xl font-bold">
                  What do you need help with?
                </h2>

                {/* 4 Topic Pills */}
                <div
                  className="mt-5 grid grid-cols-2 gap-2.5"
                  role="group"
                  aria-label="Select topic you need help with"
                >
                  {HELP_OPTIONS.map((option) => {
                    const isSelected = option.id === selectedHelpId
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedHelpId(option.id)}
                        aria-pressed={isSelected}
                        className={`min-h-[44px] rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                          isSelected
                            ? 'bg-[#0F766E] text-white border-[#0F766E] shadow-md'
                            : 'bg-white/6 text-[#F3F5F4] border-white/15 hover:bg-white/12 hover:border-white/30'
                        }`}
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>

                {/* Dynamic Preview Panel */}
                <div
                  className="mt-5 rounded-[24px] border border-white/10 bg-[#161A1D]/75 p-5 space-y-2.5"
                  aria-live="polite"
                >
                  <h3 className="font-heading text-base font-bold text-white">
                    {selectedHelp.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D5E4E0]">
                    {selectedHelp.description}
                  </p>
                  <p className="text-[11px] text-[#FFC83D]/90 pt-1">
                    Pre-filled WhatsApp topic: &ldquo;{selectedHelp.label}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  {topicWhatsAppHref ? (
                    <a
                      href={topicWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-md flex-1 bg-[#0F766E] text-white hover:bg-[#0B5F59] border-[#0F766E] font-bold"
                    >
                      <WhatsAppIcon className="size-4" />
                      <span>Continue on WhatsApp</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Button
                      to="/contact"
                      variant="accent"
                      size="md"
                      fullWidth
                      iconRight={ArrowRight}
                    >
                      Request Guidance
                    </Button>
                  )}

                  <Link
                    to={selectedHelp.route}
                    className="btn btn-md btn-outline-white sm:w-auto"
                  >
                    <span>Details</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. ABOUT SECTION */}
      <section className="section-spacer" aria-labelledby="about-heading">
        <Container width="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="About BZ Education"
                title="Guidance that stays with you, not just advice."
                description={
                  config.aboutDescription ||
                  'BZ Education is an educational support and academic advisory service founded to assist learners in navigating selective admissions, assignment preparation, and assessment arrangements with confidence.'
                }
              />

              <p className="type-body text-[var(--text-body)]">
                {config.aboutMission ||
                  'We believe educational advancement requires both strategic clarity and thoughtful individual attention. Our guidance emphasizes genuine understanding and disciplined preparation.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="ui-card-soft p-5 space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                    Individual Focus
                  </span>
                  <p className="text-sm font-semibold text-[var(--text-heading)]">
                    Tailored academic roadmaps built around your real goals.
                  </p>
                </div>
                <div className="ui-card-soft p-5 space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                    Direct Access
                  </span>
                  <p className="text-sm font-semibold text-[var(--text-heading)]">
                    Reach our advisory desk via portal, Gmail, or WhatsApp.
                  </p>
                </div>
              </div>

              <div className="button-row pt-2">
                <Button to="/about" variant="primary" iconRight={ArrowRight}>
                  Learn About Our Approach
                </Button>
                <Button to="/contact" variant="secondary">
                  Speak With an Adviser
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="ui-panel overflow-hidden p-3">
                <div className="relative overflow-hidden rounded-[24px] aspect-[16/11] bg-[#1F2933]">
                  <img
                    src={
                      config.aboutImageUrl ||
                      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80'
                    }
                    alt="University campus and students advancing their academic pathway"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-3 py-2 text-xs text-[var(--text-muted-ui)]">
                  <span className="font-semibold text-[var(--text-heading)]">
                    {config.name} · Academic Support &amp; Advisory
                  </span>
                  <span>Structured mentorship without shortcuts</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. SERVICES IN AN ASYMMETRIC CARD GRID WITH ICONS */}
      <section className="section-spacer section-soft" aria-labelledby="services-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Our Educational Services"
            title="Focused support across every academic milestone"
            description="Explore our five structured areas of student support—from admission planning to study skills and assessment readiness."
            action={
              <Button to="/services" variant="secondary" iconRight={ArrowRight}>
                View All Services
              </Button>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-6 lg:grid-cols-12">
            {verifiedServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] || BookOpen
              const targetRoute = SERVICE_ROUTES[service.id] || `/services#${service.id}`
              const spanClass =
                idx === 0
                  ? 'md:col-span-6 lg:col-span-7'
                  : idx === 1
                  ? 'md:col-span-6 lg:col-span-5'
                  : 'md:col-span-3 lg:col-span-4'
              const isHighlighted = idx === 0

              return (
                <article
                  key={service.id}
                  className={`${spanClass} ${
                    isHighlighted
                      ? 'rounded-[24px] bg-[#1F2933] text-[#F3F5F4] border border-white/15 shadow-xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1'
                      : 'surface-card p-7 flex flex-col justify-between'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex size-12 items-center justify-center rounded-2xl ${
                          isHighlighted
                            ? 'bg-[#0F766E] text-white'
                            : 'bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]'
                        }`}
                      >
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <span
                        className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                          isHighlighted
                            ? 'bg-white/10 text-[#5FD0C0]'
                            : 'bg-[var(--surface-card-soft)] text-[var(--text-muted-ui)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        {service.tag}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-heading text-xl font-bold ${
                        isHighlighted ? 'text-white' : 'text-[var(--text-heading)]'
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm sm:text-[15px] leading-relaxed ${
                        isHighlighted ? 'text-[#F3F5F4]' : 'text-[var(--text-body)]'
                      }`}
                    >
                      {service.summary}
                    </p>

                    {idx === 0 && service.included && (
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#F3F5F4]/90">
                        {service.included.slice(0, 4).map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1 size-1.5 rounded-full bg-[#FFC83D] shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div
                    className={`mt-6 pt-4 border-t ${
                      isHighlighted ? 'border-white/15' : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <Link
                      to={targetRoute}
                      className={`inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold transition-colors ${
                        isHighlighted
                          ? 'text-[#FFC83D] hover:text-white'
                          : 'text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline'
                      }`}
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </Container>
      </section>

      {/* 5. JOURNEY: MESSAGE US, GET A PLAN, LEARN, ACHIEVE */}
      <section className="section-spacer" aria-labelledby="journey-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Your Academic Journey"
            title="Four clear steps from inquiry to progress"
            description="A transparent working process designed so students and parents always know what happens next."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step) => {
              const StepIcon = step.icon
              return (
                <div
                  key={step.number}
                  className="surface-card no-lift p-7 flex flex-col items-start gap-4"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#1F2933] text-[#5FD0C0] dark:bg-[#5FD0C0] dark:text-[#1F2933]">
                      <StepIcon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-xs font-extrabold tracking-widest text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                      STEP {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-xl font-bold text-[var(--text-heading)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* 6. UPCOMING WORKSHOPS BESIDE ANNOUNCEMENTS */}
      <section className="section-spacer section-soft" aria-labelledby="updates-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Workshops & Bulletins"
            title="Upcoming workshops and latest announcements"
            description="Stay updated with open workshop registrations and official notices published by the BZ Education desk."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Left Column: Upcoming Workshops */}
            <div className="ui-panel p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                      <Presentation className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[var(--text-heading)]">
                      Upcoming Workshops
                    </h3>
                  </div>
                  <Link
                    to="/workshops"
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline"
                  >
                    <span>View All</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {activeWorkshops.length > 0 ? (
                  <div className="mt-5 space-y-4">
                    {activeWorkshops.slice(0, 3).map((ws) => (
                      <article
                        key={ws.id}
                        className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] p-5 transition-colors hover:border-[var(--color-blue)]/40"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--color-yellow-soft)] px-3 py-1 text-xs font-bold text-[var(--text-heading)]">
                            {ws.format || 'Online Mode'}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted-ui)]">
                            <Calendar className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                            <span>{ws.date}</span>
                          </span>
                        </div>

                        <h4 className="mt-3 font-heading text-lg font-bold text-[var(--text-heading)]">
                          {ws.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-body)] line-clamp-2">
                          {ws.description}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted-ui)]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                            <span className="truncate max-w-[230px]">{ws.location}</span>
                          </span>
                          <Link
                            to={`/workshops/${ws.id}`}
                            className="inline-flex min-h-[36px] items-center gap-1 font-bold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline"
                          >
                            <span>Register</span>
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] p-8 text-center">
                    <BookOpen className="mx-auto size-9 text-[var(--color-blue)] dark:text-[var(--color-yellow)] opacity-85" aria-hidden="true" />
                    <h4 className="mt-3 font-heading text-base font-bold text-[var(--text-heading)]">
                      No Upcoming Workshops Listed
                    </h4>
                    <p className="mt-1.5 text-sm text-[var(--text-muted-ui)]">
                      New workshop dates are published periodically. Contact us for custom study sessions.
                    </p>
                  </div>
                )}
              </div>

              <Button to="/workshops" variant="primary" fullWidth iconRight={ArrowRight}>
                Browse All Workshops
              </Button>
            </div>

            {/* Right Column: Latest Announcements */}
            <div className="ui-panel p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[var(--color-yellow-soft)] text-[var(--color-navy)] dark:text-[var(--color-yellow)]">
                      <Bell className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[var(--text-heading)]">
                      Announcements
                    </h3>
                  </div>
                  <Link
                    to="/announcements"
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline"
                  >
                    <span>View All</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {activeAnnouncements.length > 0 ? (
                  <div className="mt-5 space-y-4">
                    {activeAnnouncements.slice(0, 3).map((ann) => (
                      <Link
                        key={ann.id}
                        to={`/announcements/${ann.id}`}
                        className="block rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] p-5 transition-colors hover:border-[var(--color-blue)]/40"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="announcement-tag">{ann.tag || ann.category}</span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted-ui)]">
                            <Calendar className="size-3.5" aria-hidden="true" />
                            <span>{ann.date}</span>
                          </span>
                        </div>

                        <h4 className="mt-3 font-heading text-lg font-bold text-[var(--text-heading)]">
                          {ann.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-body)] line-clamp-2">
                          {ann.summary}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                          <span>Read full notice</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] p-8 text-center">
                    <FileText className="mx-auto size-9 text-[var(--color-blue)] dark:text-[var(--color-yellow)] opacity-85" aria-hidden="true" />
                    <h4 className="mt-3 font-heading text-base font-bold text-[var(--text-heading)]">
                      No Published Announcements
                    </h4>
                    <p className="mt-1.5 text-sm text-[var(--text-muted-ui)]">
                      Advisory support is operating normally. New notices will appear here.
                    </p>
                  </div>
                )}
              </div>

              <Button to="/announcements" variant="secondary" fullWidth iconRight={ArrowRight}>
                View All Announcements
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="section-spacer" aria-labelledby="faq-heading">
        <Container width="narrow">
          <SectionHeading
            eyebrow="Questions & Clarity"
            title="Frequently asked questions"
            description="Straightforward answers about how BZ Education supports students."
            align="center"
          />

          <div className="mt-10 space-y-3.5">
            {activeFaqs.map((faq) => {
              const isExpanded = expandedFaq === faq.id
              return (
                <div
                  key={faq.id}
                  className="ui-card overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq((prev) => (prev === faq.id ? '' : faq.id))}
                    aria-expanded={isExpanded}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="font-heading text-base font-bold text-[var(--text-heading)]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] transition-transform duration-200 ${
                        isExpanded
                          ? 'rotate-180 bg-[#0F766E] text-white dark:bg-[#5FD0C0] dark:text-[#1F2933]'
                          : 'bg-[var(--surface-card-soft)] text-[var(--text-heading)]'
                      }`}
                    >
                      <ChevronDown className="size-4" aria-hidden="true" />
                    </span>
                  </button>

                  {isExpanded && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="border-t border-[var(--border-subtle)] px-6 pb-5 pt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--text-body)] fade-in"
                    >
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* 8. DIRECT CONTACT FORM SECTION */}
      <section
        id="home-contact"
        className="section-spacer section-soft"
        aria-labelledby="home-contact-heading"
      >
        <Container width="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info & Verified Channels */}
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Contact Advisory Desk"
                title="Send us your question"
                description="Write to us directly using the inquiry form, or connect instantly through our official WhatsApp, email, Facebook, and YouTube channels."
              />

              <div className="ui-card p-6 sm:p-7 space-y-4">
                {isWhatsAppContactEnabled && whatsappChatUrl && (
                  <a
                    href={whatsappChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] px-4 py-3 hover:border-[#0F766E] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#0F766E]/15 text-[#0F766E]">
                        <WhatsAppIcon className="size-5" />
                      </span>
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                          WhatsApp Direct
                        </span>
                        <span className="font-heading text-sm font-bold text-[var(--text-heading)]">
                          {whatsappDisplayNumber}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-[var(--text-muted-ui)]" aria-hidden="true" />
                  </a>
                )}

                {isEmailEnabled && email && mailtoUrl && (
                  <a
                    href={mailtoUrl}
                    className="flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] px-4 py-3 hover:border-[var(--color-blue)] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                        <Mail className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                          Official Email
                        </span>
                        <span className="block truncate font-heading text-sm font-bold text-[var(--text-heading)]">
                          {email}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-[var(--text-muted-ui)]" aria-hidden="true" />
                  </a>
                )}

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                    <a
                      href={whatsappCommunityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0F766E]/40 bg-[#0F766E]/10 px-4 py-2 text-xs font-bold text-[var(--text-heading)] hover:bg-[#0F766E] hover:text-white transition-colors"
                    >
                      <WhatsAppCommunityIcon className="size-4 text-[#0F766E]" />
                      <span>Community</span>
                    </a>
                  )}
                  {isYouTubeEnabled && youtubeUrl && (
                    <a
                      href={youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0F766E]/30 bg-[#0F766E]/10 px-4 py-2 text-xs font-bold text-[var(--text-heading)] hover:bg-[#0F766E] hover:text-white transition-colors"
                    >
                      <YouTubeIcon className="size-4 text-[#0F766E]" />
                      <span>YouTube</span>
                    </a>
                  )}
                  {isFacebookEnabled && facebookUrl && (
                    <a
                      href={facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] px-4 py-2 text-xs font-bold text-[var(--text-heading)] hover:border-[var(--color-blue)] transition-colors"
                    >
                      <FacebookIcon className="size-4 text-[#0F766E]" />
                      <span>Facebook</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[#1F2933] dark:bg-[#1D2A29] p-6 text-[#F3F5F4] flex items-center gap-3">
                <Clock className="size-5 text-[#5FD0C0] shrink-0" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#F3F5F4]">
                  Consultations are arranged by appointment. All verified inquiries receive a reference code for clear follow-up.
                </p>
              </div>
            </div>

            {/* Right Column: Integrated Contact Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactInquiryForm idPrefix="home-contact" compact />
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
