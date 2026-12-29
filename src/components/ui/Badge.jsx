/**
 * Consistent Pill Badge component for BZ Education.
 */
export default function Badge({
  variant = 'yellow',
  size = 'md',
  dot = false,
  icon: Icon,
  children,
  className = '',
  ...props
}) {
  const variantMap = {
    gold: 'badge-yellow',
    yellow: 'badge-yellow',
    blue: 'badge-blue',
    navy: 'badge-navy',
    ivory: 'badge-soft',
    soft: 'badge-soft',
    white: 'badge-white',
    success: 'badge-success',
    warning: 'badge-warning',
    neutral: 'badge-neutral',
  }

  const sizeMap = {
    sm: 'badge-sm',
    md: 'badge-md',
    lg: 'badge-lg',
  }

  const classes = [
    'badge',
    variantMap[variant] || 'badge-yellow',
    sizeMap[size] || 'badge-md',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes} {...props}>
      {dot && <span className="badge-dot" aria-hidden="true" />}
      {Icon && <Icon className="size-3.5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  )
}
