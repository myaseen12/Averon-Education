import { useEffect } from 'react'
import {
  ArrowRight,
  Shield,
  Target,
  Eye,
  HeartHandshake,
  Layers,
  MessageSquare,
  Clock,
  MapPin,
  Mail,
  ExternalLink,
} from 'lucide-react'
import { Container, Button, SectionHeading, MediaFrame } from '../components/ui'
import { site } from '../lib/site'

export default function AboutPage() {
  useEffect(() => {
    document.title = `About Us | ${site.name}`
  }, [])

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="section-spacer pt-12 md:pt-20 border-b border-line bg-white" aria-labelledby="about-hero">
        <Container width="wide">
          <div className="max-w-3xl">
            <div className="rise-in">
              <span className="type-eyebrow">About BZ Education</span>
            </div>

            <h1
              id="about-hero"
              className="rise-in type-display mt-6 font-heading font-bold text-navy"
            >
              Dedicated Academic Guidance Built on Clarity and Integrity.
            </h1>

            <div className="rise-in mt-6 h-0.5 w-24 bg-gold" />

            <p className="rise-in type-body mt-6 text-lg leading-relaxed text-charcoal">
              {site.name} provides students with personalized educational support, admission-related guidance, assignment assistance, examination coordination, and academic workshops designed to help them move forward.
            </p>

            <div className="rise-in mt-10 flex flex-wrap items-center gap-4">
              <Button to="/services" variant="primary" size="lg" iconRight={ArrowRight}>
                Explore Our Services
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Contact Advisory Desk
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. ORGANIZATION INTRODUCTION & PROFESSIONAL IMAGE LAYOUT */}
      <section className="section-spacer" aria-labelledby="intro-heading">
        <Container width="wide">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Organization Overview"
                title="A Structured Approach to Academic Growth"
                description={`At ${site.name}, we believe that every student's educational trajectory benefits from deliberate planning, transparent advice, and dependable guidance.`}
              />

              <div className="mt-6 space-y-4 text-charcoal">
                <p className="type-body leading-relaxed">
                  Established with the core mission to support learners at every stage of their studies, {site.name} assists students in preparing for university admissions, mastering complex assignment structures, coordinating examination schedules, and attending interactive skills workshops.
                </p>
                <p className="type-body leading-relaxed">
                  We maintain strict adherence to ethical guidance. Our advisers do not write assignments on behalf of students or claim official examination-awarding status. Instead, we offer the tutoring, feedback, structural review, and administrative coordination that enable candidates to succeed on their own scholarly merits.
                </p>
              </div>

              <div className="mt-8 border-l-2 border-gold pl-4 text-sm text-charcoal/90 italic">
                "{site.tagline}"
              </div>
            </div>

            {/* Professional Image Layout */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="overflow-hidden border border-line bg-white p-2 shadow-rest">
                  <MediaFrame
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                    alt="Students reviewing coursework together in quiet study"
                    aspectRatio="portrait"
                    fallbackText="BZ Education Collaboration"
                  />
                  <p className="mt-2 text-center text-xs text-muted">Focused Academic Collaboration</p>
                </div>
                <div className="overflow-hidden border border-line bg-white p-2 shadow-rest sm:translate-y-6">
                  <MediaFrame
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
                    alt="Academic library and quiet study tables"
                    aspectRatio="portrait"
                    fallbackText="BZ Education Academic Heritage"
                  />
                  <p className="mt-2 text-center text-xs text-muted">Dedicated Study Environments</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. MISSION AND VISION */}
      <section className="section-spacer border-t border-line bg-white" aria-labelledby="mission-vision-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Purpose & Direction"
            title="Our Mission and Vision"
            description="The guiding principles shaping every consultation, workshop, and support service at BZ Education."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Mission */}
            <div className="surface-card p-8 md:p-10 border-t-4 border-t-navy">
              <div className="flex size-14 items-center justify-center rounded-sm bg-navy text-gold">
                <Target className="size-7" aria-hidden="true" />
              </div>
              <h3 className="type-headline mt-6 text-navy">Our Mission</h3>
              <div className="my-4 h-0.5 w-16 bg-gold" />
              <p className="type-body text-charcoal leading-relaxed">
                To empower learners with structured, ethical, and accessible educational support. We provide individualized admission guidance, assignment tutoring, assessment coordination, and interactive workshops that equip students with the skills and confidence necessary to achieve their academic objectives.
              </p>
            </div>

            {/* Vision */}
            <div className="surface-card p-8 md:p-10 border-t-4 border-t-gold">
              <div className="flex size-14 items-center justify-center rounded-sm bg-navy text-gold">
                <Eye className="size-7" aria-hidden="true" />
              </div>
              <h3 className="type-headline mt-6 text-navy">Our Vision</h3>
              <div className="my-4 h-0.5 w-16 bg-gold" />
              <p className="type-body text-charcoal leading-relaxed">
                To stand as a recognized benchmark of integrity and reliability in student advisory services. We envision an educational landscape where every student can access transparent, realistic, and dedicated guidance to unlock their full potential and move forward along their chosen pathway.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. CORE VALUES */}
      <section className="section-spacer border-t border-line" aria-labelledby="core-values-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Guiding Standards"
            title="Our Core Values"
            description="Four fundamental commitments that define our student interactions, educational methodologies, and professional conduct."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="surface-card p-6 md:p-8">
              <div className="flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                <Shield className="size-6" aria-hidden="true" />
              </div>
              <h3 className="type-title mt-5 text-navy">Academic Integrity</h3>
              <p className="type-small mt-3 text-charcoal leading-relaxed">
                We believe in genuine learning, student authorship, and honest guidance. We strictly uphold academic ethics across all tutoring and proofreading services.
              </p>
            </div>

            <div className="surface-card p-6 md:p-8">
              <div className="flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                <HeartHandshake className="size-6" aria-hidden="true" />
              </div>
              <h3 className="type-title mt-5 text-navy">Student-Centered Focus</h3>
              <p className="type-small mt-3 text-charcoal leading-relaxed">
                Every candidate is an individual with distinct goals and circumstances. We listen attentively and craft bespoke recommendations for each learner.
              </p>
            </div>

            <div className="surface-card p-6 md:p-8">
              <div className="flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                <Layers className="size-6" aria-hidden="true" />
              </div>
              <h3 className="type-title mt-5 text-navy">Clarity & Transparency</h3>
              <p className="type-small mt-3 text-charcoal leading-relaxed">
                We state our service scope clearly, set realistic expectations, and avoid exaggerated promises or unsubstantiated marketing statistics.
              </p>
            </div>

            <div className="surface-card p-6 md:p-8">
              <div className="flex size-12 items-center justify-center rounded-sm bg-navy text-gold">
                <MessageSquare className="size-6" aria-hidden="true" />
              </div>
              <h3 className="type-title mt-5 text-navy">Responsive Guidance</h3>
              <p className="type-small mt-3 text-charcoal leading-relaxed">
                Clear communication and prompt response times ensure students receive the guidance they need before critical deadlines and examinations.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. VERIFIED CLIENT INFORMATION & EDITABLE PLACEHOLDERS */}
      <section className="section-spacer border-t border-line bg-white" aria-labelledby="verified-info-heading">
        <Container width="wide">
          <SectionHeading
            eyebrow="Transparency & Profile"
            title="Verified Business Information"
            description="All information published below is verified from confirmed client details. Unconfirmed parameters remain clearly labeled as editable placeholders."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="border border-line bg-ivory p-6 shadow-rest">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Legal Brand Name</span>
              <p className="mt-2 font-heading text-xl font-bold text-navy">{site.name}</p>
              <p className="mt-2 text-xs text-charcoal">Official educational guidance and academic advisory service.</p>
            </div>

            <div className="border border-line bg-ivory p-6 shadow-rest">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Official Tagline</span>
              <p className="mt-2 font-heading text-xl font-bold text-navy">"{site.tagline}"</p>
              <p className="mt-2 text-xs text-charcoal">Guiding students along clear, ethical pathways to achievement.</p>
            </div>

            <div className="border border-line bg-ivory p-6 shadow-rest">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Verified Social Channel</span>
              <p className="mt-2 font-heading text-base font-semibold text-navy">
                <a
                  href={site.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline hover:text-gold"
                >
                  <span>Official Facebook Channel</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </p>
              <p className="mt-2 text-xs text-charcoal">Confirmed public channel for community updates.</p>
            </div>

            <div className="border border-line bg-ivory p-6 shadow-rest">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                <Clock className="size-3.5 text-gold" aria-hidden="true" />
                <span>Operating Hours</span>
              </span>
              <p className="mt-2 font-heading text-base font-semibold text-navy">{site.officeHours}</p>
              <p className="mt-2 text-xs text-charcoal">Standard advisory schedule for consultation appointments.</p>
            </div>

            <div className="border border-line bg-ivory p-6 shadow-rest">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                <MapPin className="size-3.5 text-gold" aria-hidden="true" />
                <span>Physical Office Location</span>
              </span>
              <p className="mt-2 text-sm font-medium text-navy">
                {site.address || '[Physical office address pending client confirmation]'}
              </p>
              <p className="mt-2 text-xs text-muted">Editable placeholder: to be updated upon client verification.</p>
            </div>

            <div className="border border-line bg-ivory p-6 shadow-rest">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                <Mail className="size-3.5 text-gold" aria-hidden="true" />
                <span>Direct Contact Lines</span>
              </span>
              <p className="mt-2 text-sm font-medium text-navy">
                {site.email || site.phone || '[Telephone & email pending client confirmation]'}
              </p>
              <p className="mt-2 text-xs text-muted">Current inquiries are managed through our online contact form.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. CONTACT CTA */}
      <section className="section-spacer border-t border-line bg-navy text-ivory" aria-labelledby="about-cta-heading">
        <Container width="narrow">
          <div className="text-center">
            <span className="type-eyebrow text-gold">Start Your Conversation</span>
            <h2 id="about-cta-heading" className="type-headline mt-4 text-ivory">
              Ready to Discuss Your Educational Goals?
            </h2>
            <div className="mx-auto my-6 h-0.5 w-20 bg-gold" />
            <p className="type-body mx-auto text-ivory/85 text-lg leading-relaxed">
              Connect with our advisory desk today. We will listen to your requirements and help you determine the most effective support pathway.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/contact" variant="accent" size="lg" iconRight={ArrowRight}>
                Contact Advisory Desk
              </Button>
              <Button to="/services" variant="outline-white" size="lg">
                View All Services
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
