import { Link } from 'react-router-dom'

/**
 * Reusable Rounded Card component (24px radius) for BZ Education.
 */
export default function Card({
  as: Tag = 'div',
  variant = 'white',
  hoverable = true,
  goldRule = false,
  to,
  href,
  className = '',
  children,
  ...props
}) {
  const variantClass =
    variant === 'ivory' || variant === 'soft'
      ? 'card-soft'
      : variant === 'navy'
      ? 'card-navy'
      : ''

  const classes = [
    'surface-card',
    variantClass,
    hoverable ? '' : 'no-lift',
    goldRule ? 'border-t-2 border-t-[#FFC83D]' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}

export function CardHeader({ className = '', children, ...props }) {
  return (
    <div className={['card-header', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
}

export function CardBody({ className = '', children, ...props }) {
  return (
    <div className={['card-body', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className = '', children, ...props }) {
  return (
    <div className={['card-footer', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
}
