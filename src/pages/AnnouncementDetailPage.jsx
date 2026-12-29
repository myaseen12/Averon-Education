import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Bell, Calendar, ShieldCheck } from 'lucide-react'
import { Badge, Button, Container } from '../components/ui'
import PageHero from '../components/ui/PageHero'
import { useSiteConfig } from '../context/useSiteConfig'
import { publishedAnnouncements } from '../lib/data'
import { fetchPublishedAnnouncementById } from '../lib/supabaseService'
import { usePageMeta } from '../lib/usePageMeta'

export default function AnnouncementDetailPage() {
  const { id } = useParams()
  const { config } = useSiteConfig()

  const initialLocal = publishedAnnouncements.find(
    (a) => (a.id === id || a.slug === id) && a.isPublished
  )
  const [announcement, setAnnouncement] = useState(initialLocal || null)
  const [isLoading, setIsLoading] = useState(!initialLocal)

  usePageMeta(
    announcement
      ? `${announcement.title} | ${config.name}`
      : isLoading
      ? `Loading Bulletin | ${config.name}`
      : `Notice Not Found | ${config.name}`,
    announcement?.summary || 'Official educational notice from BZ Education.'
  )

  useEffect(() => {
    let isMounted = true
    async function loadAnnouncement() {
      const res = await fetchPublishedAnnouncementById(id)
      if (isMounted) {
        if (res.data && res.data.isPublished) {
          setAnnouncement(res.data)
        }
        setIsLoading(false)
      }
    }
    loadAnnouncement()
    return () => {
      isMounted = false
    }
  }, [id])

  if (isLoading) {
    return (
      <div className="section-spacer py-24 text-center">
        <Container width="narrow">
          <div className="flex flex-col items-center gap-3">
            <div className="size-9 animate-spin rounded-full border-2 border-[var(--color-blue)] border-t-transparent" />
            <p className="text-sm font-semibold text-[var(--text-heading)]">
              Loading institutional notice...
            </p>
          </div>
        </Container>
      </div>
    )
  }

  if (!announcement || !announcement.isPublished) {
    return (
      <div className="section-spacer">
        <Container width="narrow">
          <div className="ui-panel p-12 text-center space-y-5">
            <Bell className="mx-auto size-12 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
            <h1 className="type-headline">Notice Not Found or Unpublished</h1>
            <p className="type-body mx-auto max-w-md text-sm">
              The requested bulletin could not be located or has expired.
            </p>
            <div>
              <Button to="/announcements" variant="primary" icon={ArrowLeft}>
                Return to All Announcements
              </Button>
            </div>
          </div>
        </Container>
      </div>
    )
  }

  const paragraphs = announcement.content
    ? announcement.content.split('\n\n')
    : [announcement.summary]

  return (
    <div>
      <PageHero
        eyebrow={`${announcement.tag || 'Notice'} · ${announcement.category || 'Bulletin'}`}
        title={announcement.title}
        description={announcement.summary}
      >
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#F3F5F4] pt-1">
          <Calendar className="size-4 text-[#FFC83D]" aria-hidden="true" />
          <span>Published: {announcement.date}</span>
        </div>
      </PageHero>

      <section className="section-spacer">
        <Container width="narrow">
          <div className="mb-8">
            <Link
              to="/announcements"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Back to All Announcements</span>
            </Link>
          </div>

          <article className="ui-panel p-7 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-5">
              <Badge variant="yellow">{announcement.tag || 'Notice'}</Badge>
              <Badge variant="soft">{announcement.category}</Badge>
            </div>

            {paragraphs.map((paragraph, idx) => {
              if (paragraph.startsWith('•')) {
                const bullets = paragraph.split('\n')
                return (
                  <ul
                    key={idx}
                    className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] p-5 text-sm"
                  >
                    {bullets.map((b, bIdx) => (
                      <li key={bIdx} className="font-semibold text-[var(--text-heading)] flex items-start gap-2">
                        <span className="text-[var(--color-blue)] dark:text-[var(--color-yellow)]">•</span>
                        <span>{b.replace('•', '').trim()}</span>
                      </li>
                    ))}
                  </ul>
                )
              }
              return (
                <p key={idx} className="type-body text-[var(--text-body)]">
                  {paragraph}
                </p>
              )
            })}

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] p-5 flex items-start gap-3">
              <ShieldCheck className="size-5 text-[var(--color-blue)] dark:text-[var(--color-yellow)] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold text-[var(--text-heading)]">Official Institutional Notice</p>
                <p className="mt-1 text-[var(--text-muted-ui)]">
                  Issued by {config.name} Advisory Desk. Contact our team directly for follow-up guidance regarding this notice.
                </p>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-6 flex flex-wrap items-center justify-between gap-4">
              <Button to="/announcements" variant="secondary" icon={ArrowLeft}>
                All Announcements
              </Button>
              <Button to="/contact" variant="primary" iconRight={ArrowRight}>
                Inquire About This Notice
              </Button>
            </div>
          </article>
        </Container>
      </section>
    </div>
  )
}
