import { supabase, isSupabaseConfigured } from './supabase.js'
import { generateReferenceNumber, validateAttachment } from './inquiryService.js'
import { publishedWorkshops, publishedAnnouncements } from './data.js'
import { DEFAULT_SITE_CONFIG } from './site.js'

// Map of collection keys used in UI to exact Supabase database table names
export const TABLE_MAP = {
  admissions: 'admission_requests',
  admissionRequests: 'admission_requests',
  assignments: 'assignment_requests',
  assignmentRequests: 'assignment_requests',
  examinations: 'examination_inquiries',
  examinationInquiries: 'examination_inquiries',
  serviceRequests: 'service_requests',
  examSchedules: 'exam_schedules',
  workshops: 'workshops',
  registrations: 'workshop_registrations',
  workshopRegistrations: 'workshop_registrations',
  announcements: 'announcements',
  messages: 'contact_messages',
  contactMessages: 'contact_messages',
  siteSettings: 'site_settings',
}

const MEDIA_BUCKET = 'media-library'
const MEDIA_SIGNED_URL_TTL_SECONDS = 3600

function getMediaStoragePath(imageReference) {
  if (!imageReference || typeof imageReference !== 'string') return ''
  const value = imageReference.trim()
  if (!value) return ''

  if (!/^https?:\/\//i.test(value)) return value

  try {
    const url = new URL(value)
    const match = url.pathname.match(/\/storage\/v1\/object\/(?:public|sign)\/media-library\/(.+)$/)
    return match ? decodeURIComponent(match[1]) : ''
  } catch {
    return ''
  }
}

export async function resolveMediaImageUrl(imageReference) {
  if (!imageReference) return ''

  const value = String(imageReference).trim()
  if (!value) return ''

  const storagePath = getMediaStoragePath(value)
  if (!storagePath) return value
  if (!isSupabaseConfigured || !supabase) return ''

  try {
    const { data, error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .createSignedUrl(storagePath, MEDIA_SIGNED_URL_TTL_SECONDS)
    if (!error && data?.signedUrl) return data.signedUrl
  } catch {
    // Public pages use the server-only signer when the anonymous role cannot sign.
  }

  try {
    const response = await fetch('/api/media-url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: storagePath }),
    })
    if (!response.ok) return ''
    const result = await response.json()
    return result.signedUrl || ''
  } catch {
    return ''
  }
}

function getStoredMediaReference(imageReference) {
  return getMediaStoragePath(imageReference) || imageReference || ''
}

/**
 * Uploads an applicant file to the private 'inquiry-documents' Supabase bucket.
 * Restricts file types to PDF, DOCX, TXT, RTF, PNG, JPG and max 10MB.
 */
export async function uploadInquiryDocument(file, folder = 'general', refNumber = 'BZ') {
  if (!file) return { path: null, error: null }

  const validation = validateAttachment(file)
  if (!validation.valid) {
    return { path: null, error: validation.error }
  }

  if (!isSupabaseConfigured || !supabase) {
    return {
      path: null,
      error: 'Cannot upload document: Supabase storage is not configured in .env',
    }
  }

  try {
    const fileExt = file.name.split('.').pop()?.toLowerCase() || 'bin'
    const safeName = `${refNumber}-${Date.now()}.${fileExt}`
    const storagePath = `${folder}/${safeName}`

    const { error: uploadError } = await supabase.storage
      .from('inquiry-documents')
      .upload(storagePath, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (uploadError) {
      return { path: null, error: `Document upload failed: ${uploadError.message}` }
    }

    return { path: storagePath, error: null }
  } catch (err) {
    return { path: null, error: err.message || 'File upload error.' }
  }
}

/**
 * Submits an admission inquiry directly to the 'admission_requests' Supabase table.
 */
export async function submitAdmissionToSupabase({ formData, file = null }) {
  const referenceNumber = generateReferenceNumber('ADM')

  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      referenceNumber,
      error: 'We could not submit your request. Please try again later.',
    }
  }

  // Upload file if provided
  let documentPath = null
  if (file) {
    const { path, error: uploadErr } = await uploadInquiryDocument(file, 'admissions', referenceNumber)
    if (uploadErr) {
      return { success: false, referenceNumber, error: uploadErr }
    }
    documentPath = path
  }

  try {
    const { error } = await supabase
      .from('admission_requests')
      .insert([
        {
          reference_number: referenceNumber,
          full_name: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          program_subject: formData.programSubject.trim(),
          message: formData.message.trim(),
          document_path: documentPath,
        },
      ])

    if (error) {
      return { success: false, referenceNumber, error: error.message }
    }

    return {
      success: true,
      referenceNumber,
      message: 'Your admission inquiry has been recorded in the BZ Education database.',
    }
  } catch (err) {
    return {
      success: false,
      referenceNumber,
      error: err.message || 'Failed to submit admission inquiry.',
    }
  }
}

/**
 * Submits an assignment support request to the 'assignment_requests' Supabase table.
 */
export async function submitAssignmentToSupabase({ formData, file = null }) {
  const referenceNumber = generateReferenceNumber('ASG')

  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      referenceNumber,
      error: 'We could not submit your request. Please try again later.',
    }
  }

  let documentPath = null
  if (file) {
    const { path, error: uploadErr } = await uploadInquiryDocument(file, 'assignments', referenceNumber)
    if (uploadErr) {
      return { success: false, referenceNumber, error: uploadErr }
    }
    documentPath = path
  }

  try {
    const { error } = await supabase
      .from('assignment_requests')
      .insert([
        {
          reference_number: referenceNumber,
          full_name: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          subject: formData.subject.trim(),
          topic: formData.topic.trim(),
          deadline: formData.deadline || null,
          help_type: formData.helpType || 'Feedback',
          message: formData.message.trim(),
          document_path: documentPath,
        },
      ])

    if (error) {
      return { success: false, referenceNumber, error: error.message }
    }

    return {
      success: true,
      referenceNumber,
      message: 'Your assignment support request has been recorded in the BZ Education database.',
    }
  } catch (err) {
    return {
      success: false,
      referenceNumber,
      error: err.message || 'Failed to submit assignment request.',
    }
  }
}

/**
 * Submits an examination inquiry to the 'examination_inquiries' Supabase table.
 */
export async function submitExamInquiryToSupabase({ formData, file = null }) {
  const referenceNumber = generateReferenceNumber('EXM')

  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      referenceNumber,
      error: 'We could not submit your request. Please try again later.',
    }
  }

  try {
    let documentPath = null
    if (file) {
      const uploadRes = await uploadInquiryDocument(file, 'examinations', referenceNumber)
      if (uploadRes.error) {
        return { success: false, referenceNumber, error: uploadRes.error }
      }
      documentPath = uploadRes.path
    }

    const { error } = await supabase
      .from('examination_inquiries')
      .insert([
        {
          reference_number: referenceNumber,
          full_name: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          exam_details: formData.examDetails || '',
          preferred_date: formData.preferredDate || null,
          message: formData.message || '',
          document_path: documentPath,
        },
      ])

    if (error) {
      // Graceful fallback to service_requests if table not yet migrated
      const { error: fallbackError } = await supabase
        .from('service_requests')
        .insert([
          {
            reference_number: referenceNumber,
            service_type: 'examination-arrangements',
            full_name: formData.fullName.trim(),
            email: formData.email.trim().toLowerCase(),
            phone: formData.phone.trim(),
            details: {
              examDetails: formData.examDetails,
              preferredDate: formData.preferredDate,
              message: formData.message,
            },
            document_path: documentPath,
          },
        ])

      if (fallbackError) {
        return { success: false, referenceNumber, error: error.message }
      }
      return {
        success: true,
        referenceNumber,
        message: 'Your examination inquiry has been recorded in the BZ Education database.',
      }
    }

    return {
      success: true,
      referenceNumber,
      message: 'Your examination coordination inquiry has been recorded in the BZ Education database.',
    }
  } catch (err) {
    return {
      success: false,
      referenceNumber,
      error: err.message || 'Failed to submit examination inquiry.',
    }
  }
}

/**
 * Submits a contact inquiry to the 'contact_messages' Supabase table.
 */
export async function submitContactToSupabase({ formData }) {
  const referenceNumber = generateReferenceNumber('CNT')

  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      referenceNumber,
      error: 'We could not submit your request. Please try again later.',
    }
  }

  try {
    const { error } = await supabase
      .from('contact_messages')
      .insert([
        {
          reference_number: referenceNumber,
          full_name: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone?.trim() || '',
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        },
      ])

    if (error) {
      return { success: false, referenceNumber, error: error.message }
    }

    return {
      success: true,
      referenceNumber,
      message: 'Your inquiry message has been recorded in the BZ Education database.',
    }
  } catch (err) {
    return {
      success: false,
      referenceNumber,
      error: err.message || 'Failed to submit contact message.',
    }
  }
}

/**
 * Registers an attendee for a workshop in the 'workshop_registrations' Supabase table.
 */
export async function registerWorkshopInSupabase({ workshopId, fullName, email, phone }) {
  const ticketCode = generateReferenceNumber('WSR')

  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      ticketCode,
      error: 'We could not submit your registration. Please try again later.',
    }
  }

  try {
    const { error } = await supabase
      .from('workshop_registrations')
      .insert([
        {
          ticket_code: ticketCode,
          workshop_id: workshopId,
          full_name: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
        },
      ])

    if (error) {
      return { success: false, ticketCode, error: error.message }
    }

    return {
      success: true,
      ticketCode,
      message: 'Your workshop registration ticket has been confirmed.',
    }
  } catch (err) {
    return {
      success: false,
      ticketCode,
      error: err.message || 'Failed to register for workshop.',
    }
  }
}

/**
 * Normalizes a database workshop row to match the frontend shape.
 */
export function mapDatabaseWorkshop(row) {
  if (!row) return null
  return {
    id: row.slug || row.id,
    dbId: row.id,
    title: row.title,
    category: row.category,
    date: row.date_label || row.date || '',
    time: row.time_slot || row.time || '',
    location: row.location || 'Interactive Virtual Classroom',
    format: row.format || 'Online Mode',
    isPublished: row.is_published ?? (row.status === 'Published'),
    registrationOpen: row.registration_open ?? true,
    status: row.status,
    capacity: row.capacity || 30,
    registeredCount: row.registered_count || 0,
    imageUrl: row.image_url || '',
    summary: row.description ? (row.description.length > 150 ? row.description.slice(0, 150) + '...' : row.description) : '',
    description: row.description || '',
    fullDetails: row.full_details || '',
    agenda: Array.isArray(row.agenda) ? row.agenda : [],
    included: [
      'Interactive Live Instruction & Real-Time Q&A',
      'Digital Workbook & Resource Materials',
      'Certificate of Attendance',
    ],
  }
}

/**
 * Normalizes a database announcement row to match the frontend shape.
 */
export function mapDatabaseAnnouncement(row) {
  if (!row) return null
  return {
    id: row.slug || row.id,
    dbId: row.id,
    title: row.title,
    date: row.publication_date || (row.created_at ? row.created_at.split('T')[0] : ''),
    category: row.category,
    tag: row.tag || 'Notice',
    imageUrl: row.image_url || '',
    summary: row.summary,
    content: row.content,
    isPublished: row.is_published ?? (row.status === 'Published'),
    status: row.status,
  }
}

/**
 * Fetches published workshops from Supabase (falls back to local data if unconfigured).
 */
export async function fetchPublishedWorkshops() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('workshops')
        .select('*')
        .eq('is_published', true)
        .eq('status', 'Published')
        .order('created_at', { ascending: false })

      if (!error && data && data.length > 0) {
        const workshops = await Promise.all(
          data.map(async (row) => {
            const workshop = mapDatabaseWorkshop(row)
            workshop.imageUrl = await resolveMediaImageUrl(workshop.imageUrl)
            return workshop
          })
        )
        return { data: workshops, error: null, isRemote: true }
      }
    } catch (err) {
      console.warn('Supabase workshops fetch error, using fallback:', err.message)
    }
  }

  return {
    data: publishedWorkshops.filter((w) => w.isPublished),
    error: null,
    isRemote: false,
  }
}

/**
 * Fetches a single published workshop by ID or slug.
 */
export async function fetchPublishedWorkshopById(id) {
  if (isSupabaseConfigured && supabase) {
    try {
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
      let query = supabase.from('workshops').select('*').eq('is_published', true)
      if (isUuid) {
        query = query.eq('id', id)
      } else {
        query = query.eq('slug', id)
      }
      const { data, error } = await query.maybeSingle()
      if (!error && data) {
        const workshop = mapDatabaseWorkshop(data)
        workshop.imageUrl = await resolveMediaImageUrl(workshop.imageUrl)
        return { data: workshop, error: null, isRemote: true }
      }
    } catch (err) {
      console.warn('Supabase fetch workshop by id error:', err.message)
    }
  }

  const local = publishedWorkshops.find((w) => (w.id === id || w.slug === id) && w.isPublished)
  return { data: local || null, error: null, isRemote: false }
}

/**
 * Fetches published announcements from Supabase (falls back to local data if unconfigured).
 */
export async function fetchPublishedAnnouncements() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .eq('is_published', true)
        .eq('status', 'Published')
        .order('publication_date', { ascending: false })

      if (!error && data && data.length > 0) {
        const announcements = await Promise.all(
          data.map(async (row) => {
            const announcement = mapDatabaseAnnouncement(row)
            announcement.imageUrl = await resolveMediaImageUrl(announcement.imageUrl)
            return announcement
          })
        )
        return { data: announcements, error: null, isRemote: true }
      }
    } catch (err) {
      console.warn('Supabase announcements fetch error, using fallback:', err.message)
    }
  }

  return {
    data: publishedAnnouncements.filter((a) => a.isPublished),
    error: null,
    isRemote: false,
  }
}

/**
 * Fetches a single published announcement by ID or slug.
 */
export async function fetchPublishedAnnouncementById(id) {
  if (isSupabaseConfigured && supabase) {
    try {
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
      let query = supabase.from('announcements').select('*').eq('is_published', true)
      if (isUuid) {
        query = query.eq('id', id)
      } else {
        query = query.eq('slug', id)
      }
      const { data, error } = await query.maybeSingle()
      if (!error && data) {
        const announcement = mapDatabaseAnnouncement(data)
        announcement.imageUrl = await resolveMediaImageUrl(announcement.imageUrl)
        return { data: announcement, error: null, isRemote: true }
      }
    } catch (err) {
      console.warn('Supabase fetch announcement by id error:', err.message)
    }
  }

  const local = publishedAnnouncements.find((a) => (a.id === id || a.slug === id) && a.isPublished)
  return { data: local || null, error: null, isRemote: false }
}

/**
 * Fetches published exam schedules from Supabase.
 */
export async function fetchPublishedExamSchedules() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('exam_schedules')
        .select('*')
        .in('status', ['Upcoming', 'Active'])
        .order('registration_deadline', { ascending: true })

      if (!error && data) {
        return { data, error: null, isRemote: true }
      }
    } catch (err) {
      console.warn('Supabase exam schedules fetch error:', err.message)
    }
  }

  return { data: [], error: null, isRemote: false }
}

/**
 * Fetches verified site settings from the 'site_settings' Supabase table.
 */
export async function fetchRemoteSiteSettings() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 'default_config')
        .maybeSingle()

      if (!error && data) {
        return {
          data: {
            name: data.site_name || 'BZ Education',
            siteName: data.site_name || 'BZ Education',
            tagline: data.tagline,
            officeHours: data.office_hours || '',
            address: data.address || '',
            email: data.email ?? DEFAULT_SITE_CONFIG.email,
            phone: data.phone || '03459364951',
            whatsappNumber: data.whatsapp_number || '03459364951',
            whatsappCountryCode: data.whatsapp_country_code || '92',
            whatsappCommunityUrl: data.whatsapp_community_url || DEFAULT_SITE_CONFIG.whatsappCommunityUrl,
            facebookUrl: data.facebook_url || DEFAULT_SITE_CONFIG.facebookUrl,
            youtubeUrl: data.youtube_url || DEFAULT_SITE_CONFIG.youtubeUrl,
            whatsappPrefilledMessage: data.whatsapp_prefilled_message || '',
            enableWhatsAppContact: data.enable_whatsapp_contact ?? true,
            enableWhatsAppCommunity: data.enable_whatsapp_community ?? true,
            enableFacebook: data.enable_facebook ?? true,
            enableYouTube: data.enable_youtube ?? true,
            enableEmail: data.enable_email ?? true,
            allowPublicInquiries: data.allow_public_inquiries ?? true,
            heroHeading: data.hero_heading || '',
            heroSubheading: data.hero_subheading || '',
            heroPrimaryCta: data.hero_primary_cta || '',
            heroSecondaryCta: data.hero_secondary_cta || '',
            heroImageUrl: await resolveMediaImageUrl(data.hero_image_url || ''),
            aboutHeading: data.about_heading || '',
            aboutDescription: data.about_description || '',
            aboutMission: data.about_mission || '',
            aboutImageUrl: await resolveMediaImageUrl(data.about_image_url || ''),
            admissionSummary: data.admission_summary || '',
            assignmentSummary: data.assignment_summary || '',
            examinationSummary: data.examination_summary || '',
            footerTagline: data.footer_tagline || '',
            footerCopyright: data.footer_copyright || '',
            faqs: Array.isArray(data.faqs) && data.faqs.length > 0 ? data.faqs : DEFAULT_SITE_CONFIG.faqs,
            servicesCatalog: Array.isArray(data.services_catalog) ? data.services_catalog : [],
            bannerEnabled: data.banner_enabled ?? false,
            bannerText: data.banner_text || '',
            bannerLink: data.banner_link || '',
            metaTitleTemplate: data.meta_title_template || '',
            defaultMetaDescription: data.default_meta_description || '',
            metaKeywords: data.meta_keywords || '',
            canonicalBaseUrl: data.canonical_base_url || '',
            ogTitle: data.og_title || '',
            ogDescription: data.og_description || '',
            ogImage: data.og_image || '',
            allowIndexation: data.allow_indexation ?? true,
            googleSearchConsoleTag: data.google_search_console_tag || '',
          },
          error: null,
          isRemote: true,
        }
      }
    } catch (err) {
      console.warn('Supabase site settings fetch error:', err.message)
    }
  }

  return { data: DEFAULT_SITE_CONFIG, error: null, isRemote: false }
}

/**
 * Persists site settings to the 'site_settings' Supabase table.
 */
export async function updateRemoteSiteSettings(settings) {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, error: 'Supabase is not configured' }
  }

  try {
    const basePayload = {
      id: 'default_config',
      site_name: settings.name || settings.siteName || 'BZ Education',
      tagline: settings.tagline || 'Your Pathway to Achievement.',
      office_hours: settings.officeHours || '',
      address: settings.address || '',
      email: settings.email ?? '',
      phone: settings.phone || '03459364951',
      whatsapp_number: settings.whatsappNumber || '03459364951',
      whatsapp_country_code: settings.whatsappCountryCode || '92',
      whatsapp_community_url: settings.whatsappCommunityUrl ?? '',
      facebook_url: settings.facebookUrl ?? '',
      youtube_url: settings.youtubeUrl ?? '',
      whatsapp_prefilled_message: settings.whatsappPrefilledMessage ?? '',
      enable_whatsapp_contact: settings.enableWhatsAppContact ?? true,
      enable_whatsapp_community: settings.enableWhatsAppCommunity ?? true,
      enable_facebook: settings.enableFacebook ?? true,
      enable_youtube: settings.enableYouTube ?? true,
      enable_email: settings.enableEmail ?? true,
      allow_public_inquiries: settings.allowPublicInquiries ?? true,
      hero_heading: settings.heroHeading || '',
      hero_subheading: settings.heroSubheading || '',
      hero_primary_cta: settings.heroPrimaryCta || '',
      hero_secondary_cta: settings.heroSecondaryCta || '',
      about_mission: settings.aboutMission || '',
      banner_enabled: settings.bannerEnabled ?? false,
      banner_text: settings.bannerText || '',
      banner_link: settings.bannerLink || '',
      meta_title_template: settings.metaTitleTemplate || '',
      default_meta_description: settings.defaultMetaDescription || '',
      meta_keywords: settings.metaKeywords || '',
      canonical_base_url: settings.canonicalBaseUrl || '',
      og_title: settings.ogTitle || '',
      og_description: settings.ogDescription || '',
      og_image: settings.ogImage || '',
      allow_indexation: settings.allowIndexation ?? true,
      google_search_console_tag: settings.googleSearchConsoleTag || '',
      updated_at: new Date().toISOString(),
    }

    const extendedPayload = {
      ...basePayload,
      hero_image_url: getStoredMediaReference(settings.heroImageUrl),
      about_heading: settings.aboutHeading ?? '',
      about_description: settings.aboutDescription ?? '',
      about_image_url: getStoredMediaReference(settings.aboutImageUrl),
      admission_summary: settings.admissionSummary ?? '',
      assignment_summary: settings.assignmentSummary ?? '',
      examination_summary: settings.examinationSummary ?? '',
      footer_tagline: settings.footerTagline ?? '',
      footer_copyright: settings.footerCopyright ?? '',
      faqs: Array.isArray(settings.faqs) ? settings.faqs : [],
      services_catalog: Array.isArray(settings.servicesCatalog) ? settings.servicesCatalog : [],
    }

    const { data, error } = await supabase
      .from('site_settings')
      .upsert([extendedPayload])
      .select()

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, data: data?.[0] }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Fetches aggregated real database statistics for the Admin Dashboard.
 */
export async function fetchAdminStats() {
  if (!isSupabaseConfigured || !supabase) {
    return null
  }

  try {
    const [
      { count: admCount },
      { count: asgCount },
      { count: srvCount },
      { count: msgCount },
      { count: wsCount },
      { count: pendingAdm },
      { count: pendingAsg },
      { count: pendingSrv },
      { count: pendingMsg },
      { count: approvedAdm },
      { count: approvedAsg },
      { count: rejectedAdm },
      { count: rejectedAsg },
    ] = await Promise.all([
      supabase.from('admission_requests').select('*', { count: 'exact', head: true }),
      supabase.from('assignment_requests').select('*', { count: 'exact', head: true }),
      supabase.from('service_requests').select('*', { count: 'exact', head: true }),
      supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
      supabase.from('workshops').select('*', { count: 'exact', head: true }).eq('status', 'Published'),
      supabase.from('admission_requests').select('*', { count: 'exact', head: true }).eq('status', 'Pending'),
      supabase.from('assignment_requests').select('*', { count: 'exact', head: true }).eq('status', 'Pending'),
      supabase.from('service_requests').select('*', { count: 'exact', head: true }).eq('status', 'Pending'),
      supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('status', 'Pending'),
      supabase.from('admission_requests').select('*', { count: 'exact', head: true }).eq('status', 'Approved'),
      supabase.from('assignment_requests').select('*', { count: 'exact', head: true }).eq('status', 'Approved'),
      supabase.from('admission_requests').select('*', { count: 'exact', head: true }).eq('status', 'Rejected'),
      supabase.from('assignment_requests').select('*', { count: 'exact', head: true }).eq('status', 'Rejected'),
    ])

    const totalRequests = (admCount || 0) + (asgCount || 0) + (srvCount || 0) + (msgCount || 0)
    const pendingRequests = (pendingAdm || 0) + (pendingAsg || 0) + (pendingSrv || 0) + (pendingMsg || 0)
    const approvedRequests = (approvedAdm || 0) + (approvedAsg || 0)
    const rejectedRequests = (rejectedAdm || 0) + (rejectedAsg || 0)
    const upcomingWorkshopsCount = wsCount || 0

    return {
      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      upcomingWorkshopsCount,
    }
  } catch (err) {
    console.warn('Error fetching Supabase admin stats:', err.message)
    return null
  }
}

/**
 * Performs paginated, filtered administrative search queries on real Supabase tables.
 */
export async function fetchRemoteTableRecords(collectionKey, {
  search = '',
  statusFilter = 'all',
  page = 1,
  pageSize = 6,
} = {}) {
  const tableName = TABLE_MAP[collectionKey]
  if (!tableName || !isSupabaseConfigured || !supabase) {
    return null
  }

  try {
    let query = supabase.from(tableName).select('*', { count: 'exact' })

    // Apply status filter
    if (statusFilter !== 'all') {
      if (tableName === 'announcements' || tableName === 'workshops') {
        if (statusFilter === 'published') {
          query = query.eq('is_published', true)
        } else if (statusFilter === 'draft') {
          query = query.eq('is_published', false)
        } else {
          query = query.eq('status', statusFilter)
        }
      } else {
        query = query.eq('status', statusFilter)
      }
    }

    // Apply search filter
    if (search.trim()) {
      const q = `%${search.trim()}%`
      if (
        tableName === 'admission_requests' ||
        tableName === 'assignment_requests' ||
        tableName === 'examination_inquiries' ||
        tableName === 'service_requests' ||
        tableName === 'contact_messages'
      ) {
        query = query.or(`full_name.ilike.${q},email.ilike.${q},reference_number.ilike.${q}`)
      } else if (tableName === 'workshops' || tableName === 'announcements') {
        query = query.or(`title.ilike.${q},category.ilike.${q}`)
      } else if (tableName === 'exam_schedules') {
        query = query.or(`exam_title.ilike.${q},awarding_body.ilike.${q}`)
      } else if (tableName === 'workshop_registrations') {
        query = query.or(`full_name.ilike.${q},email.ilike.${q},ticket_code.ilike.${q}`)
      }
    }

    // Pagination
    const from = (page - 1) * pageSize
    const to = from + pageSize - 1
    query = query.range(from, to).order('created_at', { ascending: false })

    const { data, count, error } = await query

    if (error) {
      throw error
    }

    // Standardize IDs and fields for the frontend components
    const mapped = (data || []).map((item) => ({
      ...item,
      id: item.reference_number || item.ticket_code || item.schedule_code || item.slug || item.id,
      date: item.publication_date || item.created_at?.split('T')[0] || item.date_label || '',
      fullName: item.full_name || item.name || '',
      programSubject: item.program_subject || '',
      examDetails: item.exam_details || item.details?.examDetails || item.subject || '',
      preferredDate: item.preferred_date || item.details?.preferredDate || item.date || '',
      examTitle: item.exam_title || '',
      awardingBody: item.awarding_body || '',
      registrationDeadline: item.registration_deadline || '',
      examWindow: item.exam_window || '',
      venueType: item.venue_type || '',
      documentName: item.document_path ? item.document_path.split('/').pop() : null,
      attachmentName: item.document_path ? item.document_path.split('/').pop() : null,
      notes: item.admin_notes || '',
    }))

    const total = count || 0
    const totalPages = Math.ceil(total / pageSize) || 1

    return {
      items: mapped,
      total,
      totalPages,
      currentPage: page,
      pageSize,
    }
  } catch (err) {
    console.warn(`Supabase query error on ${tableName}:`, err.message)
    return null
  }
}
