import { useCallback, useEffect, useState } from 'react'
import {
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'
import { CheckCircle2, AlertCircle, X, Image as ImageIcon } from 'lucide-react'

import AdminHeader from '../components/admin/AdminHeader'
import AdminSidebar from '../components/admin/AdminSidebar'
import { ADMIN_MODULES } from '../lib/adminModules'
import AdminOverview from '../components/admin/AdminOverview'
import AdminDataTable from '../components/admin/AdminDataTable'
import AdminServicesView from '../components/admin/AdminServicesView'
import AdminHomepageEditor from '../components/admin/AdminHomepageEditor'
import AdminMediaView from '../components/admin/AdminMediaView'
import AdminSettingsView from '../components/admin/AdminSettingsView'
import AdminSeoView from '../components/admin/AdminSeoView'
import AdminProfileView from '../components/admin/AdminProfileView'
import AdminDetailModal from '../components/admin/AdminDetailModal'
import AdminFormModal from '../components/admin/AdminFormModal'
import AdminConfirmModal from '../components/admin/AdminConfirmModal'

import { getAdminSession, adminSignOut } from '../lib/adminAuth'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import {
  fetchRemoteSiteSettings,
  updateRemoteSiteSettings,
} from '../lib/supabaseService'
import {
  fetchRealDashboardAnalytics,
  fetchAdminCollection,
  updateAdminRecordStatus,
  updateAdminRecordNotes,
  createAdminRecord,
  updateAdminRecord,
  deleteAdminRecord,
  logAdminActivity,
  exportAdminRecordsToCsv,
} from '../lib/supabaseAdminService'
import { verifiedServices } from '../lib/data'
import { useSiteConfig } from '../context/useSiteConfig'

const PATH_TO_MODULE = {
  '/admin/dashboard': 'overview',
  '/admin/dashboard/': 'overview',
  '/admin/dashboard/overview': 'overview',
  '/admin/dashboard/admissions': 'admissions',
  '/admin/dashboard/assignments': 'assignments',
  '/admin/dashboard/examinations': 'examinations',
  '/admin/dashboard/workshops': 'workshops',
  '/admin/dashboard/registrations': 'registrations',
  '/admin/dashboard/announcements': 'announcements',
  '/admin/dashboard/messages': 'messages',
  '/admin/dashboard/services': 'services',
  '/admin/dashboard/homepage': 'homepage',
  '/admin/dashboard/media': 'media',
  '/admin/dashboard/social': 'social',
  '/admin/dashboard/seo': 'seo',
  '/admin/dashboard/profile': 'profile',
}

const MODULE_TO_COLLECTION = {
  admissions: 'admissionRequests',
  assignments: 'assignmentRequests',
  examinations: 'examinationInquiries',
  workshops: 'workshops',
  registrations: 'workshopRegistrations',
  announcements: 'announcements',
  messages: 'contactMessages',
}

export default function AdminPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { config, remoteSyncCount, updateConfig } = useSiteConfig()
  const [settingsVersion, setSettingsVersion] = useState(0)

  const activeModule = PATH_TO_MODULE[location.pathname] || 'overview'
  const activeModuleMeta =
    ADMIN_MODULES.find((m) => m.id === activeModule) || ADMIN_MODULES[0]

  // Authentication & Gatekeeper State
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoadingAuth, setIsLoadingAuth] = useState(true)

  // Responsive Mobile Drawer
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  // Synchronize search & filter state cleanly when route changes
  const [prevModule, setPrevModule] = useState(activeModule)
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '')
  const [statusFilter, setStatusFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize] = useState(8)
  const [examSubView, setExamSubView] = useState('inquiries')

  const urlQuery = searchParams.get('q') || ''
  if (activeModule !== prevModule) {
    setPrevModule(activeModule)
    setSearchTerm(urlQuery)
    setStatusFilter('all')
    setCurrentPage(1)
    if (activeModule === 'examinations') setExamSubView('inquiries')
  }

  // Real Supabase Data State
  const [analytics, setAnalytics] = useState(null)
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(false)
  const [tableData, setTableData] = useState({
    items: [],
    total: 0,
    totalPages: 1,
    error: '',
  })
  const [isLoadingTable, setIsLoadingTable] = useState(false)
  const [refreshTick, setRefreshTick] = useState(0)

  // Services Catalog saving state
  const [isSavingService, setIsSavingService] = useState(false)
  const [serviceSaveError, setServiceSaveError] = useState('')
  const [serviceSaveSuccess, setServiceSaveSuccess] = useState('')

  // Global Toast Feedback
  const [toast, setToast] = useState({ type: '', message: '' })

  // Modals
  const [detailModal, setDetailModal] = useState({
    isOpen: false,
    record: null,
    collectionKey: '',
  })
  const [formModal, setFormModal] = useState({
    isOpen: false,
    mode: 'create',
    type: 'workshop',
    data: null,
    collectionKey: '',
  })
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    actionType: 'delete', // 'delete' | 'logout'
    id: null,
    collectionKey: '',
    title: '',
    subtitle: '',
    message: '',
    confirmText: 'Confirm',
    isProcessing: false,
  })

  const showToast = useCallback((type, message) => {
    setToast({ type, message })
    setTimeout(() => {
      setToast((prev) => (prev.message === message ? { type: '', message: '' } : prev))
    }, 4000)
  }, [])

  const triggerRefresh = useCallback(() => {
    setRefreshTick((t) => t + 1)
  }, [])

  // Dynamic Document Title
  useEffect(() => {
    document.title = `${activeModuleMeta.label} | BZ Education Admin`
  }, [activeModuleMeta.label])

  // Verify Authenticated Admin Session + Subscribe to Auth Changes
  useEffect(() => {
    let isMounted = true

    async function verifyAuth() {
      setIsLoadingAuth(true)
      const session = await getAdminSession()
      if (isMounted) {
        setCurrentUser(session?.user || null)
        setIsLoadingAuth(false)
      }
    }

    verifyAuth()

    let subscription = null
    if (isSupabaseConfigured && supabase) {
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!session) {
          setCurrentUser(null)
        }
      })
      subscription = data?.subscription
    }

    return () => {
      isMounted = false
      subscription?.unsubscribe()
    }
  }, [])

  // Sync Site Settings from Supabase once authenticated
  useEffect(() => {
    if (!currentUser) return
    let isMounted = true
    async function syncSettings() {
      const res = await fetchRemoteSiteSettings()
      if (isMounted && res.isRemote && res.data) {
        updateConfig(res.data)
        setSettingsVersion((v) => v + 1)
      }
    }
    syncSettings()
    return () => {
      isMounted = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser])

  // Fetch Real Dashboard Analytics & Sidebar Counts
  useEffect(() => {
    if (!currentUser) return
    let isMounted = true
    async function loadAnalytics() {
      setIsLoadingAnalytics(true)
      const res = await fetchRealDashboardAnalytics()
      if (isMounted) {
        if (res.success) {
          setAnalytics(res.analytics)
        }
        setIsLoadingAnalytics(false)
      }
    }
    loadAnalytics()
    return () => {
      isMounted = false
    }
  }, [currentUser, refreshTick])

  // Active collection for table-based views
  const activeCollectionKey =
    activeModule === 'examinations'
      ? examSubView === 'schedules'
        ? 'examSchedules'
        : 'examinationInquiries'
      : MODULE_TO_COLLECTION[activeModule] || null

  // Fetch Real Paginated Table Data when active collection changes
  useEffect(() => {
    if (!currentUser || !activeCollectionKey) return
    let isMounted = true
    async function loadCollection() {
      setIsLoadingTable(true)
      const res = await fetchAdminCollection(activeCollectionKey, {
        search: searchTerm,
        statusFilter,
        page: currentPage,
        pageSize,
      })
      if (isMounted) {
        setTableData({
          items: res.items || [],
          total: res.total || 0,
          totalPages: res.totalPages || 1,
          error: res.success ? '' : res.error || 'Failed to load database records.',
        })
        setIsLoadingTable(false)
      }
    }
    loadCollection()
    return () => {
      isMounted = false
    }
  }, [currentUser, activeCollectionKey, searchTerm, statusFilter, currentPage, pageSize, refreshTick])

  // Logout Flow
  const handleRequestLogout = () => {
    setConfirmModal({
      isOpen: true,
      actionType: 'logout',
      id: null,
      collectionKey: '',
      title: 'Sign Out of Admin Console?',
      subtitle: 'Terminate active Supabase session',
      message:
        'You will be signed out of the BZ Education Administrative Console and returned to the login gate.',
      confirmText: 'Confirm Logout',
      isProcessing: false,
    })
  }

  const executeConfirmAction = async () => {
    if (confirmModal.actionType === 'logout') {
      setConfirmModal((prev) => ({ ...prev, isProcessing: true }))
      await adminSignOut()
      setCurrentUser(null)
      setConfirmModal((prev) => ({ ...prev, isOpen: false, isProcessing: false }))
      navigate('/admin/login', { replace: true })
      return
    }

    if (confirmModal.actionType === 'delete' && confirmModal.collectionKey && confirmModal.id) {
      setConfirmModal((prev) => ({ ...prev, isProcessing: true }))
      const res = await deleteAdminRecord(confirmModal.collectionKey, confirmModal.id)
      setConfirmModal((prev) => ({ ...prev, isOpen: false, isProcessing: false }))
      if (res.success) {
        showToast('success', 'Record permanently deleted from PostgreSQL.')
        triggerRefresh()
      } else {
        showToast('error', res.error || 'Failed to delete record.')
      }
    }
  }

  // Detail Inspection & Status/Notes Handlers
  const handleViewDetail = (record, collectionKey) => {
    setDetailModal({
      isOpen: true,
      record,
      collectionKey: record.collectionKey || collectionKey,
    })
  }

  const handleStatusChange = async (dbId, newStatus, explicitCollectionKey = null) => {
    const targetCollection = explicitCollectionKey || detailModal.collectionKey
    if (!targetCollection) return { success: false, error: 'Missing collection reference.' }
    const res = await updateAdminRecordStatus(targetCollection, dbId, newStatus)
    if (res.success) {
      showToast('success', `Status updated to "${newStatus}".`)
      triggerRefresh()
    } else {
      showToast('error', res.error || 'Failed to update record status.')
    }
    return res
  }

  const handleSaveNotes = async (dbId, notes) => {
    if (!detailModal.collectionKey) return { success: false, error: 'Missing collection reference.' }
    const res = await updateAdminRecordNotes(detailModal.collectionKey, dbId, notes)
    if (res.success) {
      showToast('success', 'Internal admin notes saved.')
      triggerRefresh()
    } else {
      showToast('error', res.error || 'Failed to save internal notes.')
    }
    return res
  }

  const handleDeletePrompt = (collectionKey, record) => {
    setConfirmModal({
      isOpen: true,
      actionType: 'delete',
      id: record.dbId || record.id,
      collectionKey,
      title: `Delete ${record.id}?`,
      subtitle: 'Permanent PostgreSQL deletion',
      message: `Are you sure you want to permanently delete "${record.title || record.fullName || record.examTitle || record.id}"? This operation cannot be undone.`,
      confirmText: 'Delete Permanently',
      isProcessing: false,
    })
  }

  // Publish / Unpublish & Archive Handlers
  const handleTogglePublish = async (row, collectionKey) => {
    const nextStatus = row.isPublished ? 'Draft' : 'Published'
    const res = await updateAdminRecordStatus(collectionKey, row.dbId || row.id, nextStatus)
    if (res.success) {
      showToast('success', `${row.title} set to ${nextStatus}.`)
      triggerRefresh()
    } else {
      showToast('error', res.error || 'Failed to toggle publication status.')
    }
  }

  const handleArchiveAnnouncement = async (row) => {
    const res = await updateAdminRecordStatus('announcements', row.dbId || row.id, 'Archived')
    if (res.success) {
      showToast('success', `Announcement "${row.title}" archived.`)
      triggerRefresh()
    } else {
      showToast('error', res.error || 'Failed to archive announcement.')
    }
  }

  // Export CSV (Queries ALL filtered rows from Supabase, not just current page)
  const handleExportCsv = async (collectionKey, filename) => {
    const res = await fetchAdminCollection(collectionKey, {
      search: searchTerm,
      statusFilter,
      exportAll: true,
    })
    if (!res.success) {
      showToast('error', res.error || 'Export query failed.')
      return
    }
    const exportRes = exportAdminRecordsToCsv(filename, res.items)
    if (exportRes.success) {
      showToast('success', `Exported ${exportRes.count} database records to CSV.`)
      await logAdminActivity({
        action: 'CSV_EXPORTED',
        entityType: collectionKey,
        details: `Exported ${exportRes.count} rows to ${filename}`,
      })
    } else {
      showToast('error', exportRes.error)
    }
  }

  // Save Site Settings (Homepage Editor, Social Media, SEO, Services Catalog)
  const handleSaveSiteSettings = async (partialSettings) => {
    const merged = { ...config, ...partialSettings }
    const res = await updateRemoteSiteSettings(merged)
    if (res.success) {
      updateConfig(merged)
      await logAdminActivity({
        action: 'SETTINGS_UPDATED',
        entityType: 'siteSettings',
        entityId: 'default_config',
        details: `Updated website configuration (${Object.keys(partialSettings).slice(0, 3).join(', ')})`,
      })
      showToast('success', 'Website configuration saved to Supabase.')
      triggerRefresh()
      return { success: true }
    }
    showToast('error', res.error || 'Failed to save configuration.')
    return { success: false, error: res.error }
  }

  // Active Services Catalog
  const activeServices =
    Array.isArray(config.servicesCatalog) && config.servicesCatalog.length > 0
      ? config.servicesCatalog
      : verifiedServices

  const handleDeleteService = async (service) => {
    setServiceSaveError('')
    setIsSavingService(true)
    const updatedList = activeServices.filter((s) => s.id !== service.id)
    const res = await handleSaveSiteSettings({ servicesCatalog: updatedList })
    setIsSavingService(false)
    if (res.success) {
      setServiceSaveSuccess(`Service "${service.title}" removed.`)
      setTimeout(() => setServiceSaveSuccess(''), 3000)
    } else {
      setServiceSaveError(res.error)
    }
  }

  // Handle Create / Edit Modal Submission
  const handleFormSubmit = async (formData) => {
    const { collectionKey, mode } = formModal

    if (collectionKey === 'services') {
      const included = formData.includedRaw
        ? formData.includedRaw.split('\n').map((s) => s.trim()).filter(Boolean)
        : formData.included || []

      const cleanedService = {
        id:
          formData.id ||
          formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40),
        index: formData.index || `0${activeServices.length + 1}`,
        title: formData.title.trim(),
        tag: formData.tag?.trim() || 'Academic Support',
        summary: formData.summary.trim(),
        fullDescription: formData.fullDescription.trim(),
        imageSrc: formData.imageSrc?.trim() || '',
        imageAlt: formData.title.trim(),
        complianceNote: formData.complianceNote?.trim() || null,
        included,
      }

      const nextServices =
        mode === 'create'
          ? [...activeServices, cleanedService]
          : activeServices.map((s) => (s.id === cleanedService.id ? cleanedService : s))

      setIsSavingService(true)
      const res = await handleSaveSiteSettings({ servicesCatalog: nextServices })
      setIsSavingService(false)
      if (res.success) {
        setFormModal({ isOpen: false, mode: 'create', type: 'workshop', data: null, collectionKey: '' })
        setServiceSaveSuccess('Services catalog saved to PostgreSQL.')
        setTimeout(() => setServiceSaveSuccess(''), 3000)
      }
      return res
    }

    const res =
      mode === 'create'
        ? await createAdminRecord(collectionKey, formData)
        : await updateAdminRecord(collectionKey, formData.dbId || formData.id, formData)

    if (res.success) {
      setFormModal({ isOpen: false, mode: 'create', type: 'workshop', data: null, collectionKey: '' })
      showToast(
        'success',
        mode === 'create' ? 'New record created in Supabase.' : 'Changes saved to Supabase.'
      )
      triggerRefresh()
    }
    return res
  }

  // Auth Verification Loader
  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
          <p className="text-xs font-semibold uppercase tracking-wider text-navy font-heading">
            Verifying Administrator Credentials...
          </p>
        </div>
      </div>
    )
  }

  // Strict Protected Route Guard -> Redirect unauthenticated users to /admin/login
  if (!currentUser) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  const renderModuleView = () => {
    switch (activeModule) {
      case 'overview':
        return (
          <AdminOverview
            analytics={analytics}
            isLoading={isLoadingAnalytics}
            onReviewInquiry={(inq) => handleViewDetail(inq, inq.collectionKey)}
            onQuickCreateWorkshop={() => {
              navigate('/admin/dashboard/workshops')
              setFormModal({
                isOpen: true,
                mode: 'create',
                type: 'workshop',
                data: null,
                collectionKey: 'workshops',
              })
            }}
            onQuickCreateAnnouncement={() => {
              navigate('/admin/dashboard/announcements')
              setFormModal({
                isOpen: true,
                mode: 'create',
                type: 'announcement',
                data: null,
                collectionKey: 'announcements',
              })
            }}
          />
        )

      case 'admissions':
        return (
          <AdminDataTable
            title="Admission Requests"
            subtitle="University admissions mentorship, prerequisite assessments, and document reviews."
            items={tableData.items}
            total={tableData.total}
            currentPage={currentPage}
            totalPages={tableData.totalPages}
            isLoading={isLoadingTable}
            error={tableData.error}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={(val) => {
              setSearchTerm(val)
              setCurrentPage(1)
            }}
            onStatusFilterChange={(val) => {
              setStatusFilter(val)
              setCurrentPage(1)
            }}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Pending', label: 'Pending' },
              { value: 'Under Review', label: 'Under Review' },
              { value: 'Approved', label: 'Approved' },
              { value: 'Completed', label: 'Completed' },
              { value: 'Rejected', label: 'Rejected' },
            ]}
            onExportCsv={() => handleExportCsv('admissionRequests', 'bz-admission-requests')}
            columns={[
              { key: 'id', label: 'Reference', className: 'font-mono font-bold text-navy whitespace-nowrap' },
              {
                key: 'candidate',
                label: 'Applicant',
                render: (row) => (
                  <div>
                    <p className="font-semibold text-navy">{row.fullName}</p>
                    <p className="text-[11px] text-muted font-mono">{row.email}</p>
                  </div>
                ),
              },
              { key: 'programSubject', label: 'Program / Field' },
              { key: 'date', label: 'Submitted', className: 'text-muted font-mono whitespace-nowrap' },
              { key: 'status', label: 'Status' },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'admissionRequests')}
            onDeleteRecord={(r) => handleDeletePrompt('admissionRequests', r)}
          />
        )

      case 'assignments':
        return (
          <AdminDataTable
            title="Assignment Requests"
            subtitle="Academic tutoring, structural reviews, proofreading, and concept explanation inquiries."
            items={tableData.items}
            total={tableData.total}
            currentPage={currentPage}
            totalPages={tableData.totalPages}
            isLoading={isLoadingTable}
            error={tableData.error}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={(val) => {
              setSearchTerm(val)
              setCurrentPage(1)
            }}
            onStatusFilterChange={(val) => {
              setStatusFilter(val)
              setCurrentPage(1)
            }}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Pending', label: 'Pending' },
              { value: 'Under Review', label: 'Under Review' },
              { value: 'Approved', label: 'Approved' },
              { value: 'In Progress', label: 'In Progress' },
              { value: 'Completed', label: 'Completed' },
              { value: 'Rejected', label: 'Rejected' },
            ]}
            onExportCsv={() => handleExportCsv('assignmentRequests', 'bz-assignment-requests')}
            columns={[
              { key: 'id', label: 'Reference', className: 'font-mono font-bold text-navy whitespace-nowrap' },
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
                key: 'subject',
                label: 'Subject & Topic',
                render: (row) => (
                  <div>
                    <p className="font-medium text-navy">{row.subject}</p>
                    <p className="text-[11px] text-muted truncate max-w-xs">{row.topic}</p>
                  </div>
                ),
              },
              { key: 'helpType', label: 'Support Focus', className: 'whitespace-nowrap' },
              { key: 'deadline', label: 'Deadline', className: 'text-muted font-mono whitespace-nowrap' },
              { key: 'status', label: 'Status' },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'assignmentRequests')}
            onDeleteRecord={(r) => handleDeletePrompt('assignmentRequests', r)}
          />
        )

      case 'examinations': {
        const isSchedules = examSubView === 'schedules'
        return (
          <div className="space-y-4">
            <div className="flex border-b border-line bg-white px-6 pt-3 gap-6 text-xs font-semibold shadow-xs">
              <button
                type="button"
                onClick={() => {
                  setExamSubView('inquiries')
                  setCurrentPage(1)
                  setSearchTerm('')
                  setStatusFilter('all')
                }}
                className={`pb-3 border-b-2 transition-colors ${
                  !isSchedules
                    ? 'border-navy text-navy font-bold'
                    : 'border-transparent text-muted hover:text-navy'
                }`}
              >
                Candidate Inquiries
              </button>
              <button
                type="button"
                onClick={() => {
                  setExamSubView('schedules')
                  setCurrentPage(1)
                  setSearchTerm('')
                  setStatusFilter('all')
                }}
                className={`pb-3 border-b-2 transition-colors ${
                  isSchedules
                    ? 'border-navy text-navy font-bold'
                    : 'border-transparent text-muted hover:text-navy'
                }`}
              >
                Exam Schedules & Deadlines
              </button>
            </div>

            {!isSchedules ? (
              <AdminDataTable
                title="Examination Inquiries"
                subtitle="Assessment scheduling logistics, venue guidance, and candidate accommodations."
                items={tableData.items}
                total={tableData.total}
                currentPage={currentPage}
                totalPages={tableData.totalPages}
                isLoading={isLoadingTable}
                error={tableData.error}
                searchTerm={searchTerm}
                statusFilter={statusFilter}
                onSearchChange={(val) => {
                  setSearchTerm(val)
                  setCurrentPage(1)
                }}
                onStatusFilterChange={(val) => {
                  setStatusFilter(val)
                  setCurrentPage(1)
                }}
                onPageChange={setCurrentPage}
                statusOptions={[
                  { value: 'Pending', label: 'Pending' },
                  { value: 'Under Review', label: 'Under Review' },
                  { value: 'Approved', label: 'Approved' },
                  { value: 'Completed', label: 'Completed' },
                  { value: 'Rejected', label: 'Rejected' },
                ]}
                onExportCsv={() => handleExportCsv('examinationInquiries', 'bz-examination-inquiries')}
                columns={[
                  { key: 'id', label: 'Reference', className: 'font-mono font-bold text-navy whitespace-nowrap' },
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
                  { key: 'examDetails', label: 'Qualification / Exam Focus' },
                  { key: 'preferredDate', label: 'Window', className: 'text-muted whitespace-nowrap' },
                  { key: 'status', label: 'Status' },
                ]}
                onViewRecord={(r) => handleViewDetail(r, 'examinationInquiries')}
                onDeleteRecord={(r) => handleDeletePrompt('examinationInquiries', r)}
              />
            ) : (
              <AdminDataTable
                title="Exam Schedules & Awarding Bodies"
                subtitle="Published assessment windows and registration deadlines."
                items={tableData.items}
                total={tableData.total}
                currentPage={currentPage}
                totalPages={tableData.totalPages}
                isLoading={isLoadingTable}
                error={tableData.error}
                searchTerm={searchTerm}
                statusFilter={statusFilter}
                onSearchChange={(val) => {
                  setSearchTerm(val)
                  setCurrentPage(1)
                }}
                onStatusFilterChange={(val) => {
                  setStatusFilter(val)
                  setCurrentPage(1)
                }}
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
                onExportCsv={() => handleExportCsv('examSchedules', 'bz-exam-schedules')}
                columns={[
                  { key: 'id', label: 'Code', className: 'font-mono font-bold text-navy whitespace-nowrap' },
                  { key: 'examTitle', label: 'Assessment Title' },
                  { key: 'awardingBody', label: 'Awarding Body' },
                  { key: 'registrationDeadline', label: 'Deadline', className: 'font-mono text-muted whitespace-nowrap' },
                  { key: 'examWindow', label: 'Exam Window' },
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
            )}
          </div>
        )
      }

      case 'workshops':
        return (
          <AdminDataTable
            title="Workshops"
            subtitle="Create workshops, upload cover imagery, manage schedules, and toggle public visibility."
            items={tableData.items}
            total={tableData.total}
            currentPage={currentPage}
            totalPages={tableData.totalPages}
            isLoading={isLoadingTable}
            error={tableData.error}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={(val) => {
              setSearchTerm(val)
              setCurrentPage(1)
            }}
            onStatusFilterChange={(val) => {
              setStatusFilter(val)
              setCurrentPage(1)
            }}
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
            onExportCsv={() => handleExportCsv('workshops', 'bz-workshops')}
            onTogglePublish={(row) => handleTogglePublish(row, 'workshops')}
            columns={[
              {
                key: 'image',
                label: 'Cover',
                render: (row) =>
                  row.imageUrl ? (
                    <img
                      src={row.imageUrl}
                      alt={row.title}
                      className="size-10 object-cover border border-line"
                    />
                  ) : (
                    <div className="size-10 flex items-center justify-center bg-ivory border border-line text-muted">
                      <ImageIcon className="size-4" />
                    </div>
                  ),
              },
              { key: 'title', label: 'Workshop Title', className: 'font-semibold text-navy max-w-xs' },
              { key: 'category', label: 'Category' },
              { key: 'date', label: 'Date', className: 'text-muted whitespace-nowrap' },
              {
                key: 'seats',
                label: 'Seats',
                render: (r) => (
                  <span className="font-mono text-xs whitespace-nowrap">
                    <strong>{r.registeredCount || 0}</strong> / {r.capacity || 30}
                  </span>
                ),
              },
              { key: 'isPublished', label: 'Public State' },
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

      case 'registrations':
        return (
          <AdminDataTable
            title="Workshop Registrations"
            subtitle="Inspect attendee tickets and manage participant confirmation status."
            items={tableData.items}
            total={tableData.total}
            currentPage={currentPage}
            totalPages={tableData.totalPages}
            isLoading={isLoadingTable}
            error={tableData.error}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={(val) => {
              setSearchTerm(val)
              setCurrentPage(1)
            }}
            onStatusFilterChange={(val) => {
              setStatusFilter(val)
              setCurrentPage(1)
            }}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Confirmed', label: 'Confirmed' },
              { value: 'Waitlisted', label: 'Waitlisted' },
              { value: 'Cancelled', label: 'Cancelled' },
            ]}
            onExportCsv={() => handleExportCsv('workshopRegistrations', 'bz-workshop-registrations')}
            columns={[
              { key: 'id', label: 'Ticket Code', className: 'font-mono font-bold text-navy whitespace-nowrap' },
              {
                key: 'attendee',
                label: 'Participant',
                render: (row) => (
                  <div>
                    <p className="font-semibold text-navy">{row.fullName}</p>
                    <p className="text-[11px] text-muted font-mono">{row.email}</p>
                  </div>
                ),
              },
              { key: 'workshopTitle', label: 'Workshop' },
              { key: 'date', label: 'Registered On', className: 'text-muted font-mono whitespace-nowrap' },
              {
                key: 'status',
                label: 'Participant Status',
                render: (row) => (
                  <select
                    aria-label={`Participant status for ${row.fullName}`}
                    value={row.status || 'Confirmed'}
                    onChange={(e) =>
                      handleStatusChange(row.dbId || row.id, e.target.value, 'workshopRegistrations')
                    }
                    className={`rounded-xs border px-2 py-1 text-[11px] font-semibold focus:outline-none cursor-pointer ${
                      row.status === 'Confirmed'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : row.status === 'Waitlisted'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-red-50 text-red-800 border-red-200'
                    }`}
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Waitlisted">Waitlisted</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                ),
              },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'workshopRegistrations')}
            onDeleteRecord={(r) => handleDeletePrompt('workshopRegistrations', r)}
          />
        )

      case 'announcements':
        return (
          <AdminDataTable
            title="Announcements"
            subtitle="Create bulletins, upload notice imagery, publish/unpublish, or archive expired notices."
            items={tableData.items}
            total={tableData.total}
            currentPage={currentPage}
            totalPages={tableData.totalPages}
            isLoading={isLoadingTable}
            error={tableData.error}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={(val) => {
              setSearchTerm(val)
              setCurrentPage(1)
            }}
            onStatusFilterChange={(val) => {
              setStatusFilter(val)
              setCurrentPage(1)
            }}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'published', label: 'Published' },
              { value: 'draft', label: 'Draft' },
              { value: 'archived', label: 'Archived' },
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
            createButtonLabel="Create Announcement"
            onExportCsv={() => handleExportCsv('announcements', 'bz-announcements')}
            onTogglePublish={(row) => handleTogglePublish(row, 'announcements')}
            onArchiveRecord={handleArchiveAnnouncement}
            columns={[
              {
                key: 'image',
                label: 'Cover',
                render: (row) =>
                  row.imageUrl ? (
                    <img
                      src={row.imageUrl}
                      alt={row.title}
                      className="size-10 object-cover border border-line"
                    />
                  ) : (
                    <div className="size-10 flex items-center justify-center bg-ivory border border-line text-muted">
                      <ImageIcon className="size-4" />
                    </div>
                  ),
              },
              { key: 'title', label: 'Title', className: 'font-semibold text-navy max-w-sm' },
              { key: 'category', label: 'Category' },
              { key: 'date', label: 'Publication Date', className: 'text-muted font-mono whitespace-nowrap' },
              { key: 'isPublished', label: 'Visibility' },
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

      case 'messages':
        return (
          <AdminDataTable
            title="Contact Messages"
            subtitle="Direct general consultation messages submitted via /contact."
            items={tableData.items}
            total={tableData.total}
            currentPage={currentPage}
            totalPages={tableData.totalPages}
            isLoading={isLoadingTable}
            error={tableData.error}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={(val) => {
              setSearchTerm(val)
              setCurrentPage(1)
            }}
            onStatusFilterChange={(val) => {
              setStatusFilter(val)
              setCurrentPage(1)
            }}
            onPageChange={setCurrentPage}
            statusOptions={[
              { value: 'Pending', label: 'Pending' },
              { value: 'Read', label: 'Read' },
              { value: 'Replied', label: 'Replied' },
              { value: 'Archived', label: 'Archived' },
            ]}
            onExportCsv={() => handleExportCsv('contactMessages', 'bz-contact-messages')}
            columns={[
              { key: 'id', label: 'Reference', className: 'font-mono font-bold text-navy whitespace-nowrap' },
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
              { key: 'subject', label: 'Subject' },
              { key: 'date', label: 'Submitted', className: 'text-muted font-mono whitespace-nowrap' },
              { key: 'status', label: 'Status' },
            ]}
            onViewRecord={(r) => handleViewDetail(r, 'contactMessages')}
            onDeleteRecord={(r) => handleDeletePrompt('contactMessages', r)}
          />
        )

      case 'services':
        return (
          <AdminServicesView
            services={activeServices}
            isSaving={isSavingService}
            saveError={serviceSaveError}
            saveSuccess={serviceSaveSuccess}
            onCreateService={() =>
              setFormModal({
                isOpen: true,
                mode: 'create',
                type: 'service',
                data: null,
                collectionKey: 'services',
              })
            }
            onEditService={(svc) =>
              setFormModal({
                isOpen: true,
                mode: 'edit',
                type: 'service',
                data: svc,
                collectionKey: 'services',
              })
            }
            onDeleteService={handleDeleteService}
          />
        )

      case 'homepage':
        return (
          <AdminHomepageEditor
            key={`homepage-${remoteSyncCount}-${settingsVersion}`}
            settings={config}
            onSaveSettings={handleSaveSiteSettings}
          />
        )

      case 'media':
        return <AdminMediaView />

      case 'social':
        return (
          <AdminSettingsView
            key={`social-${remoteSyncCount}-${settingsVersion}`}
            settings={config}
            onSaveSettings={handleSaveSiteSettings}
          />
        )

      case 'seo':
        return (
          <AdminSeoView
            key={`seo-${remoteSyncCount}-${settingsVersion}`}
            settings={config}
            onSaveSettings={handleSaveSiteSettings}
          />
        )

      case 'profile':
        return (
          <AdminProfileView
            user={currentUser}
            onProfileUpdated={(updatedUser) => setCurrentUser(updatedUser)}
            onRequestLogout={handleRequestLogout}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Fixed Left Desktop Sidebar + Responsive Mobile Drawer */}
      <AdminSidebar
        counts={analytics?.counts || {}}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onRequestLogout={handleRequestLogout}
      />

      {/* Right Workspace Column */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Sticky Top Header */}
        <AdminHeader
          user={currentUser}
          pageTitle={activeModuleMeta.label}
          notifications={analytics?.notifications || []}
          pendingCount={analytics?.pendingRequests || 0}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
          onRequestLogout={handleRequestLogout}
        />

        {/* Toast Notification Banner */}
        {toast.message && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-fade-in">
            <div
              role="status"
              className={`flex items-start gap-2.5 border p-4 shadow-xl text-xs font-semibold ${
                toast.type === 'error'
                  ? 'border-red-300 bg-red-50 text-red-900'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-900'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
              ) : (
                <CheckCircle2 className="size-4 shrink-0 text-emerald-700 mt-0.5" />
              )}
              <span className="flex-1">{toast.message}</span>
              <button
                type="button"
                onClick={() => setToast({ type: '', message: '' })}
                className="opacity-70 hover:opacity-100"
                aria-label="Dismiss notification"
              >
                <X className="size-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Active Module Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{renderModuleView()}</main>
      </div>

      {/* Record Detail & Notes Modal */}
      {detailModal.isOpen && (
        <AdminDetailModal
          key={detailModal.record?.dbId || detailModal.record?.id || 'detail'}
          isOpen={detailModal.isOpen}
          record={detailModal.record}
          collectionKey={detailModal.collectionKey}
          onClose={() => setDetailModal({ isOpen: false, record: null, collectionKey: '' })}
          onStatusChange={handleStatusChange}
          onSaveNotes={handleSaveNotes}
        />
      )}

      {/* Create / Edit Modal */}
      {formModal.isOpen && (
        <AdminFormModal
          key={`${formModal.type}-${formModal.mode}-${formModal.data?.dbId || formModal.data?.id || 'new'}`}
          isOpen={formModal.isOpen}
          mode={formModal.mode}
          type={formModal.type}
          initialData={formModal.data}
          onClose={() =>
            setFormModal({
              isOpen: false,
              mode: 'create',
              type: 'workshop',
              data: null,
              collectionKey: '',
            })
          }
          onSubmit={handleFormSubmit}
        />
      )}

      {/* Delete / Logout Confirmation Dialog */}
      {confirmModal.isOpen && (
        <AdminConfirmModal
          isOpen={confirmModal.isOpen}
          title={confirmModal.title}
          subtitle={confirmModal.subtitle}
          message={confirmModal.message}
          confirmText={confirmModal.confirmText}
          isProcessing={confirmModal.isProcessing}
          onConfirm={executeConfirmAction}
          onCancel={() =>
            setConfirmModal((prev) => ({ ...prev, isOpen: false, isProcessing: false }))
          }
        />
      )}
    </div>
  )
}
