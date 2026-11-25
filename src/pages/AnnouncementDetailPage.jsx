import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { Container, Button, SectionHeading } from '../components/ui'
import { site } from '../lib/site'
import { publishedAnnouncements } from '../lib/data'
import { fetchPublishedAnnouncementById } from '../lib/supabaseService'

export default function AnnouncementDetailPage() {
  const { id } = useParams()
  const initialLocal = publishedAnnouncements.find(
    (a) => (a.id === id || a.slug === id) && a.isPublished
  )
  const [announcement, setAnnouncement] = useState(initialLocal || null)
  const [isLoading, setIsLoading] = useState(!initialLocal)
  const [isRemoteData, setIsRemoteData] = useState(false)

  useEffect(() => {
    let isMounted = true
    async function loadAnnouncement() {
      const res = await fetchPublishedAnnouncementById(id)
      if (isMounted) {
        if (res.data) {
          setAnnouncement(res.data)
          setIsRemoteData(res.isRemote)
        }
        setIsLoading(false)
      }
    }
    loadAnnouncement()
    return () => {
      isMounted = false
    }
  }, [id])

  useEffect(() => {
    if (announcement) {
      document.title = `${announcement.title} | ${site.name}`
    } else if (!isLoading) {
      document.title = `Announcement Not Found | ${site.name}`
    }
  }, [announcement, isLoading])

  if (isLoading) {
    return (
      <div className="section-spacer py-24 text-center">
        <Container width="narrow">
          <div className="flex flex-col items-center gap-3">
            <div className="size-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
            <p className="text-xs font-semibold text-navy">Loading Institutional Notice...</p>
          </div>
        </Container>
      </div>
    )
  }

  if (!announcement) {
    return (
      <div className="section-spacer">
        <Container width="narrow">
          <SectionHeading
            eyebrow="404 Error"
            title="Notice Not Found"
            description="The requested announcement could not be located. It may have expired or is not published."
            size="display"
          />
          <div className="mt-8">
            <Button to="/announcements" variant="primary" icon={ArrowLeft}>
              Return to All Announcements
            </Button>
          </div>
        </Container>
      </div>
    )
  }

  return (
    <div className="section-spacer">
      <Container width="narrow">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            to="/announcements"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to All Announcements</span>
          </Link>
        </div>

        {/* Live Data / Development Preview Notice */}
        <div className="mb-8 flex items-center gap-2 text-xs font-medium text-muted border-l-2 border-gold pl-3">
          <Info className="size-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>
            {isRemoteData
              ? 'Live Database: Bulletin details served directly from your Supabase cluster.'
              : 'Development Preview: Official staging bulletin pending client publication.'}
          </span>
        </div>

        {/* Article Header */}
        <header className="border-b border-line pb-8">
          <div className="flex items-center gap-3">
            <span className="service-card-tag">{announcement.tag}</span>
            <span className="flex items-center gap-1.5 text-xs text-muted font-medium">
              <Calendar className="size-3.5 text-gold" aria-hidden="true" />
              <span>Published: {announcement.date}</span>
            </span>
          </div>

          <h1 className="type-headline mt-4 font-heading font-bold text-navy">
            {announcement.title}
          </h1>

          <p className="type-body mt-4 text-base font-medium text-charcoal leading-relaxed">
            {announcement.summary}
          </p>
        </header>

        {/* Article Body */}
        <article className="mt-8 space-y-6 text-charcoal leading-relaxed whitespace-pre-line text-sm md:text-base border-b border-line pb-12">
          {announcement.content}
        </article>

        {/* Inquiries / Next Step CTA */}
        <div className="mt-12 surface-card p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <span className="type-eyebrow">Have Questions?</span>
              <h3 className="type-title mt-2 text-navy">Inquire Regarding This Notice</h3>
              <p className="type-small mt-1 text-charcoal">
                Our advisory desk can clarify admissions criteria, timetables, and support availability.
              </p>
            </div>
            <Button to="/contact" variant="primary" iconRight={ArrowRight}>
              Contact Advisory Desk
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
