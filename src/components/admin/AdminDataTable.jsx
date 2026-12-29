import {
  Search,
  Download,
  Plus,
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit2,
  Trash2,
  Radio,
  Archive,
  AlertCircle,
  Inbox,
} from 'lucide-react'
import { Button, Input, Select } from '../ui'

export default function AdminDataTable({
  title,
  subtitle,
  columns,
  items = [],
  total = 0,
  currentPage = 1,
  totalPages = 1,
  isLoading = false,
  error = '',
  searchTerm = '',
  statusFilter = 'all',
  statusOptions = [],
  onSearchChange,
  onStatusFilterChange,
  onPageChange,
  onExportCsv,
  onCreateNew,
  createButtonLabel = 'Create New',
  onViewRecord,
  onEditRecord,
  onDeleteRecord,
  onTogglePublish, // Workshops & Announcements publish/unpublish
  onArchiveRecord, // Announcements archive
}) {
  return (
    <div className="border border-line bg-white shadow-rest animate-fade-in">
      {/* Table Header & Controls Bar */}
      <div className="p-6 border-b border-line space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">PostgreSQL Live Collection</span>
            <h2 className="type-title text-navy mt-1">{title}</h2>
            {subtitle && <p className="type-small text-muted">{subtitle}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onExportCsv && (
              <Button
                variant="secondary"
                size="sm"
                icon={Download}
                onClick={onExportCsv}
                disabled={isLoading}
                title="Export records to CSV spreadsheet"
              >
                Export CSV
              </Button>
            )}

            {onCreateNew && (
              <Button
                variant="primary"
                size="sm"
                icon={Plus}
                onClick={onCreateNew}
                disabled={isLoading}
              >
                {createButtonLabel}
              </Button>
            )}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
          <div className="w-full sm:w-80">
            <Input
              icon={Search}
              placeholder={`Search ${title.toLowerCase()}...`}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="!py-2 !text-xs"
            />
          </div>

          {statusOptions.length > 0 && (
            <div className="w-full sm:w-52">
              <Select
                value={statusFilter}
                onChange={(e) => onStatusFilterChange(e.target.value)}
                options={[{ value: 'all', label: 'All Statuses' }, ...statusOptions]}
                placeholder=""
                className="!py-2 !text-xs"
              />
            </div>
          )}
        </div>

        {/* Database Error Alert */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs font-semibold text-red-900"
          >
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Responsive Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs" role="table">
          <thead>
            <tr className="border-b border-line bg-ivory/70 text-[11px] font-bold uppercase tracking-wider text-muted font-heading">
              {columns.map((col) => (
                <th key={col.key} className={`py-3.5 px-4 whitespace-nowrap ${col.className || ''}`}>
                  {col.label}
                </th>
              ))}
              <th className="py-3.5 px-4 text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-line text-charcoal">
            {isLoading ? (
              // Loading Skeleton Rows
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={`skeleton-${idx}`} aria-hidden="true">
                  {columns.map((col) => (
                    <td key={col.key} className="py-4 px-4">
                      <div className="h-3.5 w-3/4 animate-pulse rounded-xs bg-navy/10" />
                    </td>
                  ))}
                  <td className="py-4 px-4 text-right">
                    <div className="ml-auto h-4 w-20 animate-pulse rounded-xs bg-navy/10" />
                  </td>
                </tr>
              ))
            ) : items.length > 0 ? (
              items.map((row) => (
                <tr key={row.dbId || row.id} className="hover:bg-ivory/50 transition-colors">
                  {columns.map((col) => {
                    const value = row[col.key]

                    // Custom Status Pill
                    if (col.key === 'status' && !col.render) {
                      return (
                        <td key={col.key} className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-xs ${
                              value === 'Approved' ||
                              value === 'Confirmed' ||
                              value === 'Active' ||
                              value === 'Published' ||
                              value === 'Completed' ||
                              value === 'Replied'
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : value === 'Pending' ||
                                  value === 'Upcoming' ||
                                  value === 'Waitlisted' ||
                                  value === 'Draft'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : value === 'Rejected' || value === 'Cancelled'
                                ? 'bg-red-50 text-red-800 border border-red-200'
                                : value === 'Under Review' ||
                                  value === 'In Progress' ||
                                  value === 'Read'
                                ? 'bg-navy/10 text-navy border border-navy/20'
                                : 'bg-surface text-charcoal border border-line'
                            }`}
                          >
                            {value}
                          </span>
                        </td>
                      )
                    }

                    // Custom Published Toggle Cell
                    if (col.key === 'isPublished') {
                      return (
                        <td key={col.key} className="py-3.5 px-4 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onTogglePublish && onTogglePublish(row)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition-colors ${
                              value
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                : row.status === 'Archived'
                                ? 'bg-surface text-muted border border-line hover:bg-ivory'
                                : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
                            }`}
                            title={value ? 'Click to unpublish' : 'Click to publish'}
                          >
                            <Radio
                              className={`size-3 ${value ? 'text-emerald-600' : 'text-muted'}`}
                              aria-hidden="true"
                            />
                            <span>
                              {value ? 'Published' : row.status === 'Archived' ? 'Archived' : 'Draft'}
                            </span>
                          </button>
                        </td>
                      )
                    }

                    return (
                      <td key={col.key} className={`py-3.5 px-4 ${col.className || ''}`}>
                        {col.render ? col.render(row) : value ?? '—'}
                      </td>
                    )
                  })}

                  {/* Actions Column */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      {onViewRecord && (
                        <button
                          type="button"
                          onClick={() => onViewRecord(row)}
                          className="p-1.5 text-navy hover:text-gold hover:bg-navy/5 rounded-xs transition-colors"
                          title="Inspect full record & notes"
                          aria-label={`View details for ${row.id}`}
                        >
                          <Eye className="size-4" aria-hidden="true" />
                        </button>
                      )}

                      {onEditRecord && (
                        <button
                          type="button"
                          onClick={() => onEditRecord(row)}
                          className="p-1.5 text-navy hover:text-gold hover:bg-navy/5 rounded-xs transition-colors"
                          title="Edit record"
                          aria-label={`Edit ${row.id}`}
                        >
                          <Edit2 className="size-4" aria-hidden="true" />
                        </button>
                      )}

                      {onArchiveRecord && row.status !== 'Archived' && (
                        <button
                          type="button"
                          onClick={() => onArchiveRecord(row)}
                          className="p-1.5 text-amber-700 hover:text-amber-900 hover:bg-amber-50 rounded-xs transition-colors"
                          title="Archive notice"
                          aria-label={`Archive ${row.id}`}
                        >
                          <Archive className="size-4" aria-hidden="true" />
                        </button>
                      )}

                      {onDeleteRecord && (
                        <button
                          type="button"
                          onClick={() => onDeleteRecord(row)}
                          className="p-1.5 text-red-700 hover:text-red-900 hover:bg-red-50 rounded-xs transition-colors"
                          title="Delete record permanently"
                          aria-label={`Delete ${row.id}`}
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="py-14 px-4 text-center">
                  <Inbox className="size-8 text-gold/70 mx-auto mb-2" aria-hidden="true" />
                  <p className="font-heading text-sm font-semibold text-navy">
                    No Records Found
                  </p>
                  <p className="text-xs text-muted mt-1 max-w-md mx-auto">
                    {searchTerm || statusFilter !== 'all'
                      ? 'No database entries match your active search query or status filter.'
                      : 'There are currently no records stored in this collection.'}
                  </p>
                  {(searchTerm || statusFilter !== 'all') && (
                    <button
                      type="button"
                      onClick={() => {
                        onSearchChange('')
                        onStatusFilterChange('all')
                      }}
                      className="mt-3 text-xs font-semibold text-navy underline hover:text-gold"
                    >
                      Clear Search & Filters
                    </button>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted bg-ivory/40">
        <div>
          Showing <strong>{items.length}</strong> of <strong>{total}</strong> database entries (Page{' '}
          {currentPage} of {totalPages})
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            icon={ChevronLeft}
            disabled={currentPage <= 1 || isLoading}
            onClick={() => onPageChange(currentPage - 1)}
          >
            Previous
          </Button>

          <span className="px-2 font-mono font-semibold text-navy">
            {currentPage} / {totalPages}
          </span>

          <Button
            variant="ghost"
            size="sm"
            iconRight={ChevronRight}
            disabled={currentPage >= totalPages || isLoading}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
