import {
  AlertCircle,
  ArrowRight,
  BookOpenCheck,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { Button, Container, MediaFrame } from '../components/ui'
import PageHero from '../components/ui/PageHero'
import { WhatsAppIcon } from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { usePageMeta } from '../lib/usePageMeta'

const servicesData = [
  {
    id: 'admission-assistance',
    anchorId: 'admission-assistance',
    routeTo: '/admission-assistance',
    index: '01',
    title: 'Admission Assistance',
    tag: 'Admissions Advisory',
    icon: GraduationCap,
    summary:
      'Objective guidance for prospective students on entry criteria, application workflows, and registration inquiries.',
    description:
      'Navigating selective entry requirements calls for structured preparation. Our admission assistance service guides applicants through course prerequisites, transcript checklists, application forms, and key submission deadlines.',
    benefits: [
      'Evaluation of course entry prerequisites and qualification criteria',
      'Structured checklist review for academic transcripts and supporting documents',
      'Step-by-step walk-through of official registration procedures',
      'Timeline planning for submission milestones and follow-up correspondence',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Students reviewing academic course information together',
    complianceNote: null,
    ctaLabel: 'Request Admission Support',
  },
  {
    id: 'assignment-support',
    anchorId: 'assignment-support',
    routeTo: '/assignment-support',
    index: '02',
    title: 'Assignment Support',
    tag: 'Tutoring & Feedback',
    icon: BookOpenCheck,
    summary:
      'Individualized academic tutoring, concept clarification, structural feedback, and proofreading.',
    description:
      'Our assignment learning support empowers students to understand core principles, organize strong arguments, and refine academic prose while maintaining full personal authorship.',
    benefits: [
      'One-on-one concept explanation and subject guidance',
      'Structural outline feedback for essays, reports, and projects',
      'Proofreading for clarity, grammar, tone, and cohesive flow',
      'Referencing and citation framework guidance across standard styles',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Open academic textbooks, notes, and research materials on study desk',
    complianceNote:
      'Academic Integrity Policy: BZ Education strictly upholds student authorship. Support covers concept tutoring, constructive feedback, and proofreading for clarity. We do not write or submit assignments on a student’s behalf.',
    ctaLabel: 'Request Assignment Support',
  },
  {
    id: 'examination-arrangements',
    anchorId: 'examination-arrangements',
    routeTo: '/examination-arrangements',
    index: '03',
    title: 'Examination Arrangements',
    tag: 'Assessment Coordination',
    icon: CalendarCheck,
    summary:
      'Examination schedule information, timetable coordination, and candidate inquiries.',
    description:
      'We help students organize assessment timetables, verify examination formalities, and plan structured revision milestones so candidates approach assessments calmly and prepared.',
    benefits: [
      'Examination timetable planning and schedule information',
      'Briefings on assessment formalities, candidate ID, and rules',
      'Guidance for candidates inquiring about special accommodations',
      'Structured revision calendar planning prior to assessment dates',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Student preparing thoughtfully for an academic examination',
    complianceNote:
      'Important Notice: BZ Education acts solely as an independent logistics and advisory facilitator. BZ Education does not conduct official university examinations, grade papers, or award degrees.',
    ctaLabel: 'Request Examination Coordination',
  },
  {
    id: 'workshops-events',
    anchorId: 'workshops-events',
    routeTo: '/workshops',
    index: '04',
    title: 'Workshops and Events',
    tag: 'Interactive Sessions',
    icon: Users,
    summary:
      'Interactive academic seminars, research workshops, and admissions briefing sessions.',
    description:
      'BZ Education organizes focused seminars and practical workshops covering university applications, citation methodology, and study readiness in virtual and scheduled formats.',
    benefits: [
      'Interactive virtual sessions with live Q&A discussions',
      'Research methodology and citation workshops for scholars',
      'Admissions preparation briefings and essay planning clinics',
      'Simple online seat registration with session material links',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Educational workshop session with participants and presentation',
    complianceNote: null,
    ctaLabel: 'Browse Workshops',
  },
  {
    id: 'student-support',
    anchorId: 'student-support',
    routeTo: '/contact?service=student-support',
    index: '05',
    title: 'Student Support',
    tag: 'Continuous Assistance',
    icon: HeartHandshake,
    summary:
      'Consistent study guidance and responsive student assistance across our educational services.',
    description:
      'For learners needing steady guidance throughout their studies, our student support desk provides ongoing check-ins, study pacing clarity, and cross-service coordination.',
    benefits: [
      'Direct communication via portal, email, and official WhatsApp',
      'Study workload planning and academic routine coaching',
      'Coordinated guidance across admissions, coursework, and exams',
      'Dependable support for navigating institutional inquiries',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Students and academic advisor discussing educational progress',
    complianceNote: null,
    ctaLabel: 'Inquire About Student Support',
  },
]

export default function ServicesPage() {
  const { config, whatsappChatUrl, isWhatsAppContactEnabled } = useSiteConfig()

  usePageMeta(
    `Our Services | ${config.name} — Educational Guidance`,
    'Explore BZ Education’s five core student support services: Admission Assistance, Assignment Support, Examination Arrangements, Workshops & Events, and Student Support.'
  )

  return (
    <div>
      {/* 1. NAVY HERO */}
      <PageHero
        eyebrow="Educational Support Programs"
        title="Comprehensive services for every"
        highlight="academic milestone."
        description="Structured student support across higher education admissions, assignment tutoring and feedback, examination coordination, interactive workshops, and ongoing mentorship."
      >
        <div className="flex flex-wrap items-center gap-2 pt-3">
          {servicesData.map((service) => (
            <a
              key={service.id}
              href={`#${service.anchorId}`}
              className="inline-flex min-h-[40px] items-center rounded-full border border-white/20 bg-white/8 px-4 py-1.5 text-xs font-semibold text-[#F3F5F4] hover:border-[#5FD0C0] hover:bg-[#0F766E] hover:text-white transition-colors"
            >
              {service.title}
            </a>
          ))}
        </div>
      </PageHero>

      {/* 2. SERVICES LIST */}
      <section className="section-spacer" aria-labelledby="all-services-heading">
        <Container width="wide">
          <div className="space-y-12">
            {servicesData.map((service, index) => {
              const ServiceIcon = service.icon
              const isEven = index % 2 === 1

              return (
                <article
                  key={service.id}
                  id={service.anchorId}
                  className="ui-panel scroll-mt-24 p-6 sm:p-10 lg:p-12"
                >
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    {/* Text */}
                    <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-2' : ''}`}>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#0F766E] px-3.5 py-1 text-xs font-bold text-white dark:bg-[#5FD0C0] dark:text-[#1F2933]">
                          {service.index}
                        </span>
                        <span className="rounded-full bg-[var(--surface-card-soft)] border border-[var(--border-subtle)] px-3.5 py-1 text-xs font-semibold text-[var(--text-muted-ui)]">
                          {service.tag}
                        </span>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                          <ServiceIcon className="size-6" aria-hidden="true" />
                        </div>
                        <h2 className="type-headline">{service.title}</h2>
                      </div>

                      <p className="text-base font-semibold text-[var(--text-heading)] leading-relaxed">
                        {service.summary}
                      </p>

                      <p className="type-body text-[var(--text-body)]">
                        {service.description}
                      </p>

                      <div className="border-t border-[var(--border-subtle)] pt-5">
                        <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--text-heading)] flex items-center gap-2">
                          <ShieldCheck className="size-4 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                          <span>Included Guidance</span>
                        </h3>
                        <ul className="mt-3.5 space-y-2.5">
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2.5 text-sm text-[var(--text-body)]">
                              <CheckCircle2 className="size-4 shrink-0 text-[var(--color-blue)] dark:text-[var(--color-yellow)] mt-0.5" aria-hidden="true" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {service.complianceNote && (
                        <div className="flex items-start gap-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs text-[var(--text-heading)]">
                          <AlertCircle className="size-4 shrink-0 text-amber-500 mt-0.5" aria-hidden="true" />
                          <p className="leading-relaxed font-medium">{service.complianceNote}</p>
                        </div>
                      )}

                      <div className="button-row pt-2">
                        <Button to={service.routeTo} variant="primary" iconRight={ArrowRight}>
                          {service.ctaLabel}
                        </Button>
                        <Button to={`/contact?service=${service.id}`} variant="secondary">
                          Inquire Directly
                        </Button>
                      </div>
                    </div>

                    {/* Visual Frame */}
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : ''}`}>
                      <div className="ui-card-soft overflow-hidden p-3">
                        <div className="overflow-hidden rounded-[20px]">
                          <MediaFrame
                            src={service.imageSrc}
                            alt={service.imageAlt}
                            aspectRatio="landscape"
                            fallbackText={service.title}
                          />
                        </div>
                        <div className="mt-3 flex items-center justify-between px-2 text-xs text-[var(--text-muted-ui)]">
                          <span className="font-semibold text-[var(--text-heading)]">{service.title}</span>
                          <span>{config.name}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </Container>
      </section>

      {/* 3. CLOSING CTA */}
      <section className="section-spacer pt-0">
        <Container width="wide">
          <div className="hero-navy rounded-[32px] p-8 sm:p-14 text-center space-y-6">
            <span className="inline-flex rounded-full bg-[#FFC83D]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC83D]">
              Advisory Desk
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
              Not sure which service matches your needs?
            </h2>
            <p className="mx-auto max-w-xl text-base text-[#F3F5F4]">
              Speak with our team and we will help recommend the right support path for your stage of study.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button to="/contact" variant="accent" size="lg" iconRight={ArrowRight}>
                Contact Advisory Desk
              </Button>
              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lg bg-[#0F766E] text-white border-[#0F766E] hover:bg-[#0B5F59] font-bold"
                >
                  <WhatsAppIcon className="size-4" />
                  <span>WhatsApp Chat</span>
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
