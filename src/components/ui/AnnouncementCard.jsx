import { ArrowRight, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Editorial Announcement Card component for BZ Education.
 * Displays academic bulletins, term schedules, or admissions announcements
 * with restrained prestige styling.
 */
export default function AnnouncementCard({
  tag,
  date,
  title,
  summary,
  to,
  href,
  actionLabel = 'Read announcement',
  className = '',
}) {
  const cardContent = (
    <div className="announcement-card-body">
      <div className="announcement-meta">
        {tag && <span className="announcement-tag">{tag}</span>}
        {date && (
          <span className="announcement-date inline-flex items-center gap-1.5">
            <Calendar className="size-3.5 text-gold" aria-hidden="true" />
            <span>{date}</span>
          </span>
        )}
      </div>
      <h3 className="announcement-title">{title}</h3>
      <p className="announcement-copy">{summary}</p>
      <div className="announcement-action">
        <span>{actionLabel}</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </div>
    </div>
  )

  const cardClasses = ['surface-card', 'announcement-card', className]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={cardClasses}>
        {cardContent}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={cardClasses}>
        {cardContent}
      </a>
    )
  }

  return <article className={cardClasses}>{cardContent}</article>
}
