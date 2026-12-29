import { useEffect, useRef, useState } from 'react'
import {
  LogOut,
  ExternalLink,
  ShieldCheck,
  Menu,
  Bell,
  Search,
  ChevronDown,
  User,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../brand/Logo'

const COLLECTION_ROUTE_MAP = {
  admissionRequests: '/admin/dashboard/admissions',
  assignmentRequests: '/admin/dashboard/assignments',
  examinationInquiries: '/admin/dashboard/examinations',
  contactMessages: '/admin/dashboard/messages',
}

export default function AdminHeader({
  user,
  pageTitle = 'Overview',
  notifications = [],
  pendingCount = 0,
  onToggleMobileSidebar,
  onRequestLogout,
}) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchTarget, setSearchTarget] = useState('/admin/dashboard/admissions')
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  const notifRef = useRef(null)
  const profileRef = useRef(null)

  useEffect(() => {
    function handleOutsideClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setIsNotificationsOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileMenuOpen(false)
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsNotificationsOpen(false)
        setIsProfileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    navigate(q ? `${searchTarget}?q=${encodeURIComponent(q)}` : searchTarget)
  }

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'BZ'

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-line bg-white shadow-xs">
      <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Toggle + Mobile Logo + Current View Heading */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden inline-flex items-center justify-center rounded-xs p-2 text-navy hover:bg-ivory hover:text-gold transition-colors"
            aria-label="Open admin navigation menu"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>

          <div className="lg:hidden shrink-0">
            <Logo tone="navy" size="sm" to="/admin/dashboard" />
          </div>

          <div className="hidden sm:flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-widest text-gold font-heading">
              Console
            </span>
            <span className="text-muted text-xs">/</span>
            <h1 className="font-heading text-sm sm:text-base font-bold text-navy truncate">
              {pageTitle}
            </h1>
          </div>
        </div>

        {/* Center: Global Quick Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex items-center max-w-md flex-1 mx-4"
        >
          <div className="flex w-full items-center border border-line bg-ivory/60 rounded-xs focus-within:border-navy focus-within:bg-white transition-colors">
            <select
              aria-label="Search target module"
              value={searchTarget}
              onChange={(e) => setSearchTarget(e.target.value)}
              className="bg-transparent border-r border-line px-2.5 py-1.5 text-[11px] font-semibold text-navy focus:outline-none cursor-pointer"
            >
              <option value="/admin/dashboard/admissions">Admissions</option>
              <option value="/admin/dashboard/assignments">Assignments</option>
              <option value="/admin/dashboard/examinations">Exams</option>
              <option value="/admin/dashboard/workshops">Workshops</option>
              <option value="/admin/dashboard/announcements">Notices</option>
              <option value="/admin/dashboard/messages">Messages</option>
            </select>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, reference..."
                className="w-full bg-transparent pl-8 pr-3 py-1.5 text-xs text-charcoal placeholder:text-muted/70 focus:outline-none"
              />
            </div>
          </div>
        </form>

        {/* Right: Notifications, Public Link, Admin Profile Menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Visit Public Site */}
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xs border border-line bg-white px-2.5 py-1.5 text-xs font-semibold text-navy hover:border-gold hover:text-gold transition-colors"
            title="Open public website in a new tab"
          >
            <span>Public Site</span>
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setIsNotificationsOpen((prev) => !prev)
                setIsProfileMenuOpen(false)
              }}
              className="relative inline-flex items-center justify-center rounded-xs border border-line bg-white p-2 text-navy hover:border-gold hover:bg-ivory transition-colors"
              aria-label="View administrative notifications"
              aria-expanded={isNotificationsOpen}
            >
              <Bell className="size-4" aria-hidden="true" />
              {pendingCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex min-w-4 h-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-navy border border-white">
                  {pendingCount > 99 ? '99+' : pendingCount}
                </span>
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 border border-line bg-white shadow-xl z-40 animate-fade-in">
                <div className="flex items-center justify-between border-b border-line px-4 py-3 bg-ivory/60">
                  <span className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                    Pending Alerts ({pendingCount})
                  </span>
                  <span className="text-[10px] font-medium text-muted">Live Database</span>
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-line">
                  {notifications.length > 0 ? (
                    notifications.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setIsNotificationsOpen(false)
                          navigate(COLLECTION_ROUTE_MAP[item.collectionKey] || '/admin/dashboard')
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-ivory/70 transition-colors flex items-start gap-2.5"
                      >
                        <Clock className="size-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-navy truncate">{item.title}</p>
                          <p className="text-[11px] text-charcoal truncate">{item.subtitle}</p>
                          <p className="text-[10px] text-muted font-mono mt-0.5">{item.date}</p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-8 text-center text-xs text-muted space-y-1.5">
                      <CheckCircle2 className="size-6 text-emerald-600 mx-auto" aria-hidden="true" />
                      <p className="font-medium text-navy">All Caught Up</p>
                      <p className="text-[11px]">No pending student requests require review.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Admin Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setIsProfileMenuOpen((prev) => !prev)
                setIsNotificationsOpen(false)
              }}
              aria-expanded={isProfileMenuOpen}
              className="flex items-center gap-2 rounded-xs border border-line bg-white px-2.5 py-1.5 text-xs hover:border-gold transition-colors"
            >
              <div className="flex size-7 items-center justify-center rounded-full bg-navy text-gold font-heading font-bold text-[11px] border border-gold/40">
                {initials}
              </div>
              <div className="hidden sm:block text-left max-w-[130px]">
                <p className="font-semibold text-navy leading-none truncate">
                  {user?.name || 'Administrator'}
                </p>
                <p className="text-[10px] text-muted uppercase tracking-wider leading-none mt-1 truncate">
                  {user?.role || 'admin'}
                </p>
              </div>
              <ChevronDown className="size-3.5 text-muted" aria-hidden="true" />
            </button>

            {isProfileMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 border border-line bg-white shadow-xl z-40 animate-fade-in">
                <div className="border-b border-line px-4 py-3 bg-ivory/60">
                  <p className="text-xs font-bold text-navy truncate">{user?.name || 'Administrator'}</p>
                  <p className="text-[11px] font-mono text-muted truncate mt-0.5">
                    {user?.email}
                  </p>
                </div>

                <div className="py-1 text-xs">
                  <Link
                    to="/admin/dashboard/profile"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-charcoal hover:bg-ivory hover:text-navy transition-colors"
                  >
                    <User className="size-4 text-gold" aria-hidden="true" />
                    <span>Admin Profile & Security</span>
                  </Link>
                  <Link
                    to="/admin/dashboard/social"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-charcoal hover:bg-ivory hover:text-navy transition-colors"
                  >
                    <ShieldCheck className="size-4 text-gold" aria-hidden="true" />
                    <span>Social & System Settings</span>
                  </Link>
                </div>

                <div className="border-t border-line py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileMenuOpen(false)
                      if (onRequestLogout) onRequestLogout()
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors text-left"
                  >
                    <LogOut className="size-4 text-red-600" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
