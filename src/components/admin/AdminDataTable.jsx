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
  _pageSize = 6,
  isLoading = false,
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
  onTogglePublish, // for announcements
}) {

  return (
    <div className="border border-line bg-white shadow-rest animate-fade-in">
      {/* Table Header & Controls Bar */}
      <div className="p-6 border-b border-line space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Database Records</span>
            <h3 className="type-title text-navy mt-1">{title}</h3>
            {subtitle && <p className="type-small text-muted">{subtitle}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onExportCsv && (
              <Button
                variant="secondary"
                size="sm"
                icon={Download}
                onClick={onExportCsv}
                title="Export current view to CSV spreadsheet"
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
              className="!py-1.5 !text-xs"
            />
          </div>

          {statusOptions.length > 0 && (
            <div className="w-full sm:w-48">
              <Select
                value={statusFilter}
                onChange={(e) => onStatusFilterChange(e.target.value)}
                options={[{ value: 'all', label: 'All Statuses' }, ...statusOptions]}
                placeholder=""
                className="!py-1.5 !text-xs"
              />
            </div>
          )}
        </div>
      </div>

      {/* Table View */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs" role="table">
          <thead>
            <tr className="border-b border-line bg-surface/40 text-[11px] font-bold uppercase tracking-wider text-muted">
              {columns.map((col) => (
                <th key={col.key} className={`py-3.5 px-4 ${col.className || ''}`}>
                  {col.label}
                </th>
              ))}
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-charcoal">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length + 1} className="py-12 text-center text-xs text-navy font-semibold">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="size-6 animate-spin rounded-full border-2 border-gold border-t-transparent" />
                    <span>Loading database records...</span>
                  </div>
                </td>
              </tr>
            ) : items.length > 0 ? (
              items.map((row) => (
                <tr key={row.id} className="hover:bg-ivory/50 transition-colors">
                  {columns.map((col) => {
                    const value = row[col.key]

                    // Custom status cell
                    if (col.key === 'status') {
                      return (
                        <td key={col.key} className="py-3 px-4">
                          <span
                            className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded-xs ${
                              value === 'Approved' || value === 'Confirmed' || value === 'Active'
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : value === 'Pending' || value === 'Upcoming'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : value === 'Rejected' || value === 'Cancelled'
                                ? 'bg-red-50 text-red-800 border border-red-200'
                                : value === 'Under Review' || value === 'In Progress'
                                ? 'bg-navy/10 text-navy border border-navy/20'
                                : 'bg-surface text-charcoal border border-line'
                            }`}
                          >
                            {value}
                          </span>
                        </td>
                      )
                    }

                    // Custom published toggle cell (Announcements)
                    if (col.key === 'isPublished') {
                      return (
                        <td key={col.key} className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => onTogglePublish && onTogglePublish(row.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition-colors ${
                              value
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                : 'bg-surface text-muted border border-line hover:bg-ivory'
                            }`}
                            title="Click to toggle publish status"
                          >
                            <Radio className={`size-3 ${value ? 'text-emerald-600' : 'text-muted'}`} />
                            <span>{value ? 'Published' : 'Draft'}</span>
                          </button>
                        </td>
                      )
                    }

                    // Render custom formatter or raw string
                    return (
                      <td key={col.key} className={`py-3 px-4 ${col.className || ''}`}>
                        {col.render ? col.render(row) : (value ?? '—')}
                      </td>
                    )
                  })}

                  {/* Actions Column */}
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {onViewRecord && (
                        <button
                          type="button"
                          onClick={() => onViewRecord(row)}
                          className="p-1.5 text-navy hover:text-gold hover:bg-navy/5 rounded-xs transition-colors"
                          title="View Details"
                          aria-label={`View details for ${row.id}`}
                        >
                          <Eye className="size-4" />
                        </button>
                      )}

                      {onEditRecord && (
                        <button
                          type="button"
                          onClick={() => onEditRecord(row)}
                          className="p-1.5 text-navy hover:text-gold hover:bg-navy/5 rounded-xs transition-colors"
                          title="Edit Record"
                          aria-label={`Edit ${row.id}`}
                        >
                          <Edit2 className="size-4" />
                        </button>
                      )}

                      {onDeleteRecord && (
                        <button
                          type="button"
                          onClick={() => onDeleteRecord(row)}
                          className="p-1.5 text-red-700 hover:text-red-900 hover:bg-red-50 rounded-xs transition-colors"
                          title="Delete Record"
                          aria-label={`Delete ${row.id}`}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="py-12 text-center text-sm text-muted">
                  No records matching your search or active filter criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted">
        <div>
          Showing <strong>{items.length}</strong> of <strong>{total}</strong> entries (Page {currentPage} of {totalPages})
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            icon={ChevronLeft}
            disabled={currentPage <= 1}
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
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
