import { isSupabaseConfigured, supabase } from './supabase.js'
import { resolveMediaImageUrl } from './supabaseService.js'

export const ADMIN_TABLE_MAP = {
  admissionRequests: 'admission_requests',
  assignmentRequests: 'assignment_requests',
  examinationInquiries: 'examination_inquiries',
  examSchedules: 'exam_schedules',
  workshops: 'workshops',
  workshopRegistrations: 'workshop_registrations',
  announcements: 'announcements',
  contactMessages: 'contact_messages',
  siteSettings: 'site_settings',
}

function requireSupabase() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      error:
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local.',
    }
  }
  return { ok: true }
}

/**
 * Records an audit entry into public.activity_logs (fails silently if table not migrated).
 */
export async function logAdminActivity({ action, entityType, entityId = '', details = '' }) {
  if (!isSupabaseConfigured || !supabase) return
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return

    await supabase.from('activity_logs').insert([
      {
        admin_id: user.id,
        admin_email: user.email || 'admin@bzeducation.org',
        action,
        entity_type: entityType,
        entity_id: String(entityId || ''),
        details,
      },
    ])
  } catch {
    // Audit logging should never block primary mutation if activity_logs migration is pending
  }
}

/**
 * Fetches real dashboard overview analytics computed strictly from PostgreSQL rows.
 */
export async function fetchRealDashboardAnalytics() {
  const check = requireSupabase()
  if (!check.ok) {
    return { success: false, notConfigured: true, error: check.error }
  }

  try {
    const [
      admRes,
      asgRes,
      exmRes,
      msgRes,
      wsRes,
      regRes,
      annRes,
      logsRes,
    ] = await Promise.all([
      supabase
        .from('admission_requests')
        .select('id, reference_number, full_name, email, phone, program_subject, message, document_path, status, admin_notes, created_at')
        .order('created_at', { ascending: false }),
      supabase
        .from('assignment_requests')
        .select('id, reference_number, full_name, email, phone, subject, topic, deadline, help_type, message, document_path, status, admin_notes, created_at')
        .order('created_at', { ascending: false }),
      supabase
        .from('examination_inquiries')
        .select('id, reference_number, full_name, email, phone, exam_details, preferred_date, message, document_path, status, admin_notes, created_at')
        .order('created_at', { ascending: false }),
      supabase
        .from('contact_messages')
        .select('id, reference_number, full_name, email, phone, subject, message, status, admin_notes, created_at')
        .order('created_at', { ascending: false }),
      supabase.from('workshops').select('id, title, status, is_published, registered_count, capacity, created_at'),
      supabase.from('workshop_registrations').select('id, status, created_at'),
      supabase.from('announcements').select('id, status, is_published, created_at'),
      supabase.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(12),
    ])

    const admissions = admRes.data || []
    const assignments = asgRes.data || []
    const examinations = exmRes.data || []
    const messages = msgRes.data || []
    const workshops = wsRes.data || []
    const registrations = regRes.data || []
    const announcements = annRes.data || []
    const activityLogs = logsRes.error ? [] : logsRes.data || []

    const normalizeItem = (row, type, collectionKey) => ({
      ...row,
      dbId: row.id,
      id: row.reference_number || row.id,
      type,
      collectionKey,
      fullName: row.full_name,
      programSubject: row.program_subject,
      examDetails: row.exam_details,
      preferredDate: row.preferred_date,
      helpType: row.help_type,
      documentPath: row.document_path,
      documentName: row.document_path ? row.document_path.split('/').pop() : null,
      notes: row.admin_notes || '',
      date: row.created_at ? row.created_at.split('T')[0] : '',
    })

    const allInquiries = [
      ...admissions.map((r) => normalizeItem(r, 'Admission', 'admissionRequests')),
      ...assignments.map((r) => normalizeItem(r, 'Assignment', 'assignmentRequests')),
      ...examinations.map((r) => normalizeItem(r, 'Examination', 'examinationInquiries')),
      ...messages.map((r) => normalizeItem(r, 'Contact', 'contactMessages')),
    ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))

    const totalRequests = allInquiries.length
    const pendingRequests = allInquiries.filter((r) => r.status === 'Pending').length
    const approvedRequests = allInquiries.filter(
      (r) => r.status === 'Approved' || r.status === 'Completed' || r.status === 'Replied'
    ).length
    const rejectedRequests = allInquiries.filter((r) => r.status === 'Rejected').length
    const publishedWorkshopsCount = workshops.filter((w) => w.is_published && w.status === 'Published').length
    const publishedAnnouncementsCount = announcements.filter(
      (a) => a.is_published && a.status === 'Published'
    ).length

    // Real 6-month trend derived strictly from actual created_at timestamps
    const now = new Date()
    const months = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const label = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
      months.push({ key, month: label, total: 0, approved: 0, pending: 0, rejected: 0 })
    }

    for (const item of allInquiries) {
      if (!item.created_at) continue
      const ym = item.created_at.slice(0, 7)
      const bucket = months.find((m) => m.key === ym)
      if (bucket) {
        bucket.total += 1
        if (item.status === 'Pending') bucket.pending += 1
        else if (item.status === 'Approved' || item.status === 'Completed' || item.status === 'Replied') {
          bucket.approved += 1
        } else if (item.status === 'Rejected') bucket.rejected += 1
      }
    }

    // Real Notifications for Header Bell
    const notifications = allInquiries
      .filter((r) => r.status === 'Pending')
      .slice(0, 8)
      .map((r) => ({
        id: r.id,
        title: `New ${r.type} Request`,
        subtitle: `${r.fullName} (${r.id})`,
        date: r.date,
        collectionKey: r.collectionKey,
      }))

    const counts = {
      admissions: admissions.filter((r) => r.status === 'Pending').length,
      assignments: assignments.filter((r) => r.status === 'Pending').length,
      examinations: examinations.filter((r) => r.status === 'Pending').length,
      messages: messages.filter((r) => r.status === 'Pending').length,
      workshops: publishedWorkshopsCount,
      registrations: registrations.length,
      announcements: publishedAnnouncementsCount,
    }

    return {
      success: true,
      analytics: {
        totalRequests,
        pendingRequests,
        approvedRequests,
        rejectedRequests,
        upcomingWorkshopsCount: publishedWorkshopsCount,
        totalRegistrations: registrations.length,
        publishedAnnouncementsCount,
        breakdown: {
          admissions: admissions.length,
          assignments: assignments.length,
          examinations: examinations.length,
          messages: messages.length,
        },
        monthlyTrends: months,
        recentInquiries: allInquiries.slice(0, 6),
        activityLogs,
        notifications,
        counts,
      },
    }
  } catch (err) {
    return { success: false, error: err.message || 'Failed to fetch analytics from Supabase.' }
  }
}

function mapSupabaseRow(collectionKey, item) {
  const base = {
    ...item,
    dbId: item.id,
    id:
      item.reference_number ||
      item.ticket_code ||
      item.schedule_code ||
      item.slug ||
      item.id,
    date: item.publication_date || item.created_at?.split('T')[0] || item.date_label || '',
    fullName: item.full_name || item.name || '',
    notes: item.admin_notes || '',
  }

  if (collectionKey === 'admissionRequests') {
    return {
      ...base,
      programSubject: item.program_subject || '',
      documentPath: item.document_path || '',
      documentName: item.document_path ? item.document_path.split('/').pop() : null,
    }
  }
  if (collectionKey === 'assignmentRequests') {
    return {
      ...base,
      helpType: item.help_type || '',
      documentPath: item.document_path || '',
      attachmentName: item.document_path ? item.document_path.split('/').pop() : null,
    }
  }
  if (collectionKey === 'examinationInquiries') {
    return {
      ...base,
      examDetails: item.exam_details || '',
      preferredDate: item.preferred_date || '',
      coordinationType: item.coordination_type || '',
      specialAccommodations: item.special_accommodations || '',
      documentPath: item.document_path || '',
      documentName: item.document_path ? item.document_path.split('/').pop() : null,
    }
  }
  if (collectionKey === 'examSchedules') {
    return {
      ...base,
      examTitle: item.exam_title || '',
      awardingBody: item.awarding_body || '',
      registrationDeadline: item.registration_deadline || '',
      examWindow: item.exam_window || '',
      venueType: item.venue_type || '',
    }
  }
  if (collectionKey === 'workshops') {
    return {
      ...base,
      date: item.date_label || '',
      time: item.time_slot || '',
      registeredCount: item.registered_count || 0,
      isPublished: item.is_published ?? item.status === 'Published',
      registrationOpen: item.registration_open ?? true,
      imageUrl: item.image_url || '',
      fullDetails: item.full_details || '',
      agenda: Array.isArray(item.agenda) ? item.agenda : [],
    }
  }
  if (collectionKey === 'workshopRegistrations') {
    return {
      ...base,
      workshopId: item.workshop_id,
      workshopTitle: item.workshops?.title || item.workshop_id || 'Workshop',
      date: item.created_at?.split('T')[0] || '',
    }
  }
  if (collectionKey === 'announcements') {
    return {
      ...base,
      date: item.publication_date || item.created_at?.split('T')[0] || '',
      isPublished: item.is_published ?? item.status === 'Published',
      imageUrl: item.image_url || '',
    }
  }

  return base
}

/**
 * Fetches paginated, filtered real records from Supabase PostgreSQL.
 */
export async function fetchAdminCollection(
  collectionKey,
  { search = '', statusFilter = 'all', page = 1, pageSize = 8, exportAll = false } = {}
) {
  const check = requireSupabase()
  if (!check.ok) {
    return { success: false, notConfigured: true, error: check.error, items: [], total: 0, totalPages: 1 }
  }

  const tableName = ADMIN_TABLE_MAP[collectionKey]
  if (!tableName) {
    return { success: false, error: `Unknown collection: ${collectionKey}`, items: [], total: 0, totalPages: 1 }
  }

  try {
    const selectClause =
      tableName === 'workshop_registrations'
        ? '*, workshops(title)'
        : '*'

    let query = supabase.from(tableName).select(selectClause, { count: 'exact' })

    if (statusFilter !== 'all') {
      if (tableName === 'announcements') {
        if (statusFilter === 'published') query = query.eq('is_published', true).eq('status', 'Published')
        else if (statusFilter === 'draft') query = query.eq('status', 'Draft')
        else if (statusFilter === 'archived') query = query.eq('status', 'Archived')
        else query = query.eq('status', statusFilter)
      } else if (tableName === 'workshops') {
        if (statusFilter === 'published') query = query.eq('is_published', true).eq('status', 'Published')
        else query = query.eq('status', statusFilter)
      } else {
        query = query.eq('status', statusFilter)
      }
    }

    if (search.trim()) {
      const q = `%${search.trim()}%`
      if (
        tableName === 'admission_requests' ||
        tableName === 'assignment_requests' ||
        tableName === 'examination_inquiries' ||
        tableName === 'contact_messages'
      ) {
        query = query.or(`full_name.ilike.${q},email.ilike.${q},reference_number.ilike.${q}`)
      } else if (tableName === 'workshops' || tableName === 'announcements') {
        query = query.or(`title.ilike.${q},category.ilike.${q}`)
      } else if (tableName === 'exam_schedules') {
        query = query.or(`exam_title.ilike.${q},awarding_body.ilike.${q},schedule_code.ilike.${q}`)
      } else if (tableName === 'workshop_registrations') {
        query = query.or(`full_name.ilike.${q},email.ilike.${q},ticket_code.ilike.${q}`)
      }
    }

    query = query.order('created_at', { ascending: false })

    if (!exportAll) {
      const from = (page - 1) * pageSize
      const to = from + pageSize - 1
      query = query.range(from, to)
    }

    const { data, count, error } = await query
    if (error) {
      return { success: false, error: error.message, items: [], total: 0, totalPages: 1 }
    }

    const mapped = (data || []).map((item) => mapSupabaseRow(collectionKey, item))
    const total = count || 0
    const totalPages = Math.max(1, Math.ceil(total / pageSize))

    return {
      success: true,
      items: mapped,
      total,
      totalPages,
      currentPage: page,
      pageSize,
    }
  } catch (err) {
    return { success: false, error: err.message || 'Database query failed.', items: [], total: 0, totalPages: 1 }
  }
}

/**
 * Updates status on a real database row by UUID dbId.
 */
export async function updateAdminRecordStatus(collectionKey, dbId, newStatus) {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error }

  const tableName = ADMIN_TABLE_MAP[collectionKey]
  if (!tableName) return { success: false, error: 'Invalid collection.' }

  try {
    const payload = { status: newStatus }
    if (tableName === 'announcements' || tableName === 'workshops') {
      payload.is_published = newStatus === 'Published'
    }

    const { data, error } = await supabase
      .from(tableName)
      .update(payload)
      .eq('id', dbId)
      .select()
      .maybeSingle()

    if (error) return { success: false, error: error.message }

    await logAdminActivity({
      action: 'STATUS_UPDATED',
      entityType: collectionKey,
      entityId: dbId,
      details: `Updated status to "${newStatus}"`,
    })

    return { success: true, record: data ? mapSupabaseRow(collectionKey, data) : null }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Updates internal admin notes on a database row.
 */
export async function updateAdminRecordNotes(collectionKey, dbId, adminNotes) {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error }

  const tableName = ADMIN_TABLE_MAP[collectionKey]
  if (!tableName) return { success: false, error: 'Invalid collection.' }

  try {
    const { data, error } = await supabase
      .from(tableName)
      .update({ admin_notes: adminNotes })
      .eq('id', dbId)
      .select()
      .maybeSingle()

    if (error) return { success: false, error: error.message }

    await logAdminActivity({
      action: 'NOTES_UPDATED',
      entityType: collectionKey,
      entityId: dbId,
      details: 'Updated internal administrative notes',
    })

    return { success: true, record: data ? mapSupabaseRow(collectionKey, data) : null }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Creates a new record in Supabase (Workshop, Announcement, Exam Schedule).
 */
export async function createAdminRecord(collectionKey, formData) {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error }

  const tableName = ADMIN_TABLE_MAP[collectionKey]
  if (!tableName) return { success: false, error: 'Invalid collection.' }

  try {
    let payload = {}

    if (collectionKey === 'workshops') {
      const slug =
        formData.slug?.trim() ||
        `ws-${formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}-${Date.now().toString().slice(-4)}`
      const status = formData.status || 'Published'
      payload = {
        slug,
        title: formData.title.trim(),
        category: formData.category || 'Admissions',
        tag: formData.tag || formData.category || 'Workshop',
        date_label: formData.date?.trim() || '',
        time_slot: formData.time?.trim() || '',
        format: formData.format || 'Online Mode',
        location: formData.location || 'Interactive Virtual Classroom',
        capacity: Number(formData.capacity) || 30,
        status,
        is_published: status === 'Published',
        registration_open: formData.registrationOpen !== undefined ? formData.registrationOpen : true,
        description: formData.description || '',
        full_details: formData.fullDetails || formData.description || '',
        image_url: formData.imageUrl || '',
        agenda: Array.isArray(formData.agenda)
          ? formData.agenda
          : typeof formData.agendaRaw === 'string'
          ? formData.agendaRaw.split('\n').map((s) => s.trim()).filter(Boolean)
          : [],
      }
    } else if (collectionKey === 'announcements') {
      const slug =
        formData.slug?.trim() ||
        `ann-${formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}-${Date.now().toString().slice(-4)}`
      const status = formData.status || (formData.isPublished ? 'Published' : 'Draft')
      payload = {
        slug,
        title: formData.title.trim(),
        category: formData.category || 'Admissions',
        tag: formData.tag || 'Notice',
        publication_date: formData.date && /^\d{4}-\d{2}-\d{2}$/.test(formData.date)
          ? formData.date
          : new Date().toISOString().split('T')[0],
        summary: formData.summary.trim(),
        content: formData.content.trim(),
        image_url: formData.imageUrl || '',
        status,
        is_published: status === 'Published',
      }
    } else if (collectionKey === 'examSchedules') {
      payload = {
        schedule_code: formData.id || `SCH-${Date.now().toString().slice(-5)}`,
        exam_title: formData.examTitle.trim(),
        awarding_body: formData.awardingBody.trim(),
        registration_deadline: formData.registrationDeadline,
        exam_window: formData.examWindow.trim(),
        venue_type: formData.venueType.trim(),
        status: formData.status || 'Upcoming',
        notes: formData.notes || '',
      }
    }

    const { data, error } = await supabase.from(tableName).insert([payload]).select().maybeSingle()
    if (error) return { success: false, error: error.message }

    await logAdminActivity({
      action: 'CREATED',
      entityType: collectionKey,
      entityId: data?.id || '',
      details: `Created ${formData.title || formData.examTitle || 'new record'}`,
    })

    return { success: true, record: data ? mapSupabaseRow(collectionKey, data) : null }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Updates an existing record in Supabase.
 */
export async function updateAdminRecord(collectionKey, dbId, formData) {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error }

  const tableName = ADMIN_TABLE_MAP[collectionKey]
  if (!tableName) return { success: false, error: 'Invalid collection.' }

  try {
    let payload = {}

    if (collectionKey === 'workshops') {
      const status = formData.status || (formData.isPublished ? 'Published' : 'Draft')
      payload = {
        title: formData.title.trim(),
        category: formData.category || 'Admissions',
        tag: formData.tag || formData.category || 'Workshop',
        date_label: formData.date?.trim() || '',
        time_slot: formData.time?.trim() || '',
        format: formData.format || 'Online Mode',
        location: formData.location || 'Interactive Virtual Classroom',
        capacity: Number(formData.capacity) || 30,
        status,
        is_published: status === 'Published',
        registration_open: formData.registrationOpen !== false,
        description: formData.description || '',
        full_details: formData.fullDetails || formData.description || '',
        image_url: formData.imageUrl || '',
        agenda: Array.isArray(formData.agenda)
          ? formData.agenda
          : typeof formData.agendaRaw === 'string'
          ? formData.agendaRaw.split('\n').map((s) => s.trim()).filter(Boolean)
          : undefined,
      }
    } else if (collectionKey === 'announcements') {
      const status = formData.status || (formData.isPublished ? 'Published' : 'Draft')
      payload = {
        title: formData.title.trim(),
        category: formData.category || 'Admissions',
        tag: formData.tag || 'Notice',
        summary: formData.summary.trim(),
        content: formData.content.trim(),
        image_url: formData.imageUrl || '',
        status,
        is_published: status === 'Published',
      }
      if (formData.date && /^\d{4}-\d{2}-\d{2}$/.test(formData.date)) {
        payload.publication_date = formData.date
      }
    } else if (collectionKey === 'examSchedules') {
      payload = {
        exam_title: formData.examTitle.trim(),
        awarding_body: formData.awardingBody.trim(),
        registration_deadline: formData.registrationDeadline,
        exam_window: formData.examWindow.trim(),
        venue_type: formData.venueType.trim(),
        status: formData.status || 'Upcoming',
        notes: formData.notes || '',
      }
    }

    const { data, error } = await supabase
      .from(tableName)
      .update(payload)
      .eq('id', dbId)
      .select()
      .maybeSingle()

    if (error) return { success: false, error: error.message }

    await logAdminActivity({
      action: 'UPDATED',
      entityType: collectionKey,
      entityId: dbId,
      details: `Updated ${formData.title || formData.examTitle || 'record'}`,
    })

    return { success: true, record: data ? mapSupabaseRow(collectionKey, data) : null }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Deletes a record permanently from Supabase.
 */
export async function deleteAdminRecord(collectionKey, dbId) {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error }

  const tableName = ADMIN_TABLE_MAP[collectionKey]
  if (!tableName) return { success: false, error: 'Invalid collection.' }

  try {
    const { error } = await supabase.from(tableName).delete().eq('id', dbId)
    if (error) return { success: false, error: error.message }

    await logAdminActivity({
      action: 'DELETED',
      entityType: collectionKey,
      entityId: dbId,
      details: `Deleted record from ${collectionKey}`,
    })

    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Generates a short-lived signed download URL for private candidate documents in inquiry-documents.
 */
export async function getSignedDocumentUrl(documentPath) {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error }
  if (!documentPath) return { success: false, error: 'No document path specified.' }

  try {
    const { data, error } = await supabase.storage
      .from('inquiry-documents')
      .createSignedUrl(documentPath, 120)

    if (error) return { success: false, error: error.message }
    return { success: true, signedUrl: data?.signedUrl }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Media Library: List uploaded images in the 'media-library' bucket.
 */
export async function listMediaFiles(folder = '') {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error, files: [] }

  try {
    const { data, error } = await supabase.storage
      .from('media-library')
      .list(folder, { limit: 100, sortBy: { column: 'created_at', order: 'desc' } })

    if (error) return { success: false, error: error.message, files: [] }

    const files = await Promise.all((data || [])
      .filter((item) => item.name && !item.name.startsWith('.empty'))
      .map(async (item) => {
        const fullPath = folder ? `${folder}/${item.name}` : item.name
        return {
          id: item.id || fullPath,
          name: item.name,
          path: fullPath,
          signedUrl: await resolveMediaImageUrl(fullPath),
          size: item.metadata?.size || 0,
          mimeType: item.metadata?.mimetype || 'image/*',
          createdAt: item.created_at || '',
        }
      }))

    return { success: true, files }
  } catch (err) {
    return { success: false, error: err.message, files: [] }
  }
}

/**
 * Media Library: Upload an image to 'media-library' bucket (max 10MB, image formats only).
 */
export async function uploadMediaFile(file, folder = 'general') {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error }

  if (!file) return { success: false, error: 'No file selected.' }

  const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
  if (!allowedTypes.includes(file.type)) {
    return {
      success: false,
      error: 'Unsupported image format. Please upload PNG, JPG, WebP, or SVG.',
    }
  }
  if (file.size > 10 * 1024 * 1024) {
    return {
      success: false,
      error: 'Image size exceeds the 10MB security limit.',
    }
  }

  try {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'png'
    const safeSlug = file.name
      .replace(/\.[^/.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 40)
    const filePath = `${folder}/${safeSlug}-${Date.now()}.${ext}`

    const { error } = await supabase.storage
      .from('media-library')
      .upload(filePath, file, { cacheControl: '3600', upsert: false })

    if (error) return { success: false, error: error.message }

    const signedUrl = await resolveMediaImageUrl(filePath)

    await logAdminActivity({
      action: 'MEDIA_UPLOADED',
      entityType: 'mediaLibrary',
      entityId: filePath,
      details: `Uploaded image ${file.name}`,
    })

    return {
      success: true,
      file: {
        name: file.name,
        path: filePath,
        signedUrl,
      },
    }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Media Library: Delete a file from 'media-library' bucket.
 */
export async function deleteMediaFile(path) {
  const check = requireSupabase()
  if (!check.ok) return { success: false, error: check.error }

  try {
    const { error } = await supabase.storage.from('media-library').remove([path])
    if (error) return { success: false, error: error.message }

    await logAdminActivity({
      action: 'MEDIA_DELETED',
      entityType: 'mediaLibrary',
      entityId: path,
      details: `Deleted media asset ${path}`,
    })

    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Exports records to RFC 4180 CSV spreadsheet in browser.
 */
export function exportAdminRecordsToCsv(filename, records) {
  if (!records || !records.length) {
    return { success: false, error: 'No matching records available to export.' }
  }

  const excludedKeys = new Set(['dbId', 'workshops', 'included', 'agenda'])
  const keys = Object.keys(records[0]).filter(
    (k) => !excludedKeys.has(k) && (typeof records[0][k] !== 'object' || Array.isArray(records[0][k]) || records[0][k] === null)
  )

  const headerRow = keys.join(',')
  const dataRows = records.map((row) =>
    keys
      .map((k) => {
        let val = row[k]
        if (Array.isArray(val)) val = val.join('; ')
        if (val === null || val === undefined) val = ''
        const strVal = String(val).replace(/"/g, '""')
        return `"${strVal}"`
      })
      .join(',')
  )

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
  return { success: true, count: records.length }
}
