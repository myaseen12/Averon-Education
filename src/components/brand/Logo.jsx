import { Link } from 'react-router-dom'

/**
 * Geometric emblem for BZ Education.
 * Represents the structural monogram 'BZ' with an ascending pathway
 * to the gold apex milestone ("Your Pathway to Achievement").
 */
export function LogoMark({ className = 'logo-mark', size = 34 }) {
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
      {/* Outer minimalist architectural frame */}
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        stroke="currentColor"
        strokeWidth="1.25"
        className="transition-colors duration-200"
      />
      {/* Structural letter 'B' */}
      <path
        d="M8.5 8.5H16C18.2 8.5 18.2 16.5 16 16.5H8.5V27.5H16.5C19 27.5 19 16.5 16.5 16.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Structural letter 'Z' with ascending diagonal */}
      <path
        d="M20 9.5H27.5L20 26.5H27.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.85"
      />
      {/* Gold milestone horizon tier */}
      <line
        x1="8.5"
        y1="17.5"
        x2="27.5"
        y2="17.5"
        stroke="var(--color-gold, #B89A62)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Gold summit beacon / achievement diamond */}
      <polygon
        points="18,3 21,7.5 18,12 15,7.5"
        fill="var(--color-gold, #B89A62)"
      />
    </svg>
  )
}

/**
 * Professional text-based BZ Education logo with geometric emblem.
 *
 * @param {'navy' | 'ivory'} tone - Color mode ('navy' on light backgrounds, 'ivory' on navy)
 * @param {'horizontal' | 'stacked' | 'mark'} layout - Visual arrangement
 * @param {'sm' | 'md' | 'lg'} size - Scale of the logo
 * @param {string} to - Optional route path (if provided, wraps in React Router Link)
 * @param {string} className - Optional container styling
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
    sm: 28,
    md: 34,
    lg: 44,
  }

  const markSize = sizePixelMap[size] || 34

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
      <Link to={to} className="logo-link focus-visible:outline-navy" aria-label="BZ Education Home">
        {content}
      </Link>
    )
  }

  return content
}
