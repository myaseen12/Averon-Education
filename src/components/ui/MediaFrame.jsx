import { useState } from 'react'
import { LogoMark } from '../brand/Logo'

/**
 * Professional Media Frame treatment for BZ Education.
 * Provides consistent aspect ratios, subtle desaturation/contrast grading,
 * a gold base rule, and a refined brand fallback emblem.
 */
export default function MediaFrame({
  src,
  alt = '',
  aspectRatio = 'landscape',
  fallbackText = 'BZ Education',
  className = '',
  children,
}) {
  const [hasError, setHasError] = useState(false)

  const aspectClassMap = {
    landscape: 'media-frame',
    square: 'media-frame media-frame-square',
    portrait: 'media-frame media-frame-portrait',
    video: 'media-frame media-frame-video',
  }

  const containerClass = [aspectClassMap[aspectRatio] || 'media-frame', className]
    .filter(Boolean)
    .join(' ')

  const showFallback = !src || hasError

  return (
    <div className={containerClass}>
      {!showFallback ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="media-fallback">
          {children || (
            <>
              <LogoMark size={48} className="media-fallback-icon text-gold" />
              {fallbackText && (
                <span className="media-fallback-text">{fallbackText}</span>
              )}
            </>
          )}
        </div>
      )}
      <span className="media-rule" aria-hidden="true" />
    </div>
  )
}
