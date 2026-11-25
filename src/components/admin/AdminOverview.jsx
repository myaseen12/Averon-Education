import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Presentation,
  TrendingUp,
  ArrowRight,
  RotateCcw,
} from 'lucide-react'
import { Button } from '../ui'
import { isSupabaseConfigured } from '../../lib/supabase'

export default function AdminOverview({
  analytics,
  onNavigateTab,
  onReviewInquiry,
  onResetDemoData,
}) {
  const {
    totalRequests = 0,
    pendingRequests = 0,
    approvedRequests = 0,
    rejectedRequests = 0,
    upcomingWorkshopsCount = 0,
    monthlyTrends = [],
    recentInquiries = [],
  } = analytics || {}

  // Calculate maximum monthly total for proportional bar heights
  const maxTrend = Math.max(...monthlyTrends.map((t) => t.total), 1)

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="border border-line bg-white p-6 shadow-rest sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Executive Console</span>
            <h2 className="type-title mt-1 text-navy">
              Overview & Academic Analytics
            </h2>
            <p className="type-small mt-1 text-muted">
              Real-time monitoring of candidate submissions, active workshops, and institutional requests.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              icon={RotateCcw}
              onClick={onResetDemoData}
              title="Reset sample data"
            >
              Reset Demo Records
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onNavigateTab('admissions')}
              iconRight={ArrowRight}
            >
              Review Admissions
            </Button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {/* Total Requests */}
        <div className="border border-line bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-heading">
              Total Inquiries
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-navy/5 text-navy">
              <FileText className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-navy">{totalRequests}</p>
          <p className="mt-1 text-[11px] text-muted">Across all service channels</p>
        </div>

        {/* Pending Requests */}
        <div className="border border-amber-200 bg-amber-50/40 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 font-heading">
              Pending Review
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-amber-100 text-amber-800">
              <Clock className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-amber-900">{pendingRequests}</p>
          <p className="mt-1 text-[11px] text-amber-800">Requires adviser assignment</p>
        </div>

        {/* Approved Requests */}
        <div className="border border-emerald-200 bg-emerald-50/40 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 font-heading">
              Approved
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-emerald-900">{approvedRequests}</p>
          <p className="mt-1 text-[11px] text-emerald-800">In consultation / completed</p>
        </div>

        {/* Rejected Requests */}
        <div className="border border-red-200 bg-red-50/40 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-900 font-heading">
              Rejected / Closed
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-red-100 text-red-800">
              <XCircle className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-red-900">{rejectedRequests}</p>
          <p className="mt-1 text-[11px] text-red-800">Ineligible or duplicate</p>
        </div>

        {/* Upcoming Workshops */}
        <div className="border border-line bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted font-heading">
              Upcoming Workshops
            </span>
            <div className="flex size-8 items-center justify-center rounded-xs bg-navy/5 text-navy">
              <Presentation className="size-4" />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-bold text-navy">{upcomingWorkshopsCount}</p>
          <p className="mt-1 text-[11px] text-muted">Active published sessions</p>
        </div>
      </div>

      {/* Two Column Layout: Monthly Request Trends & Infrastructure Status */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Monthly Request Trends */}
        <div className="border border-line bg-white p-6 shadow-rest lg:col-span-7">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <span className="type-eyebrow">Academic Demand</span>
              <h3 className="font-heading text-base font-bold text-navy mt-1">
                Monthly Request Trends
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

          {/* Bar Chart Visualization */}
          <div className="mt-8 flex items-end justify-between gap-3 h-48 pt-6 border-b border-line">
            {monthlyTrends.map((trend) => {
              const heightPercent = Math.round((trend.total / maxTrend) * 100)
              return (
                <div key={trend.month} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="text-[10px] font-bold text-navy opacity-0 group-hover:opacity-100 transition-opacity">
                    {trend.total}
                  </div>
                  <div
                    className="w-full max-w-[36px] bg-navy/15 rounded-t-xs transition-all duration-300 relative group-hover:bg-navy/25 flex flex-col justify-end overflow-hidden"
                    style={{ height: `${Math.max(15, heightPercent)}%` }}
                  >
                    {/* Approved Portion */}
                    <div
                      className="w-full bg-emerald-600"
                      style={{ height: `${(trend.approved / trend.total) * 100}%` }}
                      title={`Approved: ${trend.approved}`}
                    />
                    {/* Pending Portion */}
                    <div
                      className="w-full bg-amber-500"
                      style={{ height: `${(trend.pending / trend.total) * 100}%` }}
                      title={`Pending: ${trend.pending}`}
                    />
                  </div>
                  <span className="text-xs font-semibold text-muted group-hover:text-navy transition-colors font-mono">
                    {trend.month}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1">
              <TrendingUp className="size-3.5 text-gold" />
              <span>Current Term Trend: Positive inquiry velocity</span>
            </span>
            <span>Recorded over 2026 Academic Cycle</span>
          </div>
        </div>

        {/* Database & Infrastructure Status */}
        <div className="border border-line bg-white p-6 shadow-rest lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <span className="type-eyebrow">Backend Health</span>
                <h3 className="font-heading text-base font-bold text-navy mt-1">
                  Database & Auth Infrastructure
                </h3>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full ${
                  isSupabaseConfigured
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                }`}
              >
                <span className={`size-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-600' : 'bg-amber-500'}`} />
                {isSupabaseConfigured ? 'Supabase Connected' : 'Local Standby'}
              </span>
            </div>

            <div className="mt-5 space-y-4 text-xs text-charcoal">
              <div className="p-3 border border-line bg-surface/40 rounded-xs">
                <span className="font-semibold text-navy block">Security Configuration:</span>
                <p className="mt-1 text-muted leading-relaxed">
                  Row-level security (RLS) and Supabase Auth schemas ready. Admin endpoints require verified authorization tokens.
                </p>
              </div>

              <div className="p-3 border border-line bg-surface/40 rounded-xs">
                <span className="font-semibold text-navy block">Storage Bucket Integration:</span>
                <p className="mt-1 text-muted leading-relaxed">
                  Private bucket <code>inquiry-documents</code> configured for applicant transcript and assignment attachments.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs">
            <span className="text-muted">Storage Engine:</span>
            <span className="font-mono font-semibold text-navy">
              {isSupabaseConfigured ? 'PostgreSQL 15 (Supabase)' : 'Session Storage (Local Sandbox)'}
            </span>
          </div>
        </div>
      </div>

      {/* Recent Inquiries Stream */}
      <div className="border border-line bg-white p-6 shadow-rest">
        <div className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Live Activity</span>
            <h3 className="font-heading text-base font-bold text-navy mt-1">
              Recent Candidate Inquiries
            </h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigateTab('admissions')}
            iconRight={ArrowRight}
          >
            View All Requests
          </Button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs" role="table">
            <thead>
              <tr className="border-b border-line text-[11px] font-bold uppercase tracking-wider text-muted">
                <th className="pb-3 pr-4">Reference</th>
                <th className="pb-3 pr-4">Channel</th>
                <th className="pb-3 pr-4">Candidate / Sender</th>
                <th className="pb-3 pr-4">Subject / Program</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-charcoal">
              {recentInquiries.map((row) => (
                <tr key={row.id} className="hover:bg-ivory/50 transition-colors">
                  <td className="py-3 pr-4 font-mono font-bold text-navy">
                    {row.id}
                  </td>
                  <td className="py-3 pr-4">
                    <span className="inline-block rounded-xs bg-navy/5 px-2 py-0.5 text-[10px] font-semibold text-navy">
                      {row.type}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-navy">{row.fullName || row.name}</p>
                    <p className="text-[11px] text-muted font-mono">{row.email}</p>
                  </td>
                  <td className="py-3 pr-4 max-w-xs truncate">
                    {row.programSubject || row.subject || row.examDetails || 'General Inquiry'}
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.date}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded-xs ${
                        row.status === 'Approved' || row.status === 'Confirmed'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : row.status === 'Pending'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : row.status === 'Rejected'
                          ? 'bg-red-50 text-red-800 border border-red-200'
                          : 'bg-navy/10 text-navy border border-navy/20'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onReviewInquiry(row)}
                      className="text-xs font-semibold text-navy hover:text-gold transition-colors"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
