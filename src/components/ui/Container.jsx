/**
 * Reusable Container component adhering to the BZ Education spacing scale and max-widths.
 *
 * @param {'default' | 'narrow' | 'wide' | 'full'} width - Width boundary
 * @param {React.ElementType} as - HTML container element tag
 */
export default function Container({
  as: Tag = 'div',
  width = 'default',
  className = '',
  children,
  ...props
}) {
  const widthClasses = {
    default: 'container',
    narrow: 'container-narrow',
    wide: 'container-wide',
    full: 'container-full',
  }

  const baseClass = widthClasses[width] || 'container'
  const classes = [baseClass, className].filter(Boolean).join(' ')

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}
