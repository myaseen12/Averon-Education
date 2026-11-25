import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from '../brand/Logo'
import Button from '../ui/Button'
import Container from '../ui/Container'
import { WhatsAppIcon } from '../brand/SocialIcons'
import { mainNav, headerAction } from '../../lib/navigation'
import { useSiteConfig } from '../../context/useSiteConfig'

/**
 * Elegant Top Navigation Header for BZ Education.
 * Features the original geometric logo, clean desktop menu with gold indicators,
 * responsive mobile menu, and accessible focus controls.
 */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const [prevPath, setPrevPath] = useState(location.pathname)
  const { whatsappChatUrl, isWhatsAppContactEnabled } = useSiteConfig()

  // Sync mobile menu close with route changes (React 19 recommended pattern)
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname)
    setMobileMenuOpen(false)
  }

  // Close mobile menu on Escape key press
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Container width="wide">
        <div className="site-header-bar">
          {/* Brand Logo */}
          <Logo to="/" tone="navy" size="md" />

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            {mainNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  ['nav-link', isActive ? 'is-active' : ''].filter(Boolean).join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <div className="header-actions flex items-center gap-2.5">
            {isWhatsAppContactEnabled && whatsappChatUrl && (
              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-navy/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy transition-all duration-200 hover:border-[#25D366] hover:bg-[#25D366]/10 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                title="Direct WhatsApp Consultation"
                aria-label="Direct WhatsApp Consultation"
              >
                <WhatsAppIcon className="size-3.5 text-[#25D366]" />
                <span className="hidden xl:inline">WhatsApp</span>
              </a>
            )}
            <Button
              to={headerAction.to}
              variant="primary"
              size="sm"
            >
              {headerAction.label}
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="menu-toggle md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className="mobile-menu-drawer"
        hidden={!mobileMenuOpen}
      >
        <Container>
          <nav aria-label="Mobile Navigation">
            <ul className="mobile-nav-links">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      ['mobile-nav-link', isActive ? 'is-active' : ''].filter(Boolean).join(' ')
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="size-4 opacity-50" aria-hidden="true" />
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="space-y-2.5 mt-4">
              <Button
                to={headerAction.to}
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
              >
                {headerAction.label}
              </Button>

              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-sm border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-navy transition-colors hover:bg-[#25D366] hover:text-white"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>
          </nav>
        </Container>
      </div>
    </header>
  )
}
