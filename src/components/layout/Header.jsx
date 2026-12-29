import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from '../brand/Logo'
import Button from '../ui/Button'
import Container from '../ui/Container'
import { WhatsAppIcon } from '../brand/SocialIcons'
import { mainNav, headerAction } from '../../lib/navigation'
import { useSiteConfig } from '../../context/useSiteConfig'
import { useTheme } from '../../context/themeContext'

/**
 * Sticky Navigation Header for BZ Education.
 * Includes logo, About, Services, Workshops, Announcements, Contact,
 * persisted dark/light theme toggle, and accessible mobile drawer.
 */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const [prevPath, setPrevPath] = useState(location.pathname)
  const { whatsappChatUrl, isWhatsAppContactEnabled } = useSiteConfig()
  const { isDark, toggleTheme } = useTheme()

  // Close mobile menu when route changes
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname)
    setMobileMenuOpen(false)
  }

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

          {/* Theme Toggle & Mobile Hamburger */}
          <div className="header-controls">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? (
                <Sun className="size-4 text-[var(--color-yellow)]" aria-hidden="true" />
              ) : (
                <Moon className="size-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="menu-toggle"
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
              <li>
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    ['mobile-nav-link', isActive ? 'is-active' : ''].filter(Boolean).join(' ')
                  }
                >
                  <span>Home</span>
                  <ArrowUpRight className="size-4 opacity-50" aria-hidden="true" />
                </NavLink>
              </li>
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
            <div className="grid gap-3 mt-4">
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
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#0F766E]/45 bg-[#0F766E]/12 px-5 py-2.5 text-sm font-semibold text-[var(--text-heading)] transition-colors hover:bg-[#0F766E] hover:text-white"
                >
                  <WhatsAppIcon className="size-4 text-[#0F766E]" />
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
