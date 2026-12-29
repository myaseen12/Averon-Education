import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Clock,
  FileCheck,
  GraduationCap,
  Scale,
  ShieldAlert,
} from 'lucide-react'
import { Badge, Button, Container } from '../components/ui'
import PageHero from '../components/ui/PageHero'
import { useSiteConfig } from '../context/useSiteConfig'
import { usePageMeta } from '../lib/usePageMeta'

export default function TermsPage() {
  const { config, whatsappChatUrl, isWhatsAppContactEnabled } = useSiteConfig()

  usePageMeta(
    `Terms & Conditions | ${config.name} — ${config.tagline}`,
    'Terms and conditions governing academic advisory, admissions support, tutoring, and logistical examination coordination at BZ Education.'
  )

  return (
    <div>
      <PageHero
        eyebrow="Legal &amp; Advisory Framework"
        title="Terms &amp;"
        highlight="Conditions."
        description={`Terms governing educational guidance, admissions mentorship, assignment learning support, and examination coordination at ${config.name}.`}
      >
        <div className="inline-flex items-center gap-2 text-xs text-[#F3F5F4] pt-1">
          <Clock className="size-3.5 text-[#FFC83D]" aria-hidden="true" />
          <span>Effective Date: November 2026</span>
        </div>
      </PageHero>

      <section className="section-spacer">
        <Container width="wide">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs text-[var(--text-muted-ui)]">
              <li>
                <Link to="/" className="hover:text-[var(--text-heading)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />
              </li>
              <li>
                <span className="font-semibold text-[var(--text-heading)]" aria-current="page">
                  Terms &amp; Conditions
                </span>
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              {[
                {
                  icon: Building2,
                  title: '1. Educational Advisory Scope & Independence',
                  body: `${config.name} operates as an independent educational consultancy and academic advisory service. We are not a degree-awarding university, accredited institution, or official examination board. Admissions decisions and official grades remain exclusively with the respective institutions.`,
                },
                {
                  icon: GraduationCap,
                  title: '2. Academic Integrity & Student Authorship',
                  body: `${config.name} is strictly committed to academic honesty. Assignment support comprises concept explanation, structural outline reviews, proofreading for clarity, and referencing guidance. We do not write, ghostwrite, or complete assessed work on behalf of students.`,
                },
                {
                  icon: FileCheck,
                  title: '3. Examination Arrangements & Logistics',
                  body: `Where students request examination coordination guidance, ${config.name} acts solely as a logistical and informational facilitator. Candidates remain responsible for meeting official registration deadlines, center rules, and requirements set by their examining authority.`,
                },
                {
                  icon: ShieldAlert,
                  title: '4. Accuracy of Submitted Records',
                  body: `Candidates confirm that all academic credentials, transcripts, and inquiry information submitted through our portal are accurate and authentic. ${config.name} reserves the right to decline advisory support where forged or plagiarized records are identified.`,
                },
                {
                  icon: Scale,
                  title: '5. Limitation of Liability',
                  body: `While ${config.name} applies professional care in every consultation, university admission and assessment outcomes depend on competitive institutional criteria beyond our control. No guarantee of acceptance or specific grades is expressed or implied.`,
                },
              ].map((sec) => {
                const Icon = sec.icon
                return (
                  <section key={sec.title} className="ui-panel p-7 sm:p-8 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h2 className="type-title">{sec.title}</h2>
                    </div>
                    <p className="type-body text-[var(--text-body)]">{sec.body}</p>
                  </section>
                )
              })}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="ui-panel p-6 space-y-4">
                <Badge variant="yellow">Advisory Desk</Badge>
                <h3 className="type-title">Questions on Scope?</h3>
                <p className="type-small">
                  Our advisers can clarify our mentoring boundaries, tutoring ethics, and scheduling support before you begin.
                </p>
                <div className="space-y-2.5 pt-1">
                  <Button to="/contact" variant="primary" size="sm" iconRight={ArrowRight} fullWidth>
                    Submit Inquiry
                  </Button>
                  {isWhatsAppContactEnabled && whatsappChatUrl && (
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-secondary w-full"
                    >
                      Direct WhatsApp Chat
                    </a>
                  )}
                </div>
              </div>

              <div className="ui-card-soft p-6 space-y-3 text-xs">
                <span className="font-heading font-bold uppercase tracking-wider text-[var(--text-heading)] block">
                  Related Documentation
                </span>
                <ul className="space-y-2">
                  <li>
                    <Link to="/privacy" className="font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline">
                      Privacy Policy &amp; Data Security
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline">
                      About BZ Education
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
