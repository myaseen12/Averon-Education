import {
  ArrowLeft,
  Bell,
  BookOpen,
  Calendar,
  ExternalLink,
  Home,
  MessageSquare,
  Search,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Container } from '../components/ui'
import { WhatsAppIcon } from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { usePageMeta } from '../lib/usePageMeta'

const quickLinks = [
  {
    to: '/',
    title: 'Home',
    description: 'Explore BZ Education and interactive quick guidance.',
    icon: Home,
  },
  {
    to: '/services',
    title: 'Educational Services',
    description: 'Admissions support, assignment guidance, and exam coordination.',
    icon: BookOpen,
  },
  {
    to: '/workshops',
    title: 'Workshops & Events',
    description: 'Upcoming academic skill sessions and online registration.',
    icon: Calendar,
  },
  {
    to: '/announcements',
    title: 'Announcements',
    description: 'Official academic bulletins, schedule updates, and notices.',
    icon: Bell,
  },
  {
    to: '/contact',
    title: 'Contact Advisory Desk',
    description: 'Submit a consultation inquiry directly to our advisers.',
    icon: MessageSquare,
  },
]

export default function NotFoundPage() {
  const { config, whatsappChatUrl, isWhatsAppContactEnabled, whatsappDisplayNumber } =
    useSiteConfig()

  usePageMeta(
    `Page Not Found | ${config.name}`,
    'The requested BZ Education page could not be found. Browse our primary educational support sections or return home.'
  )

  return (
    <div className="section-spacer py-16 md:py-24 fade-in">
      <Container width="narrow">
        <div className="ui-panel p-8 sm:p-14 text-center space-y-6">
          <div className="flex items-center justify-center gap-2">
            <Badge variant="yellow" size="md">
              404 Error
            </Badge>
            <span className="text-xs font-semibold tracking-wider uppercase text-[var(--text-muted-ui)]">
              Page Not Found
            </span>
          </div>

          <div className="font-heading font-extrabold text-6xl md:text-8xl text-[var(--color-blue)]/20 dark:text-[var(--color-yellow)]/20 select-none tracking-tight">
            404
          </div>

          <h1 className="type-headline -mt-4">We couldn&apos;t locate that page</h1>

          <p className="type-body mx-auto max-w-xl text-sm sm:text-base">
            The link may have moved or been updated. Use one of the verified destinations below to continue exploring {config.name}.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button to="/" variant="primary" size="lg" icon={ArrowLeft}>
              Return to Homepage
            </Button>
            <Button to="/contact" variant="secondary" size="lg">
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
                <span>WhatsApp ({whatsappDisplayNumber})</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-center gap-2 pb-4 border-b border-[var(--border-subtle)]">
            <Search className="size-4 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--text-heading)]">
              Explore Primary Pages
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="surface-card no-lift flex flex-row items-start gap-3.5 p-5 hover:border-[var(--color-blue)]"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-blue-soft)] text-[var(--color-blue)] dark:text-[var(--color-yellow)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[var(--text-heading)]">
                      {link.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted-ui)] mt-1 leading-snug">
                      {link.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </Container>
    </div>
  )
}
