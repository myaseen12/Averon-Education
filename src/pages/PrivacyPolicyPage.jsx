import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Lock,
  ShieldCheck,
} from 'lucide-react'
import { Badge, Button, Container } from '../components/ui'
import PageHero from '../components/ui/PageHero'
import { useSiteConfig } from '../context/useSiteConfig'
import { usePageMeta } from '../lib/usePageMeta'

export default function PrivacyPolicyPage() {
  const { config, whatsappChatUrl, isWhatsAppContactEnabled } = useSiteConfig()

  usePageMeta(
    `Privacy Policy | ${config.name} — ${config.tagline}`,
    'Read how BZ Education collects, protects, and responsibly processes inquiry data and academic documents.'
  )

  return (
    <div>
      <PageHero
        eyebrow="Legal &amp; Data Protection"
        title="Privacy"
        highlight="Policy."
        description={`How ${config.name} collects, secures, and processes personal details submitted through our consultation portals and official communication channels.`}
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
                  Privacy Policy
                </span>
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              {[
                {
                  icon: FileText,
                  title: '1. Information We Collect',
                  body: `When you submit an academic inquiry, admission request, workshop registration, or assignment learning support form through ${config.name}, we collect your name, telephone/WhatsApp number, email address, target qualification or subject area, and any files voluntarily uploaded for advisory review.`,
                },
                {
                  icon: Eye,
                  title: '2. How We Use Your Information',
                  body: `Submitted details are used strictly to evaluate your educational request, schedule consultations, coordinate workshops or examinations, and communicate advisory feedback. ${config.name} never sells, rents, or discloses candidate records to third-party advertisers.`,
                },
                {
                  icon: Lock,
                  title: '3. Data Security & Storage',
                  body: 'Inquiries are stored securely using protected database tables governed by strict Row Level Security (RLS) access rules and private storage buckets so only authorized advisory staff can inspect submitted student files.',
                },
                {
                  icon: ShieldCheck,
                  title: '4. Your Data Rights',
                  body: 'You may request access to, correction of, or deletion of your consultation records, or opt out of community notifications at any time by contacting our advisory desk.',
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
                <h3 className="type-title">Privacy Questions?</h3>
                <p className="type-small">
                  Contact us if you have questions regarding your consultation records or wish to request updates.
                </p>
                <div className="space-y-2.5 pt-1">
                  <Button to="/contact" variant="primary" size="sm" iconRight={ArrowRight} fullWidth>
                    Contact Advisory Desk
                  </Button>
                  {isWhatsAppContactEnabled && whatsappChatUrl && (
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-secondary w-full"
                    >
                      Direct WhatsApp Inquiry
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
                    <Link to="/terms" className="font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline">
                      Terms &amp; Conditions
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline">
                      Educational Services Scope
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
