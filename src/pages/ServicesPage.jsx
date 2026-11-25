import { useEffect } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  BookOpenCheck,
  CalendarCheck,
  Users,
  HeartHandshake,
} from 'lucide-react'
import { Container, Button, MediaFrame } from '../components/ui'
import { WhatsAppIcon } from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { verifiedServices } from '../lib/data'

export default function ServicesPage() {
  const { config, whatsappChatUrl, isWhatsAppContactEnabled } = useSiteConfig()

  useEffect(() => {
    document.title = `Our Services | ${config.name}`
  }, [config.name])

  const serviceIconMap = {
    'admission-assistance': GraduationCap,
    'assignment-support': BookOpenCheck,
    'examination-arrangements': CalendarCheck,
    'workshops-events': Users,
    'student-support': HeartHandshake,
  }

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="section-spacer pt-12 md:pt-20 border-b border-line bg-white" aria-labelledby="services-hero">
        <Container width="wide">
          <div className="max-w-3xl">
            <div className="rise-in">
              <span className="type-eyebrow">Academic Advisory Services</span>
            </div>

            <h1
              id="services-hero"
              className="rise-in type-display mt-6 font-heading font-bold text-navy"
            >
              Educational Guidance and Student Support Programs.
            </h1>

            <div className="rise-in mt-6 h-0.5 w-24 bg-gold" />

            <p className="rise-in type-body mt-6 text-lg leading-relaxed text-charcoal">
              Explore our five dedicated areas of educational guidance. From university admissions and assignment tutoring to assessment scheduling coordination, workshops, and continuous student care.
            </p>

            <div className="rise-in mt-8 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Jump to Service:</span>
              {verifiedServices.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="rounded-sm border border-line bg-ivory px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-gold hover:text-gold"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 2. DETAILED SERVICES SECTIONS */}
      <section className="section-spacer" aria-labelledby="all-services-heading">
        <Container width="wide">
          <div className="space-y-20">
            {verifiedServices.map((service, index) => {
              const ServiceIcon = serviceIconMap[service.id] || GraduationCap
              const isEven = index % 2 === 1

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="surface-card scroll-mt-28 p-6 md:p-12"
                >
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    {/* Text Details Column */}
                    <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : ''}`}>
                      <div className="flex items-center gap-3">
                        <span className="font-heading text-sm font-bold tracking-widest text-gold uppercase">
                          {service.index}
                        </span>
                        <span className="service-card-tag">{service.tag}</span>
                      </div>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
                          <ServiceIcon className="size-5" aria-hidden="true" />
                        </div>
                        <h2 className="type-headline text-navy">{service.title}</h2>
                      </div>

                      <p className="type-body mt-4 font-medium text-navy leading-relaxed">
                        {service.summary}
                      </p>

                      <p className="type-body mt-3 text-sm text-charcoal leading-relaxed">
                        {service.fullDescription}
                      </p>

                      {/* What's Included */}
                      <div className="mt-6 border-t border-line pt-6">
                        <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                          What's Included:
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {service.included.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm text-charcoal">
                              <CheckCircle2 className="size-4 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Compliance Notice (for Examination Arrangements) */}
                      {service.complianceNote && (
                        <div className="mt-6 flex items-start gap-3 border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
                          <AlertCircle className="size-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                          <p className="leading-relaxed font-medium">
                            {service.complianceNote}
                          </p>
                        </div>
                      )}

                      {/* Action Trigger */}
                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Button
                          to={
                            ['admission-assistance', 'assignment-support', 'examination-arrangements'].includes(service.id)
                              ? `/services/${service.id}`
                              : service.id === 'workshops-events'
                              ? '/workshops'
                              : `/contact?service=${service.id}`
                          }
                          variant="primary"
                          iconRight={ArrowRight}
                        >
                          {['admission-assistance', 'assignment-support', 'examination-arrangements'].includes(service.id)
                            ? `Request ${service.title}`
                            : `Inquire About ${service.title}`}
                        </Button>
                        <a
                          href={`#${service.id}`}
                          className="text-xs font-medium text-muted hover:text-navy"
                        >
                          Permanent Anchor Link
                        </a>
                      </div>
                    </div>

                    {/* Image Column */}
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : ''}`}>
                      <div className="overflow-hidden border border-line bg-white p-2 shadow-rest">
                        <MediaFrame
                          src={service.imageSrc}
                          alt={service.imageAlt}
                          aspectRatio="landscape"
                          fallbackText={service.title}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </Container>
      </section>

      {/* 3. CALL TO ACTION BANNER */}
      <section className="section-spacer border-t border-line bg-navy text-ivory" aria-labelledby="services-cta-heading">
        <Container width="narrow">
          <div className="text-center">
            <span className="type-eyebrow text-gold">Get in Touch</span>
            <h2 id="services-cta-heading" className="type-headline mt-4 text-ivory">
              Need Assistance with One or More Services?
            </h2>
            <div className="mx-auto my-6 h-0.5 w-20 bg-gold" />
            <p className="type-body mx-auto text-ivory/85 text-lg leading-relaxed">
              Contact the {config.name} advisory desk today to discuss your academic requirements and request a personalized consultation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/contact" variant="accent" size="lg" iconRight={ArrowRight}>
                Contact Us Now
              </Button>
              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#25D366] bg-[#25D366]/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#25D366] transition-colors"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366] group-hover:text-white" />
                  <span>WhatsApp Advisory</span>
                </a>
              )}
              <Button to="/about" variant="outline-white" size="lg">
                About BZ Education
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
