import { useEffect, useState } from 'react'
import AdminLogin from '../components/admin/AdminLogin'
import AdminHeader from '../components/admin/AdminHeader'
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminOverview from '../components/admin/AdminOverview'
import AdminDataTable from '../components/admin/AdminDataTable'
import AdminServicesView from '../components/admin/AdminServicesView'
import AdminSettingsView from '../components/admin/AdminSettingsView'
import AdminDetailModal from '../components/admin/AdminDetailModal'
import AdminFormModal from '../components/admin/AdminFormModal'
import AdminConfirmModal from '../components/admin/AdminConfirmModal'

import { getAdminSession, adminSignOut } from '../lib/adminAuth'
import {
  getDashboardAnalytics,
  getCollectionRecords,
  updateRecordStatus,
  updateRecord,
  createRecord,
  deleteRecord,
  toggleAnnouncementPublish,
  exportToCsv,
  resetDemoData,
  getWebsiteSettings,
  updateWebsiteSettings,
} from '../lib/adminData'
import { site } from '../lib/site'
import { isSupabaseConfigured } from '../lib/supabase'
import { fetchAdminStats, fetchRemoteTableRecords } from '../lib/supabaseService'

const TAB_TO_COLLECTION = {
  admissions: 'admissionRequests',
  assignments: 'assignmentRequests',
  examinations: 'examinationInquiries',
  examSchedules: 'examSchedules',
  workshops: 'workshops',
  registrations: 'workshopRegistrations',
  announcements: 'announcements',
  messages: 'contactMessages',
}

export default function AdminPage() {
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoadingAuth, setIsLoadingAuth] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  // Table queries state
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize] = useState(6)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  // Remote Supabase Data State
  const [remoteAnalytics, setRemoteAnalytics] = useState(null)
  const [remoteTableData, setRemoteTableData] = useState(null)
  const [isLoadingTableData, setIsLoadingTableData] = useState(false)

  // Modals state
  const [detailModal, setDetailModal] = useState({ isOpen: false, record: null, collectionKey: '' })
  const [formModal, setFormModal] = useState({ isOpen: false, mode: 'create', type: 'workshop', data: null, collectionKey: '' })
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, id: null, collectionKey: '', title: '', message: '' })

  // Document Title
  useEffect(() => {
    document.title = `Admin Console | ${site.name}`
  }, [])

  // Check auth session
  useEffect(() => {
    async function checkAuth() {
      setIsLoadingAuth(true)
      const session = await getAdminSession()
      if (session) {
        setCurrentUser(session.user)
      } else {
        setCurrentUser(null)
      }
      setIsLoadingAuth(false)
    }
    checkAuth()
  }, [])

  // Fetch real Supabase dashboard analytics if configured
  useEffect(() => {
    if (!currentUser || !isSupabaseConfigured) return
    let isMounted = true
    async function loadStats() {
      const stats = await fetchAdminStats()
      if (isMounted && stats) {
        setRemoteAnalytics(stats)
      }
    }
    loadStats()
    return () => {
      isMounted = false
    }
  }, [currentUser, refreshTrigger])

  // Fetch real Supabase table records for active tab
  useEffect(() => {
    const collectionKey = TAB_TO_COLLECTION[activeTab]
    if (!currentUser || !isSupabaseConfigured || !collectionKey) {
      return
    }

    let isMounted = true
    async function loadTable() {
      setIsLoadingTableData(true)
      const res = await fetchRemoteTableRecords(collectionKey, {
        search: searchTerm,
        statusFilter,
        page: currentPage,
        pageSize,
      })
      if (isMounted) {
        if (res) {
          setRemoteTableData({ ...res, collectionKey })
        }
        setIsLoadingTableData(false)
      }
    }
    loadTable()
    return () => {
      isMounted = false
    }
  }, [activeTab, searchTerm, statusFilter, currentPage, pageSize, refreshTrigger, currentUser])

  const handleSelectTab = (tab) => {
    setActiveTab(tab)
    setSearchTerm('')
    setStatusFilter('all')
    setCurrentPage(1)
  }

  const triggerRefresh = () => setRefreshTrigger((prev) => prev + 1)

  // Analytics & Counts (Supabase live metrics merged with defaults)
  const localAnalytics = getDashboardAnalytics()
  const analytics = remoteAnalytics
    ? {
        ...localAnalytics,
        ...remoteAnalytics,
      }
    : localAnalytics

  const sidebarCounts = {
    admissions: remoteAnalytics
      ? remoteAnalytics.pendingRequests
      : getCollectionRecords('admissionRequests', { statusFilter: 'Pending' }).total,
    assignments: getCollectionRecords('assignmentRequests', { statusFilter: 'Pending' }).total,
    examinations: getCollectionRecords('examinationInquiries', { statusFilter: 'Pending' }).total,
    messages: getCollectionRecords('contactMessages', { statusFilter: 'Pending' }).total,
  }

  // Auth Handlers
  const handleSignOut = async () => {
    await adminSignOut()
    setCurrentUser(null)
  }

  // Record Interaction Handlers
  const handleViewDetail = (record, collectionKey = 'admissionRequests') => {
    setDetailModal({
      isOpen: true,
      record,
      collectionKey: record.type ? `${record.type.toLowerCase()}Requests` : collectionKey,
    })
  }

  const handleStatusChange = async (id, newStatus) => {
    if (detailModal.collectionKey) {
      await updateRecordStatus(detailModal.collectionKey, id, newStatus)
      triggerRefresh()
    }
  }

  const handleSaveNotes = async (id, notes) => {
    if (detailModal.collectionKey) {
      await updateRecord(detailModal.collectionKey, id, { notes })
      triggerRefresh()
    }
  }

  const handleDeletePrompt = (collectionKey, record) => {
    setConfirmModal({
      isOpen: true,
      id: record.id,
      collectionKey,
      title: `Delete ${record.id}?`,
      message: `Are you sure you want to permanently delete this ${collectionKey.slice(0, -1)} entry? This action cannot be reversed.`,
    })
  }

  const handleConfirmDelete = async () => {
    if (confirmModal.collectionKey && confirmModal.id) {
      await deleteRecord(confirmModal.collectionKey, confirmModal.id)
      setConfirmModal({ isOpen: false, id: null, collectionKey: '', title: '', message: '' })
      triggerRefresh()
    }
  }

  const handleFormSubmit = async (formData) => {
    const { collectionKey, mode } = formModal

    if (collectionKey === 'services') {
      // Handle included points splitting
      const included = formData.includedRaw
        ? formData.includedRaw.split('\n').map((s) => s.trim()).filter(Boolean)
        : formData.included || []

      await updateRecord('services', formData.id, {
        ...formData,
        included,
      })
    } else if (mode === 'create') {
      await createRecord(collectionKey, formData)
    } else {
      await updateRecord(collectionKey, formData.id, formData)
    }

    setFormModal({ isOpen: false, mode: 'create', type: 'workshop', data: null, collectionKey: '' })
    triggerRefresh()
  }

  // Handle Announcement Publish Toggle
  const handleTogglePublish = async (id) => {
    await toggleAnnouncementPublish(id)
    triggerRefresh()
  }

  // Handle Reset Demo Records
  const handleResetData = () => {
    if (confirm('Reset all sample admissions, workshops, and inquiries to their original baseline?')) {
      resetDemoData()
      triggerRefresh()
    }
  }

  // Handle Website Settings
  const websiteSettings = getWebsiteSettings()
  const handleSaveSettings = async (newSettings) => {
    await updateWebsiteSettings(newSettings)
    triggerRefresh()
  }

  // Loading state
  if (isLoadingAuth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
          <p className="text-xs font-semibold text-navy">Verifying Administrative Access...</p>
        </div>
      </div>
    )
  }

  // If unauthenticated: Secure Login Gate
  if (!currentUser) {
    return <AdminLogin onLoginSuccess={(user) => setCurrentUser(user)} />
  }

  // Helper to fetch collection data for active data tables
  const fetchTableData = (collectionKey) => {
    if (isSupabaseConfigured && remoteTableData && remoteTableData.collectionKey === collectionKey) {
      return remoteTableData
    }
    return getCollectionRecords(collectionKey, {
      search: searchTerm,
      statusFilter,
      page: currentPage,
      pageSize,
    })
  }

  // Render current active tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <AdminOverview
            analytics={analytics}
            onNavigateTab={setActiveTab}
            onReviewInquiry={(inq) => handleViewDetail(inq, 'admissionRequests')}
            onResetDemoData={handleResetData}
          />
        )

      case 'admissions': {
        const { items, total, totalPages } = fetchTableData('admissionRequests')
        return (
          <AdminDataTable
            title="Admission Requests"
            subtitle="Prospective students seeking course entry guidance, application review, and registration information."
            collectionKey="admissionRequests"
            items={items}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            isLoading={isLoadingTableData}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Pending', label: 'Pending' },
              { value: 'Under Review', label: 'Under Review' },
              { value: 'Approved', label: 'Approved' },
              { value: 'Rejected', label: 'Rejected' },
            ]}
            onExportCsv={() => exportToCsv('bz-admission-requests', items)}
            columns={[
              { key: 'id', label: 'Reference', className: 'font-mono font-bold text-navy' },
              {
                key: 'candidate',
                label: 'Candidate',
                render: (row) => (
                  <div>
                    <p className="font-semibold text-navy">{row.fullName}</p>
                    <p className="text-[11px] text-muted font-mono">{row.email}</p>
                  </div>
                ),
              },
              { key: 'programSubject', label: 'Preferred Program / Field' },
              { key: 'date', label: 'Date', className: 'text-muted' },
              { key: 'status', label: 'Status' },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'admissionRequests')}
            onDeleteRecord={(r) => handleDeletePrompt('admissionRequests', r)}
          />
        )
      }

      case 'assignments': {
        const { items, total, totalPages } = fetchTableData('assignmentRequests')
        return (
          <AdminDataTable
            title="Assignment Support Requests"
            subtitle="Academic tutoring, structural feedback, proofreading, and concept explanations."
            collectionKey="assignmentRequests"
            items={items}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            isLoading={isLoadingTableData}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Pending', label: 'Pending' },
              { value: 'Under Review', label: 'Under Review' },
              { value: 'Approved', label: 'Approved' },
              { value: 'Completed', label: 'Completed' },
              { value: 'Rejected', label: 'Rejected' },
            ]}
            onExportCsv={() => exportToCsv('bz-assignment-requests', items)}
            columns={[
              { key: 'id', label: 'Reference', className: 'font-mono font-bold text-navy' },
              {
                key: 'student',
                label: 'Student',
                render: (row) => (
                  <div>
                    <p className="font-semibold text-navy">{row.fullName}</p>
                    <p className="text-[11px] text-muted font-mono">{row.email}</p>
                  </div>
                ),
              },
              {
                key: 'subjectTopic',
                label: 'Subject & Topic',
                render: (row) => (
                  <div>
                    <p className="font-medium text-navy">{row.subject}</p>
                    <p className="text-[11px] text-muted truncate max-w-xs">{row.topic}</p>
                  </div>
                ),
              },
              { key: 'helpType', label: 'Help Type' },
              { key: 'deadline', label: 'Deadline', className: 'text-muted font-mono' },
              { key: 'status', label: 'Status' },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'assignmentRequests')}
            onDeleteRecord={(r) => handleDeletePrompt('assignmentRequests', r)}
          />
        )
      }

      case 'examinations': {
        const { items, total, totalPages } = fetchTableData('examinationInquiries')
        return (
          <AdminDataTable
            title="Examination Inquiries"
            subtitle="Coordination support, assessment scheduling, and special accommodation requests."
            collectionKey="examinationInquiries"
            items={items}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            isLoading={isLoadingTableData}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Pending', label: 'Pending' },
              { value: 'Approved', label: 'Approved' },
              { value: 'Rejected', label: 'Rejected' },
            ]}
            onExportCsv={() => exportToCsv('bz-exam-inquiries', items)}
            columns={[
              { key: 'id', label: 'Reference', className: 'font-mono font-bold text-navy' },
              {
                key: 'candidate',
                label: 'Candidate',
                render: (row) => (
                  <div>
                    <p className="font-semibold text-navy">{row.fullName}</p>
                    <p className="text-[11px] text-muted font-mono">{row.email}</p>
                  </div>
                ),
              },
              { key: 'examDetails', label: 'Subject / Qualification Specification' },
              { key: 'preferredDate', label: 'Target Window', className: 'text-muted' },
              { key: 'status', label: 'Status' },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'examinationInquiries')}
            onDeleteRecord={(r) => handleDeletePrompt('examinationInquiries', r)}
          />
        )
      }

      case 'examSchedules': {
        const { items, total, totalPages } = fetchTableData('examSchedules')
        return (
          <AdminDataTable
            title="Exam Schedules"
            subtitle="Schedule dates, awarding bodies, and registration cutoffs."
            collectionKey="examSchedules"
            items={items}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            isLoading={isLoadingTableData}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Upcoming', label: 'Upcoming' },
              { value: 'Active', label: 'Active' },
              { value: 'Archived', label: 'Archived' },
            ]}
            onCreateNew={() =>
              setFormModal({
                isOpen: true,
                mode: 'create',
                type: 'examSchedule',
                data: null,
                collectionKey: 'examSchedules',
              })
            }
            createButtonLabel="Add Exam Schedule"
            onExportCsv={() => exportToCsv('bz-exam-schedules', items)}
            columns={[
              { key: 'id', label: 'Code', className: 'font-mono font-bold text-navy' },
              { key: 'examTitle', label: 'Assessment Title' },
              { key: 'awardingBody', label: 'Awarding Body' },
              { key: 'registrationDeadline', label: 'Deadline', className: 'font-mono text-muted' },
              { key: 'examWindow', label: 'Window' },
              { key: 'status', label: 'Status' },
            ]}
            onEditRecord={(r) =>
              setFormModal({
                isOpen: true,
                mode: 'edit',
                type: 'examSchedule',
                data: r,
                collectionKey: 'examSchedules',
              })
            }
            onDeleteRecord={(r) => handleDeletePrompt('examSchedules', r)}
          />
        )
      }

      case 'workshops': {
        const { items, total, totalPages } = fetchTableData('workshops')
        return (
          <AdminDataTable
            title="Workshop Management"
            subtitle="Curate academic workshops, seminar agendas, and virtual classroom logistics."
            collectionKey="workshops"
            items={items}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            isLoading={isLoadingTableData}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Published', label: 'Published' },
              { value: 'Draft', label: 'Draft' },
              { value: 'Archived', label: 'Archived' },
            ]}
            onCreateNew={() =>
              setFormModal({
                isOpen: true,
                mode: 'create',
                type: 'workshop',
                data: null,
                collectionKey: 'workshops',
              })
            }
            createButtonLabel="Create Workshop"
            onExportCsv={() => exportToCsv('bz-workshops', items)}
            columns={[
              { key: 'id', label: 'Identifier', className: 'font-mono text-navy' },
              { key: 'title', label: 'Workshop Title', className: 'font-semibold text-navy max-w-xs' },
              { key: 'category', label: 'Category' },
              { key: 'date', label: 'Scheduled Date', className: 'text-muted' },
              {
                key: 'seats',
                label: 'Enrolled / Capacity',
                render: (r) => (
                  <span className="font-mono text-xs">
                    <strong>{r.registeredCount || 0}</strong> / {r.capacity || 30}
                  </span>
                ),
              },
              { key: 'status', label: 'Status' },
            ]}
            onEditRecord={(r) =>
              setFormModal({
                isOpen: true,
                mode: 'edit',
                type: 'workshop',
                data: r,
                collectionKey: 'workshops',
              })
            }
            onDeleteRecord={(r) => handleDeletePrompt('workshops', r)}
          />
        )
      }

      case 'registrations': {
        const { items, total, totalPages } = fetchTableData('workshopRegistrations')
        return (
          <AdminDataTable
            title="Workshop Registrations"
            subtitle="Attendee rosters and confirmation status for published workshops."
            collectionKey="workshopRegistrations"
            items={items}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            isLoading={isLoadingTableData}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Confirmed', label: 'Confirmed' },
              { value: 'Pending', label: 'Pending' },
              { value: 'Cancelled', label: 'Cancelled' },
            ]}
            onExportCsv={() => exportToCsv('bz-workshop-attendees', items)}
            columns={[
              { key: 'id', label: 'Ticket Code', className: 'font-mono font-bold text-navy' },
              {
                key: 'attendee',
                label: 'Attendee',
                render: (row) => (
                  <div>
                    <p className="font-semibold text-navy">{row.fullName}</p>
                    <p className="text-[11px] text-muted font-mono">{row.email}</p>
                  </div>
                ),
              },
              { key: 'workshopTitle', label: 'Registered Workshop' },
              { key: 'date', label: 'Registration Date', className: 'text-muted' },
              { key: 'status', label: 'Status' },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'workshopRegistrations')}
            onDeleteRecord={(r) => handleDeletePrompt('workshopRegistrations', r)}
          />
        )
      }

      case 'announcements': {
        const { items, total, totalPages } = fetchTableData('announcements')
        return (
          <AdminDataTable
            title="Announcements Management"
            subtitle="Official bulletins, admissions updates, and academic notices."
            collectionKey="announcements"
            items={items}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            isLoading={isLoadingTableData}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'published', label: 'Published Only' },
              { value: 'draft', label: 'Draft Only' },
            ]}
            onCreateNew={() =>
              setFormModal({
                isOpen: true,
                mode: 'create',
                type: 'announcement',
                data: null,
                collectionKey: 'announcements',
              })
            }
            createButtonLabel="Post Announcement"
            onExportCsv={() => exportToCsv('bz-announcements', items)}
            onTogglePublish={handleTogglePublish}
            columns={[
              { key: 'id', label: 'Reference', className: 'font-mono text-navy' },
              { key: 'title', label: 'Announcement Title', className: 'font-semibold text-navy max-w-sm' },
              { key: 'category', label: 'Category' },
              { key: 'date', label: 'Date', className: 'text-muted' },
              { key: 'isPublished', label: 'Public State' },
            ]}
            onEditRecord={(r) =>
              setFormModal({
                isOpen: true,
                mode: 'edit',
                type: 'announcement',
                data: r,
                collectionKey: 'announcements',
              })
            }
            onDeleteRecord={(r) => handleDeletePrompt('announcements', r)}
          />
        )
      }

      case 'messages': {
        const { items, total, totalPages } = fetchTableData('contactMessages')
        return (
          <AdminDataTable
            title="Contact Messages"
            subtitle="Direct inquiries received via the public /contact form."
            collectionKey="contactMessages"
            items={items}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            isLoading={isLoadingTableData}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={setSearchTerm}
            onStatusFilterChange={setStatusFilter}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Pending', label: 'Pending' },
              { value: 'Approved', label: 'Approved' },
              { value: 'Rejected', label: 'Rejected' },
            ]}
            onExportCsv={() => exportToCsv('bz-contact-messages', items)}
            columns={[
              { key: 'id', label: 'Reference', className: 'font-mono font-bold text-navy' },
              {
                key: 'sender',
                label: 'Sender',
                render: (row) => (
                  <div>
                    <p className="font-semibold text-navy">{row.fullName}</p>
                    <p className="text-[11px] text-muted font-mono">{row.email}</p>
                  </div>
                ),
              },
              { key: 'subject', label: 'Subject Focus' },
              { key: 'date', label: 'Date', className: 'text-muted' },
              { key: 'status', label: 'Status' },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'contactMessages')}
            onDeleteRecord={(r) => handleDeletePrompt('contactMessages', r)}
          />
        )
      }

      case 'services': {
        const servicesList = getCollectionRecords('services', { pageSize: 50 }).items
        return (
          <AdminServicesView
            services={servicesList}
            onEditService={(svc) =>
              setFormModal({
                isOpen: true,
                mode: 'edit',
                type: 'service',
                data: svc,
                collectionKey: 'services',
              })
            }
          />
        )
      }

      case 'settings':
        return (
          <AdminSettingsView
            settings={websiteSettings}
            onSaveSettings={handleSaveSettings}
            onResetDefaults={handleResetData}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Top Header */}
      <AdminHeader
        user={currentUser}
        onSignOut={handleSignOut}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
      />

      {/* Main Workspace: Sidebar + Dynamic Content Pane */}
      <div className="flex">
        {/* Navigation Sidebar */}
        <AdminSidebar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          counts={sidebarCounts}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {renderTabContent()}
        </main>
      </div>

      {/* Detail Inspection Modal */}
      {detailModal.isOpen && (
        <AdminDetailModal
          key={detailModal.record?.id || 'detail'}
          isOpen={detailModal.isOpen}
          record={detailModal.record}
          collectionKey={detailModal.collectionKey}
          onClose={() => setDetailModal({ isOpen: false, record: null, collectionKey: '' })}
          onStatusChange={handleStatusChange}
          onSaveNotes={handleSaveNotes}
        />
      )}

      {/* Create / Edit Form Modal */}
      {formModal.isOpen && (
        <AdminFormModal
          key={`${formModal.type}-${formModal.mode}-${formModal.data?.id || 'new'}`}
          isOpen={formModal.isOpen}
          mode={formModal.mode}
          type={formModal.type}
          initialData={formModal.data}
          onClose={() => setFormModal({ isOpen: false, mode: 'create', type: 'workshop', data: null, collectionKey: '' })}
          onSubmit={handleFormSubmit}
        />
      )}

      {/* Confirm Deletion Modal */}
      <AdminConfirmModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmModal({ isOpen: false, id: null, collectionKey: '', title: '', message: '' })}
      />
    </div>
  )
}
