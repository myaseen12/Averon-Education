import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import MediaFrame from './MediaFrame'

/**
 * Refined Service Card component for BZ Education.
 * Features an editorial image frame, numerical indexing, subtle borders,
 * restrained elevation on hover, and the brand's signature gold rule.
 */
export default function ServiceCard({
  index,
  tag,
  title,
  description,
  imageSrc,
  imageAlt = '',
  aspectRatio = 'landscape',
  actionLabel = 'Learn more',
  to,
  href,
  className = '',
}) {
  const cardContent = (
    <>
      <MediaFrame
        src={imageSrc}
        alt={imageAlt || title}
        aspectRatio={aspectRatio}
        fallbackText={title}
      />
      <div className="service-card-body">
        <div className="service-card-meta">
          {index && <span className="service-card-index">{index}</span>}
          {tag && <span className="service-card-tag">{tag}</span>}
        </div>
        <h3 className="service-card-title">{title}</h3>
        <p className="service-card-copy">{description}</p>
        <div className="service-card-footer">
          <span>{actionLabel}</span>
          <ArrowRight className="service-card-footer-icon" aria-hidden="true" />
        </div>
      </div>
    </>
  )

  const cardClasses = ['surface-card', 'service-card', className]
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
