import { useEffect, useState } from 'react'
import { Bell, Search, Calendar, ArrowRight, Info, Filter } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container, Button } from '../components/ui'
import { site } from '../lib/site'
import { publishedAnnouncements } from '../lib/data'
import { fetchPublishedAnnouncements } from '../lib/supabaseService'

export default function AnnouncementsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [announcements, setAnnouncements] = useState(publishedAnnouncements.filter((a) => a.isPublished))
  const [isRemoteData, setIsRemoteData] = useState(false)
  const [, setIsLoading] = useState(false)

  useEffect(() => {
    document.title = `Announcements & Bulletins | ${site.name}`
  }, [])

  useEffect(() => {
    let isMounted = true
    async function loadAnnouncements() {
      setIsLoading(true)
      const res = await fetchPublishedAnnouncements()
      if (isMounted && res.data) {
        setAnnouncements(res.data)
        setIsRemoteData(res.isRemote)
      }
      if (isMounted) setIsLoading(false)
    }
    loadAnnouncements()
    return () => {
      isMounted = false
    }
  }, [])

  const categories = ['All', 'Admissions', 'Service Updates', 'Academic Notices']

  // Filter published only + category filter + search query
  const filteredAnnouncements = announcements.filter((ann) => {
    if (!ann.isPublished) return false
    const matchesCategory =
      selectedCategory === 'All' || ann.category === selectedCategory
    const matchesSearch =
      searchTerm.trim() === '' ||
      ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ann.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ann.tag?.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="section-spacer pt-12 md:pt-20 border-b border-line bg-white" aria-labelledby="announcements-hero">
        <Container width="wide">
          <div className="max-w-3xl">
            <div className="rise-in">
              <span className="type-eyebrow">Institutional Bulletins</span>
            </div>

            <h1
              id="announcements-hero"
              className="rise-in type-display mt-6 font-heading font-bold text-navy"
            >
              Announcements, Notices and Service Updates.
            </h1>

            <div className="rise-in mt-6 h-0.5 w-24 bg-gold" />

            <p className="rise-in type-body mt-6 text-lg leading-relaxed text-charcoal">
              Stay informed with official notices from {site.name}. Browse admissions deadlines, consultation schedules, and assessment coordination advisories.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. SEARCH & FILTER CONTROLS */}
      <section className="section-spacer" aria-labelledby="announcements-list-heading">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-line pb-8">
            {/* Search Input */}
            <div className="relative w-full max-w-md">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search notices by keyword, title, or topic..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="field-control !pl-10 !text-sm"
                  aria-label="Search announcements"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-muted mr-1">
                <Filter className="size-3.5" aria-hidden="true" />
                <span>Category:</span>
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-navy text-ivory'
                      : 'border border-line bg-white text-navy hover:border-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Live Data / Development Preview Notice */}
          <div className="mt-6 flex items-center gap-2 text-xs font-medium text-muted border-l-2 border-gold pl-3">
            <Info className="size-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>
              {isRemoteData
                ? 'Live Database: Published bulletins are served directly from your Supabase cluster.'
                : 'Development Preview: Announcements below reflect staging bulletins pending final client publication.'}
            </span>
          </div>

          {/* 3. ANNOUNCEMENTS LIST */}
          {filteredAnnouncements.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredAnnouncements.map((ann) => (
                <article
                  key={ann.id}
                  className="surface-card p-6 md:p-8 flex flex-col justify-between"
                >
                  <div>
                    {/* Meta Header */}
                    <div className="flex items-center justify-between border-b border-line pb-4">
                      <span className="service-card-tag">{ann.tag}</span>
                      <span className="flex items-center gap-1.5 text-xs text-muted font-medium">
                        <Calendar className="size-3.5 text-gold" aria-hidden="true" />
                        <span>{ann.date}</span>
                      </span>
                    </div>

                    {/* Title & Summary */}
                    <h2 className="type-title mt-4 text-navy font-heading font-semibold">
                      {ann.title}
                    </h2>
                    <p className="type-body mt-3 text-sm text-charcoal leading-relaxed">
                      {ann.summary}
                    </p>
                  </div>

                  {/* Read More Link */}
                  <div className="mt-8 border-t border-line pt-4">
                    <Link
                      to={`/announcements/${ann.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold"
                    >
                      <span>Read Full Notice</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* Professional Empty State */
            <div className="mt-12 border border-line bg-white p-12 text-center shadow-rest">
              <Bell className="mx-auto size-12 text-gold opacity-80" aria-hidden="true" />
              <h3 className="type-title mt-4 text-navy">No Announcements Found</h3>
              <p className="type-body mx-auto mt-2 max-w-md text-sm text-charcoal">
                {searchTerm || selectedCategory !== 'All'
                  ? 'No published notices matched your search query or filter criteria. Please try adjusting your search terms.'
                  : 'There are currently no public notices. Official announcements will be posted here as they are published.'}
              </p>
              {(searchTerm || selectedCategory !== 'All') && (
                <div className="mt-6">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setSearchTerm('')
                      setSelectedCategory('All')
                    }}
                  >
                    Reset Search & Filters
                  </Button>
                </div>
              )}
            </div>
          )}
        </Container>
      </section>
    </div>
  )
}
