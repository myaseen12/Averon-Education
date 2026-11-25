/**
 * Editorial Section Heading component for BZ Education.
 * Follows the brand's architectural hierarchy with gold rule eyebrows,
 * balanced Manrope typography, and restrained editorial pacing.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  size = 'headline',
  action,
  className = '',
}) {
  const sizeClassMap = {
    display: 'type-display',
    headline: 'type-headline',
    title: 'type-title',
  }

  const titleClass = sizeClassMap[size] || 'type-headline'
  const isCenter = align === 'center'

  const headerContent = (
    <div className={['section-heading', isCenter ? 'is-center' : '', className].filter(Boolean).join(' ')}>
      {eyebrow && (
        <span className={['type-eyebrow', isCenter ? 'type-eyebrow-center' : ''].filter(Boolean).join(' ')}>
          {eyebrow}
        </span>
      )}
      <Tag className={titleClass}>{title}</Tag>
      {description && <p className="type-body">{description}</p>}
    </div>
  )

  if (action && !isCenter) {
    return (
      <div className="section-heading-split">
        {headerContent}
        <div className="shrink-0">{action}</div>
      </div>
    )
  }

  return headerContent
}
