import { Link } from 'react-router-dom'

/**
 * Geometric emblem for BZ Education.
 * Represents the structural monogram 'BZ' with an ascending pathway
 * to the yellow apex milestone ("Your Pathway to Achievement").
 */
export function LogoMark({ className = 'logo-mark', size = 36 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8"
        stroke="currentColor"
        strokeWidth="1.5"
        className="transition-colors duration-200"
      />
      <path
        d="M8.5 9.5H15.5C17.8 9.5 17.8 17 15.5 17H8.5V26.5H16C18.5 26.5 18.5 17 16 17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 10H27.5L20 26H27.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.88"
      />
      <line
        x1="8.5"
        y1="17.8"
        x2="27.5"
        y2="17.8"
        stroke="var(--color-yellow, #FFC83D)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <polygon
        points="18,3.2 21,7.4 18,11.6 15,7.4"
        fill="var(--color-yellow, #FFC83D)"
      />
    </svg>
  )
}

/**
 * Brand text + geometric emblem logo for BZ Education.
 */
export default function Logo({
  tone = 'navy',
  layout = 'horizontal',
  size = 'md',
  to,
  className = '',
}) {
  const isIvory = tone === 'ivory'

  const sizePixelMap = {
    sm: 30,
    md: 36,
    lg: 44,
  }

  const markSize = sizePixelMap[size] || 36

  const containerClasses = [
    'logo',
    isIvory ? 'logo-ivory' : 'logo-navy',
    layout === 'stacked' ? 'logo-stacked' : '',
    size === 'sm' ? 'logo-sm' : size === 'lg' ? 'logo-lg' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <span className={containerClasses}>
      <LogoMark size={markSize} />
      {layout !== 'mark' && (
        <span className="logo-word">
          <span className="logo-name">BZ</span>
          <span className="logo-service">Education</span>
        </span>
      )}
    </span>
  )

  if (to) {
    return (
      <Link to={to} className="logo-link" aria-label="BZ Education Home">
        {content}
      </Link>
    )
  }

  return content
}
