import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  Bell,
  Shield,
  Layers,
  HeartHandshake,
  MessageSquare,
  ExternalLink,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Container,
  Button,
  SectionHeading,
  AnnouncementCard,
  MediaFrame,
} from '../components/ui'
import { WhatsAppIcon, WhatsAppCommunityIcon } from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import {
  verifiedServices,
  howItWorksSteps,
  publishedWorkshops,
  publishedAnnouncements,
} from '../lib/data'
import {
  fetchPublishedWorkshops,
  fetchPublishedAnnouncements,
} from '../lib/supabaseService'

export default function HomePage() {
  const {
    config,
    whatsappChatUrl,
    whatsappDisplayNumber,
    whatsappCommunityUrl,
    facebookUrl,
    isWhatsAppContactEnabled,
    isWhatsAppCommunityEnabled,
  } = useSiteConfig()

  // State for active workshops and announcements (loads from Supabase if connected)
  const [activeWorkshops, setActiveWorkshops] = useState(
    publishedWorkshops.filter((w) => w.isPublished)
  )
  const [activeAnnouncements, setActiveAnnouncements] = useState(
    publishedAnnouncements.filter((a) => a.isPublished)
  )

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

  useEffect(() => {
    document.title = `${config.name} | ${config.tagline}`
  }, [config])

  return (
    <div>
      {/* 2. HERO SECTION */}
      <section className="section-spacer pt-12 md:pt-20" aria-labelledby="hero-heading">
        <Container width="wide">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="max-w-2xl lg:col-span-7">
              <div className="rise-in">
                <span className="type-eyebrow">{config.name}</span>
              </div>

              <h1
                id="hero-heading"
                className="rise-in type-display mt-6 font-heading font-bold text-navy"
              >
                Your Pathway to Achievement.
              </h1>

              <div className="rise-in mt-6 h-0.5 w-24 bg-gold" />

              <p className="rise-in type-body mt-6 text-lg leading-relaxed text-charcoal">
                Explore educational support, academic guidance and opportunities designed to help you move forward.
              </p>

              <div className="rise-in mt-10 flex flex-wrap items-center gap-4">
                <Button to="/services" variant="primary" size="lg" iconRight={ArrowRight}>
                  Explore Services
                </Button>
                <Button to="/contact" variant="secondary" size="lg">
                  Contact Us
                </Button>
                {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                  <a
                    href={whatsappCommunityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#25D366]/40 bg-white px-5 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:border-[#25D366] hover:bg-[#25D366]/10 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    title="Join our verified WhatsApp community"
                  >
                    <WhatsAppCommunityIcon className="size-4 text-[#25D366]" />
                    <span>Join Community</span>
                  </a>
                )}
              </div>
            </div>

            {/* Premium Education Photograph */}
            <div className="rise-in lg:col-span-5">
              <div className="overflow-hidden border border-line bg-white p-2.5 shadow-raise">
                <MediaFrame
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80"
                  alt="Students engaged in collaborative academic study"
                  aspectRatio="landscape"
                  fallbackText="BZ Education Academic Guidance"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. ABOUT INTRODUCTION */}
      <section className="section-spacer border-t border-line bg-white" aria-labelledby="about-intro-heading">
        <Container width="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="border border-line bg-ivory p-8 shadow-rest">
                <span className="type-eyebrow">Institutional Overview</span>
                <h3 className="type-title mt-3 text-navy">{config.name}</h3>
                <p className="type-small mt-3 text-charcoal leading-relaxed">
                  Dedicated to structured academic support, personalized mentorship, and transparent educational pathways.
                </p>

                <div className="mt-6 border-t border-line pt-4 space-y-3 text-xs text-charcoal">
                  <div>
                    <span className="font-semibold text-navy">Tagline: </span>
                    <span>"{config.tagline}"</span>
                  </div>
                  <div>
                    <span className="font-semibold text-navy">Operating Status: </span>
                    <span className="text-emerald-700 font-medium">Active Public Service</span>
                  </div>
                  <div>
                    <span className="font-semibold text-navy">Direct Consultation: </span>
                    <span>Available via online inquiry form & WhatsApp</span>
                  </div>
                  {facebookUrl && (
                    <div>
                      <span className="font-semibold text-navy">Verified Channel: </span>
                      <a
                        href={facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-navy underline hover:text-gold"
                      >
                        Official Facebook Page
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="About BZ Education"
                title="Dedicated Academic Guidance Built on Integrity"
                description={`${config.name} is an educational support and academic advisory service founded to assist learners in navigating selective admissions, assignment preparation, and assessment arrangements with confidence.`}
              />

              <div className="mt-6 space-y-4 text-charcoal">
                <p className="type-body">
                  We believe educational advancement requires both strategic clarity and thoughtful individual attention. Whether assisting an applicant with university entry criteria or helping a student structure critical academic assignments, our guidance emphasizes genuine understanding and disciplined preparation.
                </p>
                <p className="type-body text-muted text-sm">
                  <em>Note: Physical office address and direct telephone lines will be updated upon final client confirmation. Current consultations are arranged directly through our official inquiry portal.</em>
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/about" variant="primary" iconRight={ArrowRight}>
                  Read More About Us
                </Button>
                <Button to="/contact" variant="ghost">
                  Inquire Directly
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. OUR SERVICES */}
      <section id="services" className="section-spacer border-t border-line" aria-labelledby="services-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Our Educational Services"
            title="Comprehensive Support Throughout Your Studies"
            description="Explore our five core areas of educational assistance designed to support candidates at every stage of their academic journey."
            action={
              <Button to="/services" variant="ghost">
                View Full Services Page
              </Button>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {verifiedServices.map((service) => (
              <article key={service.id} className="surface-card p-6 md:p-8">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-heading text-sm font-bold tracking-widest text-gold uppercase">
                    {service.index}
                  </span>
                  <span className="service-card-tag">{service.tag}</span>
                </div>

                <h3 className="type-title mt-4 text-navy">{service.title}</h3>
                <p className="type-body mt-3 text-charcoal text-sm leading-relaxed">
                  {service.summary}
                </p>

                <div className="mt-6 border-t border-line pt-4">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}

            {/* Quick Consultation Request Card */}
            <article className="surface-card flex flex-col justify-between border-navy bg-navy p-6 text-ivory md:p-8">
              <div>
                <span className="font-heading text-xs font-semibold tracking-widest text-gold uppercase">
                  Advisory Desk
                </span>
                <h3 className="type-title mt-3 text-ivory">Have a Specific Request?</h3>
                <p className="mt-3 text-sm text-ivory/80 leading-relaxed">
                  Our advisers evaluate individual student requirements to recommend the most suitable assistance pathway.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-ivory/20">
                <Button to="/contact" variant="accent" size="sm" iconRight={ArrowRight} fullWidth>
                  Submit Inquiry
                </Button>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="section-spacer border-t border-line bg-white" aria-labelledby="how-it-works-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Simple & Transparent"
            title="How It Works"
            description="A clear, three-step collaborative process to help you get started with BZ Education."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {howItWorksSteps.map((step) => (
              <div key={step.step} className="relative flex flex-col items-center text-center p-6 border border-line bg-ivory shadow-rest">
                <div className="flex size-14 items-center justify-center rounded-sm bg-navy text-gold font-heading text-lg font-bold">
                  {step.step}
                </div>
                <h3 className="type-title mt-5 text-navy">{step.title}</h3>
                <div className="my-3 h-0.5 w-12 bg-gold" />
                <p className="type-body text-sm text-charcoal leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button to="/contact" variant="primary" size="md" iconRight={ArrowRight}>
              Begin Your Request
            </Button>
          </div>
        </Container>
      </section>

      {/* 6. FEATURED WORKSHOPS */}
      <section className="section-spacer border-t border-line" aria-labelledby="workshops-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Interactive Academic Sessions"
            title="Featured Workshops"
            description="Published skills workshops and admissions forums currently scheduled at BZ Education."
            action={
              <Button to="/workshops" variant="ghost">
                View All Workshops
              </Button>
            }
          />

          {activeWorkshops.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {activeWorkshops.map((ws) => (
                <div key={ws.id} className="surface-card p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                    <span className="service-card-tag">{ws.format}</span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
                      <Calendar className="size-3.5 text-gold" aria-hidden="true" />
                      <span>{ws.date}</span>
                    </span>
                  </div>

                  <h3 className="type-title mt-4 text-navy">{ws.title}</h3>
                  <p className="type-body mt-3 text-sm text-charcoal">{ws.description}</p>

                  <div className="mt-5 space-y-1.5 border-t border-line pt-3 text-xs text-muted">
                    <div className="flex items-center gap-2">
                      <Clock className="size-3.5 text-gold shrink-0" aria-hidden="true" />
                      <span>{ws.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="size-3.5 text-gold shrink-0" aria-hidden="true" />
                      <span>{ws.location}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-2 flex flex-wrap items-center gap-3">
                    <Button to={`/workshops/${ws.id}`} variant="primary" size="sm" iconRight={ArrowRight}>
                      View Workshop & Register
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-line bg-white p-10 text-center shadow-rest">
              <BookOpen className="mx-auto size-10 text-gold opacity-80" aria-hidden="true" />
              <h3 className="type-title mt-3 text-navy">No Published Workshops Available</h3>
              <p className="type-body mx-auto mt-2 max-w-md text-sm text-charcoal">
                Public workshops are scheduled periodically. Upcoming dates will be listed here as soon as registrations open.
              </p>
              <div className="mt-5">
                <Button to="/contact" variant="secondary" size="sm">
                  Inquire for Custom Sessions
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 7. LATEST ANNOUNCEMENTS */}
      <section className="section-spacer border-t border-line bg-white" aria-labelledby="announcements-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Bulletins & Notices"
            title="Latest Announcements"
            description="Published updates regarding our admissions consultation availability and operational schedules."
            action={
              <Button to="/announcements" variant="ghost">
                View All Announcements
              </Button>
            }
          />

          {activeAnnouncements.length > 0 ? (
            <div className="grid-duo mt-10">
              {activeAnnouncements.map((ann) => (
                <AnnouncementCard
                  key={ann.id}
                  tag={ann.tag}
                  date={ann.date}
                  title={ann.title}
                  summary={ann.summary}
                  actionLabel="Read Full Notice"
                  to={`/announcements/${ann.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-line bg-white p-10 text-center shadow-rest">
              <Bell className="mx-auto size-10 text-gold opacity-80" aria-hidden="true" />
              <h3 className="type-title mt-3 text-navy">No Published Announcements</h3>
              <p className="type-body mx-auto mt-2 max-w-md text-sm text-charcoal">
                All services are proceeding under standard advisory hours. New announcements will be posted here.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* 8. WHY CHOOSE US */}
      <section className="section-spacer border-t border-line" aria-labelledby="why-choose-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Our Commitment"
            title="Why Choose BZ Education"
            description="Our service philosophy is based on verified standards, factual guidance, and respect for every learner's individual trajectory."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="surface-card p-6">
              <div className="flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                <HeartHandshake className="size-6" aria-hidden="true" />
              </div>
              <h3 className="type-title mt-4 text-navy">Personalized Student Focus</h3>
              <p className="type-small mt-2 text-charcoal">
                We take time to understand each student's current academic position, strengths, and goals rather than providing rigid templates.
              </p>
            </div>

            <div className="surface-card p-6">
              <div className="flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                <Layers className="size-6" aria-hidden="true" />
              </div>
              <h3 className="type-title mt-4 text-navy">Integrated Service Range</h3>
              <p className="type-small mt-2 text-charcoal">
                From initial application assistance to assignment structure, exam arrangements, and workshops, our support covers all key study areas.
              </p>
            </div>

            <div className="surface-card p-6">
              <div className="flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                <Shield className="size-6" aria-hidden="true" />
              </div>
              <h3 className="type-title mt-4 text-navy">Ethical Academic Integrity</h3>
              <p className="type-small mt-2 text-charcoal">
                We believe in genuine academic skill development, realistic expectations, and transparent communication without unfounded claims.
              </p>
            </div>

            <div className="surface-card p-6">
              <div className="flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                <MessageSquare className="size-6" aria-hidden="true" />
              </div>
              <h3 className="type-title mt-4 text-navy">Accessible Communication</h3>
              <p className="type-small mt-2 text-charcoal">
                Direct inquiry submission via verified forms and responsive consultation booking to keep your educational progress on track.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. JOIN OUR WHATSAPP COMMUNITY SECTION */}
      {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
        <section className="section-spacer border-t border-line bg-surface/50" aria-labelledby="community-heading">
          <Container width="wide">
            <div className="border border-line bg-white p-8 shadow-rest md:p-12 lg:p-16">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3.5 py-1 text-xs font-semibold text-navy">
                    <WhatsAppCommunityIcon className="size-4 text-[#25D366]" />
                    <span>Official BZ Education Student Network</span>
                  </div>

                  <h2 id="community-heading" className="type-headline text-navy font-bold font-heading">
                    Join Our WhatsApp Community
                  </h2>

                  <p className="type-body text-charcoal text-base leading-relaxed">
                    Connect directly with fellow students, receive timely academic deadline bulletins, get priority access to virtual workshops, and stay updated with official announcements.
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-charcoal">
                    <div className="flex items-start gap-2.5 p-3 rounded-xs border border-line bg-surface/40">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-navy font-bold text-[10px]">
                        ✓
                      </span>
                      <span>Instant workshop announcements & interactive classroom links</span>
                    </div>

                    <div className="flex items-start gap-2.5 p-3 rounded-xs border border-line bg-surface/40">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-navy font-bold text-[10px]">
                        ✓
                      </span>
                      <span>Admissions prerequisite updates and candidate advisory reminders</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <a
                      href={whatsappCommunityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-[#25D366] bg-[#25D366] px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white shadow-md hover:bg-[#1EBE5D] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                    >
                      <WhatsAppCommunityIcon className="size-4" />
                      <span>Join WhatsApp Community</span>
                      <ExternalLink className="size-3.5 opacity-80" />
                    </a>

                    {isWhatsAppContactEnabled && whatsappChatUrl && (
                      <a
                        href={whatsappChatUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-sm border border-navy/20 bg-ivory px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-navy hover:bg-gold/15 hover:border-gold transition-colors"
                      >
                        <WhatsAppIcon className="size-4 text-[#25D366]" />
                        <span>Chat ({whatsappDisplayNumber})</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="border border-line bg-navy p-8 text-ivory shadow-raise space-y-4">
                    <span className="type-eyebrow text-gold">Direct Channel</span>
                    <h3 className="font-heading text-xl font-bold text-ivory">
                      Advisory & Student Community Guidelines
                    </h3>
                    <p className="text-xs text-ivory/80 leading-relaxed">
                      Our official WhatsApp community is moderated according to strict academic standards. Respectful collaboration, timely verified updates, and genuine academic support are upheld at all times.
                    </p>
                    <div className="border-t border-ivory/15 pt-4 space-y-2 text-xs text-ivory/70">
                      <p>• Verified Link: <code>chat.whatsapp.com/B4mM51...</code></p>
                      <p>• Verified Direct Line: <code>{whatsappDisplayNumber}</code></p>
                      <p>• Zero spam policy: Academic notices only</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* 10. CTA SECTION */}
      <section className="section-spacer border-t border-line bg-navy text-ivory" aria-labelledby="cta-heading">
        <Container width="narrow">
          <div className="text-center">
            <span className="type-eyebrow text-gold">Begin Today</span>
            <h2 id="cta-heading" className="type-headline mt-4 text-ivory">
              Ready to Take Your Next Step?
            </h2>
            <div className="mx-auto my-6 h-0.5 w-20 bg-gold" />
            <p className="type-body mx-auto text-ivory/85 text-lg leading-relaxed">
              Contact our advisory desk today to discuss your educational goals, explore suitable services, and receive personalized guidance.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/contact" variant="accent" size="lg" iconRight={ArrowRight}>
                Contact Us
              </Button>
              <Button to="/services" variant="outline-white" size="lg">
                Explore Services
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
