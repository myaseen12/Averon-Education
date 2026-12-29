import {
  ArrowRight,
  Clock,
  ExternalLink,
  Eye,
  HeartHandshake,
  Layers,
  Mail,
  MessageSquare,
  Phone,
  Shield,
  Target,
} from 'lucide-react'
import { Button, Container, SectionHeading } from '../components/ui'
import PageHero from '../components/ui/PageHero'
import {
  FacebookIcon,
  WhatsAppCommunityIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { usePageMeta } from '../lib/usePageMeta'

export default function AboutPage() {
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
    `About Us | ${config.name} — ${config.tagline || 'Your Pathway to Achievement.'}`,
    `Learn about ${config.name}'s student-centered mentorship model, ethical academic standards, mission, vision, and verified communication channels.`
  )

  return (
    <div>
      {/* 1. NAVY HERO */}
      <PageHero
        eyebrow={`About ${config.name}`}
        title="Dedicated academic guidance built on"
        highlight="clarity & integrity."
        description={`${config.name} supports learners through higher education admissions guidance, assignment tutoring and feedback, examination coordination, and academic workshops.`}
        actions={
          <>
            <Button to="/services" variant="accent" size="lg" iconRight={ArrowRight}>
              Explore Services
            </Button>
            <Button to="/contact" variant="outline-white" size="lg">
              Contact Advisory Desk
            </Button>
          </>
        }
      />

      {/* 2. OVERVIEW & IMAGERY */}
      <section className="section-spacer" aria-labelledby="intro-heading">
        <Container width="wide">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Organization Overview"
                title="Guidance that stays with you, not just advice."
                description={`At ${config.name}, every student's academic journey benefits from structured planning, transparent advice, and consistent support.`}
              />

              <p className="type-body text-[var(--text-body)]">
                Founded to assist students navigating admissions prerequisites, demanding coursework, and assessment logistics, {config.name} pairs organized planning with thoughtful one-on-one attention.
              </p>

              <p className="type-body text-[var(--text-body)]">
                We uphold strict academic ethics: advisers focus on tutoring, constructive feedback, concept explanation, and administrative coordination so candidates advance on their own scholarly merits. We do not claim university awarding powers or complete assessed work on a student&apos;s behalf.
              </p>

              <div className="rounded-[24px] border border-[var(--color-yellow)]/45 bg-[var(--color-yellow-soft)] px-6 py-4 text-sm font-semibold text-[var(--text-heading)]">
                &ldquo;{config.tagline}&rdquo;
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="ui-panel overflow-hidden p-3">
                  <div className="overflow-hidden rounded-[22px] aspect-[4/5] bg-[#1F2933]">
                    <img
                      src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                      alt="Students reviewing coursework together"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-center text-xs font-medium text-[var(--text-muted-ui)]">
                    Collaborative Academic Study
                  </p>
                </div>

                <div className="ui-panel overflow-hidden p-3 sm:translate-y-6">
                  <div className="overflow-hidden rounded-[22px] aspect-[4/5] bg-[#1F2933]">
                    <img
                      src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
                      alt="University campus academic study environment"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-center text-xs font-medium text-[var(--text-muted-ui)]">
                    Structured Study Pathways
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="section-spacer section-soft" aria-labelledby="mission-vision-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Purpose & Direction"
            title="Our mission and vision"
            description="The core principles behind every consultation, workshop, and service at BZ Education."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="ui-panel p-8 sm:p-10 space-y-5">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[#0F766E] text-white dark:bg-[#5FD0C0] dark:text-[#1F2933]">
                <Target className="size-7" aria-hidden="true" />
              </div>
              <h2 className="type-headline">Our Mission</h2>
              <p className="type-body text-[var(--text-body)]">
                To empower ambitious learners with structured, ethical, and accessible educational guidance. We provide individualized admissions mentorship, assignment learning support, assessment coordination, and practical workshops that equip candidates with clarity and confidence.
              </p>
            </div>

            <div className="ui-panel p-8 sm:p-10 space-y-5">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[#0F766E] text-white dark:bg-[#5FD0C0] dark:text-[#1F2933]">
                <Eye className="size-7" aria-hidden="true" />
              </div>
              <h2 className="type-headline">Our Vision</h2>
              <p className="type-body text-[var(--text-body)]">
                To stand as a reliable, transparent partner in student academic advisory—where every learner can access honest, individualized mentorship to unlock their potential and progress steadily along their chosen pathway.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. CORE VALUES */}
      <section className="section-spacer" aria-labelledby="core-values-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Guiding Standards"
            title="Our core values"
            description="Four commitments guiding our student communication, study methodology, and advisory standards."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Shield,
                title: 'Academic Integrity',
                copy: 'Genuine learning, student authorship, and honest guidance across every tutoring, feedback, and consultation session.',
              },
              {
                icon: HeartHandshake,
                title: 'Student-Centered Focus',
                copy: 'Every student has distinct strengths and goals. We listen carefully and tailor guidance to real circumstances.',
              },
              {
                icon: Layers,
                title: 'Clarity & Transparency',
                copy: 'Clear scope, realistic timelines, and honest facts without exaggerated promises or invented claims.',
              },
              {
                icon: MessageSquare,
                title: 'Responsive Guidance',
                copy: 'Accessible communication via WhatsApp, email, and online portal before key academic milestones.',
              },
            ].map((item) => {
              const ValIcon = item.icon
              return (
                <div key={item.title} className="surface-card no-lift p-7 space-y-4">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                    <ValIcon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="type-title">{item.title}</h3>
                  <p className="type-small leading-relaxed">{item.copy}</p>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* 5. VERIFIED OFFICIAL CHANNELS */}
      <section className="section-spacer section-soft" aria-labelledby="verified-info-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Official Channels"
            title="Verified contact & network details"
            description="Confirmed communication channels maintained directly by the BZ Education team."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="ui-card p-6 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                WhatsApp Advisory
              </span>
              <p className="font-heading text-lg font-bold text-[var(--text-heading)] flex items-center gap-2">
                <Phone className="size-4 text-[#0F766E]" aria-hidden="true" />
                {isWhatsAppContactEnabled && whatsappChatUrl ? (
                  <a href={whatsappChatUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {whatsappDisplayNumber}
                  </a>
                ) : (
                  <span>{whatsappDisplayNumber}</span>
                )}
              </p>
              <p className="text-xs text-[var(--text-muted-ui)]">Direct WhatsApp line for student inquiries.</p>
            </div>

            {isEmailEnabled && email && mailtoUrl && (
              <div className="ui-card p-6 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                  Official Email
                </span>
                <p className="font-heading text-sm font-bold text-[var(--text-heading)] break-all flex items-center gap-2">
                  <Mail className="size-4 text-[var(--color-blue)] dark:text-[var(--color-yellow)] shrink-0" aria-hidden="true" />
                  <a href={mailtoUrl} className="hover:underline">
                    {email}
                  </a>
                </p>
                <p className="text-xs text-[var(--text-muted-ui)]">Written inquiries and document correspondence.</p>
              </div>
            )}

            {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
              <div className="ui-card p-6 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                  Student Community
                </span>
                <p className="font-heading text-base font-bold text-[var(--text-heading)] flex items-center gap-2">
                  <WhatsAppCommunityIcon className="size-4 text-[#0F766E]" />
                  <a href={whatsappCommunityUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    Official WhatsApp Network
                  </a>
                </p>
                <p className="text-xs text-[var(--text-muted-ui)]">Deadline reminders and workshop alerts.</p>
              </div>
            )}

            {isFacebookEnabled && facebookUrl && (
              <div className="ui-card p-6 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                  Facebook Page
                </span>
                <p className="font-heading text-base font-bold text-[var(--text-heading)] flex items-center gap-2">
                  <FacebookIcon className="size-4 text-[#0F766E]" />
                  <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-1">
                    <span>BZ Education on Facebook</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </p>
                <p className="text-xs text-[var(--text-muted-ui)]">Public notices and community announcements.</p>
              </div>
            )}

            {isYouTubeEnabled && youtubeUrl && (
              <div className="ui-card p-6 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                  YouTube Channel
                </span>
                <p className="font-heading text-base font-bold text-[var(--text-heading)] flex items-center gap-2">
                  <YouTubeIcon className="size-4 text-[#0F766E]" />
                  <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-1">
                    <span>Watch &amp; Subscribe</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </p>
                <p className="text-xs text-[var(--text-muted-ui)]">Study guidance videos and educational talks.</p>
              </div>
            )}

            <div className="ui-card p-6 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                Consultation Scheduling
              </span>
              <p className="font-heading text-base font-bold text-[var(--text-heading)] flex items-center gap-2">
                <Clock className="size-4 text-[var(--color-blue)] dark:text-[var(--color-yellow)] shrink-0" aria-hidden="true" />
                <span>{config.officeHours || 'By Prior Appointment'}</span>
              </p>
              <p className="text-xs text-[var(--text-muted-ui)]">Online consultations and portal responses.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="section-spacer">
        <Container width="wide">
          <div className="hero-navy rounded-[32px] p-8 sm:p-14 text-center space-y-6">
            <span className="inline-flex rounded-full bg-[#FFC83D]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC83D]">
              Start Your Conversation
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
              Ready to discuss your educational goals?
            </h2>
            <p className="mx-auto max-w-xl text-base text-[#F3F5F4]">
              Connect with our advisory desk today to clarify your options and plan a structured way forward.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button to="/contact" variant="accent" size="lg" iconRight={ArrowRight}>
                Contact Us
              </Button>
              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lg bg-[#0F766E] text-white border-[#0F766E] hover:bg-[#0B5F59] font-bold"
                >
                  <WhatsAppIcon className="size-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
