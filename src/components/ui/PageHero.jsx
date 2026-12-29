import Container from './Container'

/**
 * Reusable Navy Hero Banner with subtle concentric rings for secondary pages.
 */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  actions,
  aside,
  children,
}) {
  return (
    <section className="hero-navy border-b border-white/10 py-14 sm:py-20">
      <div className="hero-rings" aria-hidden="true">
        <span className="hero-ring hero-ring-1" />
        <span className="hero-ring hero-ring-2" />
        <span className="hero-ring hero-ring-3" />
        <span className="hero-ring hero-ring-4" />
      </div>

      <Container width="wide" className="relative z-10">
        <div className={aside ? 'grid gap-10 lg:grid-cols-12 lg:items-center' : 'max-w-3xl'}>
          <div className={aside ? 'lg:col-span-7 space-y-5' : 'space-y-5'}>
            {eyebrow && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC83D]/35 bg-[#FFC83D]/12 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FFC83D]">
                {eyebrow}
              </span>
            )}

            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              {title}{' '}
              {highlight && <span className="text-[#FFC83D]">{highlight}</span>}
            </h1>

            {description && (
              <p className="text-base sm:text-lg leading-relaxed text-[#F3F5F4] max-w-2xl">
                {description}
              </p>
            )}

            {actions && <div className="button-row pt-2">{actions}</div>}
            {children}
          </div>

          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
    </section>
  )
}
