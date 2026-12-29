import {
  FileText,
  Clock,
  CheckCircle2,
  Presentation,
  Users,
  TrendingUp,
  ArrowRight,
  Plus,
  Bell,
  Layout,
  Share2,
  Image as ImageIcon,
  Activity,
  Database,
  ShieldCheck,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../ui'
import { isSupabaseConfigured } from '../../lib/supabase'

export default function AdminOverview({
  analytics,
  isLoading = false,
  onReviewInquiry,
  onQuickCreateWorkshop,
  onQuickCreateAnnouncement,
}) {
  const navigate = useNavigate()

  const {
    totalRequests = 0,
    pendingRequests = 0,
    approvedRequests = 0,
    upcomingWorkshopsCount = 0,
    totalRegistrations = 0,
    breakdown = { admissions: 0, assignments: 0, examinations: 0, messages: 0 },
    monthlyTrends = [],
    recentInquiries = [],
    activityLogs = [],
  } = analytics || {}

  const maxTrend = Math.max(...monthlyTrends.map((t) => t.total), 1)
  const maxBreakdown = Math.max(
    breakdown.admissions,
    breakdown.assignments,
    breakdown.examinations,
    breakdown.messages,
    1
  )

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Executive Welcome Header & Quick Actions */}
      <div className="border border-line bg-white p-6 shadow-rest sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="type-eyebrow">Executive Operations Console</span>
            <h2 className="type-title mt-1 text-navy">
              Overview & Real-Time Academic Analytics
            </h2>
            <p className="type-small mt-1 text-muted">
              Live database telemetry across student requests, workshop cohorts, and content operations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              icon={Plus}
              onClick={onQuickCreateWorkshop}
            >
              New Workshop
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={Bell}
              onClick={onQuickCreateAnnouncement}
            >
              Post Notice
            </Button>
            <Button
              variant="primary"
              size="sm"
              iconRight={ArrowRight}
              onClick={() => navigate('/admin/dashboard/admissions')}
            >
              Review Admissions
            </Button>
          </div>
        </div>

        {/* Secondary Quick Shortcuts Strip */}
        <div className="mt-6 pt-5 border-t border-line grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <button
            type="button"
            onClick={() => navigate('/admin/dashboard/homepage')}
            className="flex items-center gap-2.5 p-3 border border-line bg-ivory/60 hover:border-gold hover:bg-white transition-colors text-left"
          >
            <Layout className="size-4 text-gold shrink-0" />
            <span className="font-semibold text-navy truncate">Homepage Editor</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/dashboard/media')}
            className="flex items-center gap-2.5 p-3 border border-line bg-ivory/60 hover:border-gold hover:bg-white transition-colors text-left"
          >
            <ImageIcon className="size-4 text-gold shrink-0" />
            <span className="font-semibold text-navy truncate">Media Library</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/dashboard/social')}
            className="flex items-center gap-2.5 p-3 border border-line bg-ivory/60 hover:border-gold hover:bg-white transition-colors text-left"
          >
            <Share2 className="size-4 text-gold shrink-0" />
            <span className="font-semibold text-navy truncate">WhatsApp & Social</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/dashboard/registrations')}
            className="flex items-center gap-2.5 p-3 border border-line bg-ivory/60 hover:border-gold hover:bg-white transition-colors text-left"
          >
            <Users className="size-4 text-gold shrink-0" />
            <span className="font-semibold text-navy truncate">Registrations</span>
          </button>
        </div>
      </div>

      {/* Real Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <button
          type="button"
          onClick={() => navigate('/admin/dashboard/admissions')}
          className="border border-line bg-white p-5 shadow-xs text-left hover:border-gold transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-heading">
              Total Requests
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-navy/5 text-navy">
              <FileText className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-navy">
            {isLoading ? '—' : totalRequests}
          </p>
          <p className="mt-1 text-[11px] text-muted">Admissions, Assignments, Exams & Messages</p>
        </button>

        <div className="border border-amber-200 bg-amber-50/40 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 font-heading">
              Pending Review
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-amber-100 text-amber-800">
              <Clock className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-amber-900">
            {isLoading ? '—' : pendingRequests}
          </p>
          <p className="mt-1 text-[11px] text-amber-800">Awaiting adviser review</p>
        </div>

        <div className="border border-emerald-200 bg-emerald-50/40 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 font-heading">
              Approved / Resolved
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-emerald-900">
            {isLoading ? '—' : approvedRequests}
          </p>
          <p className="mt-1 text-[11px] text-emerald-800">Active or completed records</p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/admin/dashboard/workshops')}
          className="border border-line bg-white p-5 shadow-xs text-left hover:border-gold transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-heading">
              Published Workshops
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-navy/5 text-navy">
              <Presentation className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-navy">
            {isLoading ? '—' : upcomingWorkshopsCount}
          </p>
          <p className="mt-1 text-[11px] text-muted">Live on public schedule</p>
        </button>

        <button
          type="button"
          onClick={() => navigate('/admin/dashboard/registrations')}
          className="border border-line bg-white p-5 shadow-xs text-left hover:border-gold transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-heading">
              Enrollments
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-gold/15 text-navy">
              <Users className="size-4 text-gold" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-navy">
            {isLoading ? '—' : totalRegistrations}
          </p>
          <p className="mt-1 text-[11px] text-muted">Workshop seat bookings</p>
        </button>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Monthly Inquiry Volume Chart (Real PostgreSQL timestamps) */}
        <div className="border border-line bg-white p-6 shadow-rest lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
            <div>
              <span className="type-eyebrow">Database Telemetry</span>
              <h3 className="font-heading text-base font-bold text-navy mt-1">
                6-Month Request Volume
              </h3>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-muted">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-navy" /> Total
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-emerald-600" /> Approved
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-amber-500" /> Pending
              </span>
            </div>
          </div>

          <div className="mt-8 flex items-end justify-between gap-3 h-48 pt-6 border-b border-line">
            {monthlyTrends.map((trend) => {
              const heightPercent = trend.total > 0 ? Math.max(12, Math.round((trend.total / maxTrend) * 100)) : 4
              return (
                <div
                  key={trend.key || trend.month}
                  className="flex-1 flex flex-col items-center gap-2 group h-full justify-end"
                >
                  <div className="text-[11px] font-bold text-navy font-mono">
                    {trend.total}
                  </div>
                  <div
                    className="w-full max-w-[40px] bg-navy/15 rounded-t-xs transition-all duration-300 relative group-hover:bg-navy/25 flex flex-col justify-end overflow-hidden"
                    style={{ height: `${heightPercent}%` }}
                  >
                    {trend.total > 0 && (
                      <>
                        <div
                          className="w-full bg-emerald-600"
                          style={{ height: `${(trend.approved / trend.total) * 100}%` }}
                          title={`Approved: ${trend.approved}`}
                        />
                        <div
                          className="w-full bg-amber-500"
                          style={{ height: `${(trend.pending / trend.total) * 100}%` }}
                          title={`Pending: ${trend.pending}`}
                        />
                      </>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold text-muted group-hover:text-navy transition-colors font-mono">
                    {trend.month}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <TrendingUp className="size-3.5 text-gold" />
              <span>Aggregated directly from PostgreSQL submission timestamps</span>
            </span>
          </div>
        </div>

        {/* Category Breakdown & Backend Status */}
        <div className="border border-line bg-white p-6 shadow-rest lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <span className="type-eyebrow">Service Distribution</span>
                <h3 className="font-heading text-base font-bold text-navy mt-1">
                  Requests by Category
                </h3>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-full ${
                  isSupabaseConfigured
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                }`}
              >
                <Database className="size-3" />
                {isSupabaseConfigured ? 'Supabase Active' : 'Offline'}
              </span>
            </div>

            <div className="mt-5 space-y-3.5 text-xs">
              {[
                { label: 'Admission Requests', count: breakdown.admissions, route: '/admin/dashboard/admissions', color: 'bg-navy' },
                { label: 'Assignment Support', count: breakdown.assignments, route: '/admin/dashboard/assignments', color: 'bg-gold' },
                { label: 'Examination Inquiries', count: breakdown.examinations, route: '/admin/dashboard/examinations', color: 'bg-emerald-700' },
                { label: 'Contact Messages', count: breakdown.messages, route: '/admin/dashboard/messages', color: 'bg-charcoal' },
              ].map((row) => (
                <button
                  key={row.label}
                  type="button"
                  onClick={() => navigate(row.route)}
                  className="w-full text-left group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-navy group-hover:text-gold transition-colors">
                      {row.label}
                    </span>
                    <span className="font-mono font-bold text-navy">{row.count}</span>
                  </div>
                  <div className="h-2 w-full bg-ivory border border-line overflow-hidden">
                    <div
                      className={`h-full ${row.color} transition-all duration-300`}
                      style={{
                        width: `${row.count > 0 ? Math.max(6, Math.round((row.count / maxBreakdown) * 100)) : 0}%`,
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-line pt-4 flex items-center gap-2.5 text-xs text-charcoal">
            <ShieldCheck className="size-4 text-gold shrink-0" />
            <span>RLS Policies Active • Private Storage Enforced</span>
          </div>
        </div>
      </div>

      {/* Bottom Two Columns: Recent Requests + Recent Activity Log */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Recent Student Inquiries */}
        <div className="border border-line bg-white shadow-rest xl:col-span-7">
          <div className="p-6 border-b border-line flex items-center justify-between">
            <div>
              <span className="type-eyebrow">Latest Intake</span>
              <h3 className="type-title text-navy mt-1">Recent Student Requests</h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/admin/dashboard/admissions')}
            >
              View All
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-line bg-ivory/70 text-[11px] font-bold uppercase tracking-wider text-muted font-heading">
                  <th className="py-3 px-4">Reference</th>
                  <th className="py-3 px-4">Candidate</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {recentInquiries.length > 0 ? (
                  recentInquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-ivory/50 transition-colors">
                      <td className="py-3 px-4 font-mono font-semibold text-navy whitespace-nowrap">
                        {inq.id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-navy">{inq.fullName}</p>
                        <p className="text-[11px] text-muted">{inq.email}</p>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">{inq.type}</td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded-xs uppercase ${
                            inq.status === 'Approved' || inq.status === 'Completed'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : inq.status === 'Pending'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : inq.status === 'Rejected'
                              ? 'bg-red-50 text-red-800 border border-red-200'
                              : 'bg-navy/10 text-navy border border-navy/20'
                          }`}
                        >
                          {inq.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onReviewInquiry && onReviewInquiry(inq)}
                          className="text-xs font-semibold text-navy hover:text-gold underline"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-xs text-muted">
                      No requests recorded in the database yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Real Recent Activity Audit Log */}
        <div className="border border-line bg-white shadow-rest xl:col-span-5">
          <div className="p-6 border-b border-line flex items-center justify-between">
            <div>
              <span className="type-eyebrow">Audit Trail</span>
              <h3 className="type-title text-navy mt-1">Recent Activity Log</h3>
            </div>
            <Activity className="size-5 text-gold" aria-hidden="true" />
          </div>

          <div className="divide-y divide-line max-h-80 overflow-y-auto">
            {activityLogs.length > 0 ? (
              activityLogs.map((log) => (
                <div key={log.id} className="p-4 text-xs hover:bg-ivory/40 transition-colors">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 bg-navy/5 border border-line text-navy">
                      {log.action}
                    </span>
                    <span className="text-[10px] text-muted font-mono">
                      {log.created_at ? new Date(log.created_at).toLocaleString() : ''}
                    </span>
                  </div>
                  <p className="mt-1.5 font-medium text-charcoal">{log.details}</p>
                  <p className="mt-0.5 text-[11px] text-muted font-mono truncate">
                    By {log.admin_email} • {log.entity_type}
                  </p>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-xs text-muted space-y-1">
                <p className="font-semibold text-navy">No Activity Logged Yet</p>
                <p>Administrative actions (status updates, creations, settings edits) appear here automatically.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
