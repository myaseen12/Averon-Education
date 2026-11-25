import {
  LayoutDashboard,
  GraduationCap,
  FileText,
  CalendarCheck,
  CalendarRange,
  Presentation,
  Users,
  Bell,
  Mail,
  Briefcase,
  Settings,
  X,
} from 'lucide-react'

const ADMIN_NAV_ITEMS = [
  { id: 'overview', label: 'Overview & Analytics', icon: LayoutDashboard, section: 'Core' },
  { id: 'admissions', label: 'Admission Requests', icon: GraduationCap, section: 'Student Inquiries' },
  { id: 'assignments', label: 'Assignment Support', icon: FileText, section: 'Student Inquiries' },
  { id: 'examinations', label: 'Examination Inquiries', icon: CalendarCheck, section: 'Student Inquiries' },
  { id: 'examSchedules', label: 'Exam Schedules', icon: CalendarRange, section: 'Academic Planning' },
  { id: 'workshops', label: 'Workshop Management', icon: Presentation, section: 'Academic Planning' },
  { id: 'registrations', label: 'Workshop Registrations', icon: Users, section: 'Academic Planning' },
  { id: 'announcements', label: 'Announcements', icon: Bell, section: 'Content Governance' },
  { id: 'messages', label: 'Contact Messages', icon: Mail, section: 'Content Governance' },
  { id: 'services', label: 'Services Management', icon: Briefcase, section: 'Content Governance' },
  { id: 'settings', label: 'Website Settings', icon: Settings, section: 'System' },
]

export default function AdminSidebar({
  activeTab,
  onSelectTab,
  counts = {},
  isMobileOpen,
  onCloseMobile,
}) {
  const renderNavLinks = () => {
    let currentSection = null

    return ADMIN_NAV_ITEMS.map((item) => {
      const showSectionHeader = item.section !== currentSection
      if (showSectionHeader) {
        currentSection = item.section
      }

      const Icon = item.icon
      const isActive = activeTab === item.id
      const count = counts[item.id]

      return (
        <div key={item.id}>
          {showSectionHeader && (
            <p className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted font-heading">
              {item.section}
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              onSelectTab(item.id)
              if (onCloseMobile) onCloseMobile()
            }}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-xs transition-colors text-left ${
              isActive
                ? 'bg-navy text-ivory shadow-xs'
                : 'text-charcoal hover:bg-ivory hover:text-navy'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Icon className={`size-4 shrink-0 ${isActive ? 'text-gold' : 'text-muted'}`} />
              <span className="truncate">{item.label}</span>
            </div>
            {typeof count === 'number' && count > 0 && (
              <span
                className={`ml-2 rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                  isActive
                    ? 'bg-gold text-navy'
                    : 'bg-navy/10 text-navy'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        </div>
      )
    })
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-line bg-white min-h-[calc(100vh-4rem)] p-4">
        <div className="space-y-1">{renderNavLinks()}</div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-navy/60 backdrop-blur-xs">
          <div className="relative w-72 max-w-[85%] border-r border-line bg-white p-5 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-line mb-2">
              <span className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                Admin Menu
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="text-muted hover:text-navy p-1"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-1">{renderNavLinks()}</div>
          </div>
          <div className="flex-1" onClick={onCloseMobile} />
        </div>
      )}
    </>
  )
}
