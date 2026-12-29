import { LogOut, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Logo from '../brand/Logo'
import { ADMIN_MODULES } from '../../lib/adminModules'

export default function AdminSidebar({
  counts = {},
  isMobileOpen = false,
  onCloseMobile,
  onRequestLogout,
}) {
  const renderNavLinks = (isMobile = false) => {
    let currentSection = null

    return (
      <nav aria-label={isMobile ? 'Mobile Admin Navigation' : 'Admin Sidebar Navigation'} className="space-y-0.5">
        {ADMIN_MODULES.map((item) => {
          const showSectionHeader = item.section !== currentSection
          if (showSectionHeader) currentSection = item.section

          const Icon = item.icon
          const count = counts[item.id]

          return (
            <div key={item.id}>
              {showSectionHeader && (
                <p className="px-3 pt-4 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-muted font-heading">
                  {item.section}
                </p>
              )}
              <NavLink
                to={item.to}
                end={Boolean(item.end)}
                onClick={() => {
                  if (isMobile && onCloseMobile) onCloseMobile()
                }}
                className={({ isActive }) =>
                  `w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-xs transition-all text-left ${
                    isActive
                      ? 'bg-navy text-ivory shadow-xs border-l-2 border-gold'
                      : 'text-charcoal hover:bg-ivory hover:text-navy'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`size-4 shrink-0 ${isActive ? 'text-gold' : 'text-muted'}`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {typeof count === 'number' && count > 0 && (
                      <span
                        className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                          isActive ? 'bg-gold text-navy' : 'bg-navy/10 text-navy'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </div>
          )
        })}

        {/* 15th Sidebar Item: Logout */}
        <div className="pt-4 mt-4 border-t border-line">
          <button
            type="button"
            onClick={() => {
              if (isMobile && onCloseMobile) onCloseMobile()
              if (onRequestLogout) onRequestLogout()
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold rounded-xs text-red-700 hover:bg-red-50 transition-colors text-left"
          >
            <LogOut className="size-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    )
  }

  return (
    <>
      {/* Fixed Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:z-30 border-r border-line bg-white">
        <div className="h-16 shrink-0 flex items-center justify-between px-5 border-b border-line bg-navy text-ivory">
          <Logo tone="ivory" size="sm" to="/admin/dashboard" />
          <span className="rounded-xs border border-gold/40 bg-gold/15 px-1.5 py-0.5 text-[9px] font-bold tracking-widest text-gold uppercase font-heading">
            Admin
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3">{renderNavLinks(false)}</div>

        <div className="shrink-0 border-t border-line px-4 py-3 bg-ivory/60 text-[11px] text-muted">
          <p className="font-heading font-semibold text-navy truncate">BZ Education Portal</p>
          <p className="text-[10px] mt-0.5">Role-Protected Administration</p>
        </div>
      </aside>

      {/* Responsive Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-navy/60 backdrop-blur-xs">
          <div className="relative w-72 max-w-[85%] bg-white shadow-2xl flex flex-col h-full">
            <div className="h-16 shrink-0 flex items-center justify-between px-5 border-b border-line bg-navy text-ivory">
              <Logo tone="ivory" size="sm" to="/admin/dashboard" />
              <button
                type="button"
                onClick={onCloseMobile}
                className="text-ivory/80 hover:text-gold p-1.5 rounded-xs"
                aria-label="Close admin sidebar"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-3">{renderNavLinks(true)}</div>
          </div>
          <div className="flex-1" onClick={onCloseMobile} aria-hidden="true" />
        </div>
      )}
    </>
  )
}
