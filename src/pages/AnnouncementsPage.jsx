import { useEffect, useState } from 'react'
import { Archive, ArrowRight, Bell, Calendar, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Container } from '../components/ui'
import PageHero from '../components/ui/PageHero'
import { useSiteConfig } from '../context/useSiteConfig'
import { publishedAnnouncements } from '../lib/data'
import { fetchPublishedAnnouncements } from '../lib/supabaseService'
import { usePageMeta } from '../lib/usePageMeta'

export default function AnnouncementsPage() {
  const { config } = useSiteConfig()

  usePageMeta(
    `Announcements & Bulletins | ${config.name}`,
    'Official notices, term registration updates, workshop bulletins, and examination coordination announcements from BZ Education.'
  )

  const [activeTab, setActiveTab] = useState('active')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [announcements, setAnnouncements] = useState(
    publishedAnnouncements.filter((a) => a.isPublished)
  )
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    let isMounted = true
    async function loadAnnouncements() {
      setIsLoading(true)
      const res = await fetchPublishedAnnouncements()
      if (isMounted && res.data) {
        setAnnouncements(res.data)
      }
      if (isMounted) setIsLoading(false)
    }
    loadAnnouncements()
    return () => {
      isMounted = false
    }
  }, [])

  const categories = ['All', 'Admissions', 'Service Updates', 'Academic Notices']
  const publishedOnly = announcements.filter((ann) => ann.isPublished === true)

  const filteredAnnouncements = publishedOnly.filter((ann) => {
    const isArchived = ann.status === 'Archived' || ann.isArchived === true
    if (activeTab === 'active' && isArchived) return false
    if (activeTab === 'archived' && !isArchived) return false

    const matchesCategory =
      selectedCategory === 'All' || ann.category === selectedCategory

    const query = searchTerm.trim().toLowerCase()
    const matchesSearch =
      query === '' ||
      ann.title?.toLowerCase().includes(query) ||
      ann.summary?.toLowerCase().includes(query) ||
      ann.tag?.toLowerCase().includes(query) ||
      ann.content?.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  return (
    <div>
      {/* 1. NAVY HERO */}
      <PageHero
        eyebrow="Institutional Bulletins"
        title="Announcements, notices &amp;"
        highlight="service updates."
        description={`Official notices from ${config.name} covering term registrations, consultation schedules, and assessment coordination.`}
      />

      {/* 2. FILTER & BULLETIN LIST */}
      <section className="section-spacer" aria-labelledby="announcements-list-heading">
        <Container width="wide">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between border-b border-[var(--border-subtle)] pb-8">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 size-4 text-[var(--text-muted-ui)]"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search notices by keyword, title, or topic..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="field-control !rounded-full !pl-11 !text-sm"
                aria-label="Search announcements"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card-soft)] p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('active')}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'active'
                      ? 'bg-[#0F766E] text-white dark:bg-[#5FD0C0] dark:text-[#1F2933]'
                      : 'text-[var(--text-heading)] hover:text-[var(--color-blue)]'
                  }`}
                >
                  Active Notices (
                  {publishedOnly.filter((a) => !a.isArchived && a.status !== 'Archived').length}
                  )
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('archived')}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'archived'
                      ? 'bg-[#0F766E] text-white dark:bg-[#5FD0C0] dark:text-[#1F2933]'
                      : 'text-[var(--text-heading)] hover:text-[var(--color-blue)]'
                  }`}
                >
                  <Archive className="size-3.5" aria-hidden="true" />
                  <span>Archived</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#0F766E] text-white font-bold'
                        : 'border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-heading)] hover:border-[var(--color-blue)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {isLoading && (
            <div className="py-16 text-center">
              <div className="mx-auto size-9 animate-spin rounded-full border-2 border-[var(--color-blue)] border-t-transparent" />
              <p className="mt-3 text-sm font-semibold text-[var(--text-heading)]">
                Loading published bulletins...
              </p>
            </div>
          )}

          {!isLoading && filteredAnnouncements.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
              {filteredAnnouncements.map((ann) => (
                <article
                  key={ann.id}
                  className="surface-card flex flex-col justify-between p-7 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="yellow" size="sm">
                          {ann.tag || 'Notice'}
                        </Badge>
                        <Badge variant="soft" size="sm">
                          {ann.category}
                        </Badge>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted-ui)]">
                        <Calendar className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                        <span>{ann.date}</span>
                      </span>
                    </div>

                    <h2 className="type-title mt-5">{ann.title}</h2>
                    <p className="type-body mt-3 text-sm">{ann.summary}</p>
                  </div>

                  <div className="mt-7 border-t border-[var(--border-subtle)] pt-4 flex items-center justify-between">
                    <Link
                      to={`/announcements/${ann.id}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-blue)] dark:text-[var(--color-yellow)] hover:underline"
                    >
                      <span>Read Full Notice</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <span className="text-[11px] font-mono text-[var(--text-muted-ui)] uppercase">
                      ID: {ann.id.slice(0, 8)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            !isLoading && (
              <div className="mt-10 ui-panel p-12 text-center">
                <Bell className="mx-auto size-12 text-[var(--color-blue)] dark:text-[var(--color-yellow)] opacity-85" aria-hidden="true" />
                <h3 className="type-title mt-4">
                  {activeTab === 'archived'
                    ? 'No Archived Bulletins on Record'
                    : searchTerm
                    ? `No Announcements Matching "${searchTerm}"`
                    : 'No Published Announcements Currently Listed'}
                </h3>
                <p className="type-body mx-auto mt-2 max-w-md text-sm">
                  {activeTab === 'archived'
                    ? 'Archived bulletins are cataloged here once past cycles conclude.'
                    : 'Try resetting your search filters or contact our advisory desk directly.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {searchTerm || selectedCategory !== 'All' ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setSearchTerm('')
                        setSelectedCategory('All')
                      }}
                    >
                      Reset Search &amp; Filters
                    </Button>
                  ) : (
                    <Button to="/contact" variant="primary" size="sm">
                      Inquire with Advisory Desk
                    </Button>
                  )}
                  {activeTab === 'archived' && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setActiveTab('active')}
                    >
                      View Active Notices
                    </Button>
                  )}
                </div>
              </div>
            )
          )}
        </Container>
      </section>
    </div>
  )
}
