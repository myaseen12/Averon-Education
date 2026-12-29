import { verifiedServices, publishedWorkshops, publishedAnnouncements } from './data.js'
import { DEFAULT_SITE_CONFIG, persistSiteConfig } from './site.js'
import { isSupabaseConfigured, supabase } from './supabase.js'
import { TABLE_MAP, updateRemoteSiteSettings } from './supabaseService.js'

const STORAGE_KEY = 'bz_education_admin_data_v1'

// Initial baseline mock data (clearly labeled demo records for local development)
const defaultData = {
  admissionRequests: [
    {
      id: 'BZ-ADM-26-8401',
      fullName: 'Alexander Ward',
      email: 'a.ward@studentmail.org',
      phone: '+44 20 7946 0192',
      programSubject: 'Biomedical Science / Pre-Medical Track',
      message: 'Requesting prerequisite review and application timeline planning for Fall 2027 intake.',
      documentName: 'transcript_prelim.pdf',
      date: '2026-11-24',
      status: 'Under Review',
      notes: 'Initial transcript reviewed. Meeting scheduled for Friday.',
    },
    {
      id: 'BZ-ADM-26-7832',
      fullName: 'Amira Patel',
      email: 'amira.patel@academics.org',
      phone: '+44 20 7946 0339',
      programSubject: 'International Economics & Finance',
      message: 'Guidance required on course prerequisites and transcript verification.',
      documentName: 'statement_draft_v1.docx',
      date: '2026-11-22',
      status: 'Approved',
      notes: 'Approved for secondary stage review.',
    },
    {
      id: 'BZ-ADM-26-6211',
      fullName: 'Lucas Graham',
      email: 'lucas.g@studentmail.org',
      phone: '+44 20 7946 0512',
      programSubject: 'Computer Science & Software Architecture',
      message: 'Need clarity on mathematics portfolio requirements and entrance testing dates.',
      documentName: null,
      date: '2026-11-19',
      status: 'Pending',
      notes: 'Awaiting candidate supplementary grades.',
    },
    {
      id: 'BZ-ADM-26-5109',
      fullName: 'Chloe Davies',
      email: 'chloe.d@academics.org',
      phone: '+44 20 7946 0981',
      programSubject: 'Law & International Jurisprudence',
      message: 'Inquiring regarding personal statement tone and admissions interview criteria.',
      documentName: 'curriculum_vitae.pdf',
      date: '2026-11-15',
      status: 'Rejected',
      notes: 'Outside our current jurisdictional scope.',
    },
  ],

  assignmentRequests: [
    {
      id: 'BZ-ASG-26-3190',
      fullName: 'Sophia Chen',
      email: 'sophia.c@academics.org',
      phone: '+44 20 7946 0884',
      subject: 'Economics & Quantitative Methods',
      topic: 'Econometric Modeling of Inflationary Pressure',
      deadline: '2026-12-05',
      helpType: 'Feedback',
      attachmentName: 'draft_section3.docx',
      message: 'Require structural feedback on regression methodology section and citation formatting.',
      date: '2026-11-23',
      status: 'Approved',
      notes: 'Assigned to quantitative methods specialist.',
    },
    {
      id: 'BZ-ASG-26-2841',
      fullName: 'Marcus Sterling',
      email: 'm.sterling@scholarmail.org',
      phone: '+44 20 7946 0221',
      subject: 'Modern European History',
      topic: 'Post-War Reconstruction Treaties Analysis',
      deadline: '2026-12-10',
      helpType: 'Proofreading',
      attachmentName: 'history_essay_v2.docx',
      message: 'Need proofreading for academic style, cohesion, and bibliography compliance.',
      date: '2026-11-21',
      status: 'Under Review',
      notes: 'Checking document formatting.',
    },
    {
      id: 'BZ-ASG-26-1944',
      fullName: 'Oliver Bennett',
      email: 'oliver.b@studentmail.org',
      phone: '+44 20 7946 0675',
      subject: 'Mechanical Engineering Fundamentals',
      topic: 'Fluid Mechanics & Thermodynamics Calculations',
      deadline: '2026-11-28',
      helpType: 'Concept Explanation',
      attachmentName: null,
      message: 'Struggling with Navier-Stokes boundary equations; need concept breakdown.',
      date: '2026-11-20',
      status: 'Pending',
      notes: 'Initial review pending.',
    },
  ],

  examinationInquiries: [
    {
      id: 'BZ-EXM-26-5512',
      fullName: 'Elena Rostova',
      email: 'elena.rostova@scholarmail.org',
      phone: '+41 22 555 0199',
      examDetails: 'Advanced Mathematics Assessment Series',
      preferredDate: 'May/June 2027 Series',
      message: 'Inquiring about special examination venue logistics and candidate accommodations.',
      date: '2026-11-22',
      status: 'Pending',
      notes: 'Candidate needs venue disability accommodation advice.',
    },
    {
      id: 'BZ-EXM-26-4290',
      fullName: 'Harrison Cole',
      email: 'h.cole@academics.org',
      phone: '+44 20 7946 0443',
      examDetails: 'Secondary Physics Board Examination',
      preferredDate: 'January 2027 Resit Window',
      message: 'Need confirmation on late candidate entry deadlines and venue verification.',
      date: '2026-11-18',
      status: 'Approved',
      notes: 'Verification documentation sent to candidate.',
    },
  ],

  examSchedules: [
    {
      id: 'SCH-2027-01',
      examTitle: 'Higher Mathematics & Calculus Assessment',
      awardingBody: 'National Assessment Council',
      registrationDeadline: '2027-02-15',
      examWindow: '12 May 2027 – 18 May 2027',
      venueType: 'External Accredited Examination Center',
      status: 'Upcoming',
    },
    {
      id: 'SCH-2027-02',
      examTitle: 'Advanced Physical Chemistry Qualification',
      awardingBody: 'International Examinations Board',
      registrationDeadline: '2027-02-28',
      examWindow: '24 May 2027 – 30 May 2027',
      venueType: 'Authorized Regional Center',
      status: 'Upcoming',
    },
    {
      id: 'SCH-2027-03',
      examTitle: 'Applied Economics & Econometrics Examination',
      awardingBody: 'Collegiate Academic Assessment Consortium',
      registrationDeadline: '2027-01-20',
      examWindow: '15 March 2027 – 20 March 2027',
      venueType: 'Proctored Virtual / In-Person Hybrid',
      status: 'Active',
    },
  ],

  workshops: publishedWorkshops.map((ws) => ({
    ...ws,
    registeredCount: ws.id === 'ws-application-fundamentals' ? 22 : 14,
    status: 'Published',
  })),

  workshopRegistrations: [
    {
      id: 'WSR-26-901',
      workshopId: 'ws-application-fundamentals',
      workshopTitle: 'University Application & Personal Statement Fundamentals',
      fullName: 'David Vance',
      email: 'd.vance@studentmail.org',
      phone: '+44 20 7946 0411',
      date: '2026-11-20',
      status: 'Confirmed',
    },
    {
      id: 'WSR-26-902',
      workshopId: 'ws-application-fundamentals',
      workshopTitle: 'University Application & Personal Statement Fundamentals',
      fullName: 'Hannah Taylor',
      email: 'h.taylor@academics.org',
      phone: '+44 20 7946 0889',
      date: '2026-11-21',
      status: 'Confirmed',
    },
    {
      id: 'WSR-26-903',
      workshopId: 'ws-research-methodology',
      workshopTitle: 'Academic Research & Citation Methodology',
      fullName: 'Liam Walker',
      email: 'l.walker@studentmail.org',
      phone: '+44 20 7946 0233',
      date: '2026-11-23',
      status: 'Pending',
    },
  ],

  announcements: publishedAnnouncements.map((ann) => ({
    ...ann,
    isPublished: true,
  })),

  contactMessages: [
    {
      id: 'BZ-CNT-26-7721',
      fullName: 'Claire Montgomery',
      email: 'claire.m@outlook.com',
      phone: '+44 20 7946 0773',
      subject: 'Comprehensive Undergraduate Advisory',
      message: 'Looking for continuous guidance for my daughter who is in her final year of secondary school.',
      date: '2026-11-24',
      status: 'Pending',
    },
    {
      id: 'BZ-CNT-26-6140',
      fullName: 'Robert Sterling',
      email: 'robert.s@businessmail.com',
      phone: '+44 20 7946 0994',
      subject: 'Corporate Educational Sponsorship Inquiry',
      message: 'Inquiring whether BZ Education conducts cohort workshops for academic transition readiness.',
      date: '2026-11-22',
      status: 'Approved',
    },
  ],

  services: verifiedServices.map((svc) => ({
    id: svc.id,
    title: svc.title,
    tag: svc.tag,
    summary: svc.summary,
    fullDescription: svc.fullDescription,
    included: [...svc.included],
  })),

  websiteSettings: {
    ...DEFAULT_SITE_CONFIG,
    siteName: DEFAULT_SITE_CONFIG.name,
  },
}

// In-memory / sessionStorage state holder
let inMemoryStore = null

function loadStore() {
  if (typeof sessionStorage !== 'undefined') {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY)
      if (raw) {
        return JSON.parse(raw)
      }
    } catch {
      // ignore
    }
  }
  if (!inMemoryStore) {
    inMemoryStore = JSON.parse(JSON.stringify(defaultData))
  }
  return inMemoryStore
}

function saveStore(data) {
  inMemoryStore = data
  if (typeof sessionStorage !== 'undefined') {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // ignore
    }
  }
}

/**
 * Returns summary metrics and trend analytics for the main dashboard overview.
 */
export function getDashboardAnalytics() {
  const data = loadStore()

  // Aggregated requests
  const allRequests = [
    ...data.admissionRequests.map((r) => ({ ...r, type: 'Admission' })),
    ...data.assignmentRequests.map((r) => ({ ...r, type: 'Assignment' })),
    ...data.examinationInquiries.map((r) => ({ ...r, type: 'Examination' })),
    ...data.contactMessages.map((r) => ({ ...r, type: 'Contact' })),
  ]

  const totalRequests = allRequests.length
  const pendingRequests = allRequests.filter((r) => r.status === 'Pending').length
  const approvedRequests = allRequests.filter(
    (r) => r.status === 'Approved' || r.status === 'Confirmed'
  ).length
  const rejectedRequests = allRequests.filter((r) => r.status === 'Rejected').length

  const upcomingWorkshopsCount = data.workshops.filter((w) => w.status === 'Published').length

  // Monthly request trends (sample monthly tracking)
  const monthlyTrends = [
    { month: 'Jun', total: 14, approved: 10, pending: 3, rejected: 1 },
    { month: 'Jul', total: 19, approved: 14, pending: 4, rejected: 1 },
    { month: 'Aug', total: 24, approved: 18, pending: 5, rejected: 1 },
    { month: 'Sep', total: 32, approved: 25, pending: 5, rejected: 2 },
    { month: 'Oct', total: 38, approved: 29, pending: 6, rejected: 3 },
    { month: 'Nov', total: totalRequests + 28, approved: approvedRequests + 20, pending: pendingRequests + 5, rejected: rejectedRequests + 3 },
  ]

  // Recent inquiries across all categories
  const recentInquiries = allRequests
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6)

  return {
    totalRequests,
    pendingRequests,
    approvedRequests,
    rejectedRequests,
    upcomingWorkshopsCount,
    monthlyTrends,
    recentInquiries,
  }
}

/**
 * Retrieves records from a collection with search, status filtering, and pagination.
 */
export function getCollectionRecords(collectionKey, {
  search = '',
  statusFilter = 'all',
  page = 1,
  pageSize = 6,
} = {}) {
  const store = loadStore()
  const records = store[collectionKey] || []

  let filtered = records

  if (search.trim()) {
    const q = search.toLowerCase().trim()
    filtered = filtered.filter((item) => {
      return Object.values(item).some((val) => {
        if (typeof val === 'string') return val.toLowerCase().includes(q)
        if (typeof val === 'number') return val.toString().includes(q)
        if (Array.isArray(val)) return val.some((sub) => typeof sub === 'string' && sub.toLowerCase().includes(q))
        return false
      })
    })
  }

  if (statusFilter !== 'all') {
    filtered = filtered.filter((item) => {
      if (typeof item.isPublished === 'boolean') {
        return statusFilter === 'published' ? item.isPublished : !item.isPublished
      }
      return item.status === statusFilter
    })
  }

  const total = filtered.length
  const totalPages = Math.ceil(total / pageSize) || 1
  const currentPage = Math.max(1, Math.min(page, totalPages))
  const offset = (currentPage - 1) * pageSize
  const paginatedItems = filtered.slice(offset, offset + pageSize)

  return {
    items: paginatedItems,
    total,
    totalPages,
    currentPage,
    pageSize,
  }
}

/**
 * Updates a record status.
 * Syncs with Supabase table when configured.
 */
export async function updateRecordStatus(collectionKey, id, newStatus) {
  const store = loadStore()
  if (!store[collectionKey]) return { success: false, error: 'Collection not found' }

  const index = store[collectionKey].findIndex((r) => r.id === id)
  if (index !== -1) {
    store[collectionKey][index].status = newStatus
    saveStore(store)
  }

  const tableName = TABLE_MAP[collectionKey]
  if (isSupabaseConfigured && supabase && tableName) {
    try {
      if (id.includes('-') && id.startsWith('BZ-')) {
        await supabase.from(tableName).update({ status: newStatus }).eq('reference_number', id)
      } else if (id.startsWith('WSR-')) {
        await supabase.from(tableName).update({ status: newStatus }).eq('ticket_code', id)
      } else if (id.startsWith('SCH-')) {
        await supabase.from(tableName).update({ status: newStatus }).eq('schedule_code', id)
      } else if (id.startsWith('ws-') || id.startsWith('ann-')) {
        await supabase.from(tableName).update({ status: newStatus }).eq('slug', id)
      } else {
        await supabase.from(tableName).update({ status: newStatus }).eq('id', id)
      }
    } catch (e) {
      console.warn('Supabase updateRecordStatus error:', e.message)
    }
  }

  return { success: true, updated: store[collectionKey]?.[index] }
}

/**
 * Updates full record details.
 */
export async function updateRecord(collectionKey, id, updatedFields) {
  const store = loadStore()
  if (!store[collectionKey]) return { success: false, error: 'Collection not found' }

  const index = store[collectionKey].findIndex((r) => r.id === id)
  if (index !== -1) {
    store[collectionKey][index] = {
      ...store[collectionKey][index],
      ...updatedFields,
    }
    saveStore(store)
  }

  const tableName = TABLE_MAP[collectionKey]
  if (isSupabaseConfigured && supabase && tableName) {
    try {
      if (id.includes('-') && id.startsWith('BZ-')) {
        await supabase.from(tableName).update(updatedFields).eq('reference_number', id)
      } else if (id.startsWith('ws-') || id.startsWith('ann-')) {
        await supabase.from(tableName).update(updatedFields).eq('slug', id)
      } else {
        await supabase.from(tableName).update(updatedFields).eq('id', id)
      }
    } catch (e) {
      console.warn('Supabase updateRecord error:', e.message)
    }
  }

  return { success: true, updated: store[collectionKey]?.[index] }
}

/**
 * Creates a new record in a collection.
 * Syncs with Supabase table when configured.
 */
export async function createRecord(collectionKey, record) {
  const store = loadStore()
  if (!store[collectionKey]) store[collectionKey] = []

  const newRecord = {
    ...record,
    id: record.id || `BZ-${Date.now().toString().slice(-4)}`,
    date: record.date || new Date().toISOString().split('T')[0],
  }

  store[collectionKey].unshift(newRecord)
  saveStore(store)

  const tableName = TABLE_MAP[collectionKey]
  if (isSupabaseConfigured && supabase && tableName) {
    try {
      if (tableName === 'workshops') {
        await supabase.from('workshops').insert([
          {
            slug: record.slug || record.id || `ws-${Date.now()}`,
            title: record.title,
            category: record.category || 'Admissions',
            date_label: record.date || '',
            time_slot: record.time || '',
            format: record.format || 'Online Mode',
            location: record.location || 'Interactive Virtual Classroom',
            capacity: record.capacity || 30,
            status: record.status || 'Published',
            is_published: record.status === 'Published',
            description: record.description || '',
          },
        ])
      } else if (tableName === 'announcements') {
        await supabase.from('announcements').insert([
          {
            slug: record.slug || record.id || `ann-${Date.now()}`,
            title: record.title,
            category: record.category || 'Admissions',
            tag: record.tag || 'Notice',
            summary: record.summary || '',
            content: record.content || '',
            is_published: record.isPublished ?? true,
            status: (record.isPublished ?? true) ? 'Published' : 'Draft',
          },
        ])
      } else if (tableName === 'exam_schedules') {
        await supabase.from('exam_schedules').insert([
          {
            schedule_code: record.id || `SCH-${Date.now().toString().slice(-4)}`,
            exam_title: record.examTitle,
            awarding_body: record.awardingBody,
            registration_deadline: record.registrationDeadline,
            exam_window: record.examWindow,
            venue_type: record.venueType,
            status: record.status || 'Upcoming',
          },
        ])
      }
    } catch (e) {
      console.warn('Supabase createRecord error:', e.message)
    }
  }

  return { success: true, created: newRecord }
}

/**
 * Deletes a record by ID.
 * Syncs with Supabase table when configured.
 */
export async function deleteRecord(collectionKey, id) {
  const store = loadStore()
  if (!store[collectionKey]) return { success: false, error: 'Collection not found' }

  store[collectionKey] = store[collectionKey].filter((r) => r.id !== id)
  saveStore(store)

  const tableName = TABLE_MAP[collectionKey]
  if (isSupabaseConfigured && supabase && tableName) {
    try {
      if (id.includes('-') && id.startsWith('BZ-')) {
        await supabase.from(tableName).delete().eq('reference_number', id)
      } else if (id.startsWith('WSR-')) {
        await supabase.from(tableName).delete().eq('ticket_code', id)
      } else if (id.startsWith('SCH-')) {
        await supabase.from(tableName).delete().eq('schedule_code', id)
      } else if (id.startsWith('ws-') || id.startsWith('ann-')) {
        await supabase.from(tableName).delete().eq('slug', id)
      } else {
        await supabase.from(tableName).delete().eq('id', id)
      }
    } catch (e) {
      console.warn('Supabase deleteRecord error:', e.message)
    }
  }

  return { success: true }
}

/**
 * Toggles announcement published status.
 */
export async function toggleAnnouncementPublish(id) {
  const store = loadStore()
  const ann = store.announcements.find((a) => a.id === id)
  if (ann) {
    ann.isPublished = !ann.isPublished
    saveStore(store)
  }

  if (isSupabaseConfigured && supabase) {
    try {
      const { data } = await supabase
        .from('announcements')
        .select('is_published')
        .or(`id.eq.${id},slug.eq.${id}`)
        .maybeSingle()

      if (data) {
        const next = !data.is_published
        await supabase
          .from('announcements')
          .update({
            is_published: next,
            status: next ? 'Published' : 'Draft',
          })
          .or(`id.eq.${id},slug.eq.${id}`)
      }
    } catch (e) {
      console.warn('Supabase toggle announcement error:', e.message)
    }
  }

  return { success: true, isPublished: ann ? ann.isPublished : true }
}

/**
 * Updates website content settings and synchronizes with global site configuration
 * and remote database (if configured).
 */
export async function updateWebsiteSettings(newSettings) {
  const store = loadStore()
  const updated = {
    ...DEFAULT_SITE_CONFIG,
    ...store.websiteSettings,
    ...newSettings,
  }
  store.websiteSettings = updated
  saveStore(store)

  // Centralized site configuration sync
  persistSiteConfig(updated)

  // Supabase secure database synchronization if configured
  if (isSupabaseConfigured && supabase) {
    try {
      await updateRemoteSiteSettings(updated)
    } catch {
      // ignore
    }
  }

  return { success: true, settings: store.websiteSettings }
}

/**
 * Gets website settings.
 */
export function getWebsiteSettings() {
  const store = loadStore()
  return {
    ...DEFAULT_SITE_CONFIG,
    ...(store.websiteSettings || {}),
  }
}

/**
 * CSV Export utility.
 * Sanitizes fields and initiates a file download in the browser.
 */
export function exportToCsv(filename, records) {
  if (!records || !records.length) {
    alert('No records available to export.')
    return
  }

  const keys = Object.keys(records[0]).filter(
    (k) => typeof records[0][k] !== 'object' || Array.isArray(records[0][k])
  )

  const headerRow = keys.join(',')
  const dataRows = records.map((row) => {
    return keys
      .map((k) => {
        let val = row[k]
        if (Array.isArray(val)) val = val.join('; ')
        if (val === null || val === undefined) val = ''
        const strVal = String(val).replace(/"/g, '""')
        return `"${strVal}"`
      })
      .join(',')
  })

  const csvContent = [headerRow, ...dataRows].join('\r\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Resets local demo data to default baseline.
 */
export function resetDemoData() {
  saveStore(defaultData)
  return { success: true }
}
