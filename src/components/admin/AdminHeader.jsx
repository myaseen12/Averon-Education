import { LogOut, ExternalLink, ShieldCheck, Database, Menu } from 'lucide-react'
import Logo from '../brand/Logo'
import { Button } from '../ui'
import { isSupabaseConfigured } from '../../lib/supabase'

export default function AdminHeader({ user, onSignOut, onToggleMobileSidebar }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white shadow-xs">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Toggle & Brand Logo */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden text-navy hover:text-gold p-1"
            aria-label="Toggle navigation menu"
          >
            <Menu className="size-6" />
          </button>

          <div className="flex items-center gap-3">
            <Logo tone="navy" size="sm" to="/admin" />
            <span className="hidden sm:inline-block rounded-xs border border-navy/20 bg-navy/5 px-2 py-0.5 text-[10px] font-bold tracking-widest text-navy uppercase font-heading">
              Admin Console
            </span>
          </div>
        </div>

        {/* Right: Environment Info, Operator Identity, Public Site Link, Sign Out */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Environment Status Badge */}
          <div className="hidden md:flex items-center gap-2 border border-line bg-surface/60 px-2.5 py-1 text-xs">
            <Database className="size-3.5 text-gold" aria-hidden="true" />
            <span className="text-muted">Mode:</span>
            <span className="font-semibold text-navy">
              {isSupabaseConfigured ? 'Supabase Live' : 'Demo Data Staging'}
            </span>
          </div>

          {/* User Badge */}
          <div className="hidden sm:flex items-center gap-2 text-xs">
            <div className="flex size-7 items-center justify-center rounded-full bg-navy text-ivory font-bold text-xs">
              <ShieldCheck className="size-4" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-navy leading-none">{user?.name || 'Administrator'}</p>
              <p className="text-[10px] text-muted font-mono leading-none mt-0.5">{user?.email || 'admin@bzeducation.org'}</p>
            </div>
          </div>

          {/* Visit Public Site */}
          <Button
            to="/"
            variant="ghost"
            size="sm"
            iconRight={ExternalLink}
            className="!text-xs"
          >
            <span className="hidden sm:inline">Public Website</span>
          </Button>

          {/* Sign Out */}
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 rounded-sm border border-line px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 hover:border-red-200 transition-colors"
            title="End administrative session"
          >
            <LogOut className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  )
}
