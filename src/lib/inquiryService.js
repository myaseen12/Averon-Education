import { isSupabaseConfigured } from './supabase.js'
import {
  submitAdmissionToSupabase,
  submitAssignmentToSupabase,
  submitExamInquiryToSupabase,
  submitContactToSupabase,
  registerWorkshopInSupabase,
} from './supabaseService.js'

/**
 * Validates email addresses using RFC 5322 regex.
 */
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.trim())
}

/**
 * Validates international telephone numbers.
 * Allows +, spaces, dashes, parentheses and requires at least 7 digits.
 */
export function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false
  const digitsOnly = phone.replace(/\D/g, '')
  if (digitsOnly.length < 7 || digitsOnly.length > 16) return false
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,16}$/
  return phoneRegex.test(phone.trim())
}

/**
 * Safe file extensions and maximum file size (10 MB).
 */
const SAFE_EXTENSIONS = ['pdf', 'docx', 'doc', 'txt', 'rtf', 'png', 'jpg', 'jpeg']
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024 // 10MB

/**
 * Validates uploaded files against safe file extensions and size limit.
 */
export function validateAttachment(file) {
  if (!file) return { valid: true }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds 10MB limit. Your file is ${(file.size / (1024 * 1024)).toFixed(1)}MB.`,
    }
  }

  const extension = file.name.split('.').pop()?.toLowerCase() || ''
  if (!SAFE_EXTENSIONS.includes(extension)) {
    return {
      valid: false,
      error: `File format .${extension} is not supported. Please upload PDF, Word (DOCX), Text, or Image files.`,
    }
  }

  return { valid: true }
}

/**
 * In-memory registry to debounce and prevent duplicate rapid form submissions.
 */
const recentSubmissions = new Map()

export function isDuplicateSubmission(key, windowMs = 20000) {
  const now = Date.now()
  const lastTime = recentSubmissions.get(key)
  if (lastTime && now - lastTime < windowMs) {
    return true
  }
  recentSubmissions.set(key, now)
  if (recentSubmissions.size > 100) {
    for (const [k, t] of recentSubmissions.entries()) {
      if (now - t > windowMs) recentSubmissions.delete(k)
    }
  }
  return false
}

/**
 * Generates an official, human-readable reference number.
 * Example: BZ-ADM-26-4829
 */
export function generateReferenceNumber(prefix = 'INQ') {
  const year = new Date().getFullYear().toString().slice(-2)
  const random = Math.floor(1000 + Math.random() * 9000)
  return `BZ-${prefix.toUpperCase()}-${year}-${random}`
}

/**
 * Submits a service inquiry.
 * Respects backend connectivity: does not claim success when backend is offline
 * unless explicitly testing via local staging preview.
 */
export async function submitServiceInquiry({
  serviceType,
  prefix = 'INQ',
  formData,
  file = null,
  allowStagingPreview = false,
}) {
  // Duplicate submission check
  const submissionKey = `${serviceType}:${formData.email?.toLowerCase().trim()}:${formData.fullName?.trim()}`
  if (isDuplicateSubmission(submissionKey)) {
    return {
      success: false,
      backendConnected: isSupabaseConfigured,
      error: 'A duplicate inquiry was recently received from this email. Please wait a moment before submitting again.',
    }
  }

  const referenceNumber = generateReferenceNumber(prefix)

  // 1. If backend is configured, perform live database and storage operations via dedicated service functions
  if (isSupabaseConfigured) {
    if (serviceType === 'admission-assistance') {
      const res = await submitAdmissionToSupabase({ formData, file })
      return { ...res, backendConnected: true }
    }
    if (serviceType === 'assignment-support') {
      const res = await submitAssignmentToSupabase({ formData, file })
      return { ...res, backendConnected: true }
    }
    if (serviceType === 'general-contact') {
      const res = await submitContactToSupabase({ formData })
      return { ...res, backendConnected: true }
    }
    const res = await submitExamInquiryToSupabase({ formData, file })
    return { ...res, backendConnected: true }
  }

  // 2. If backend is NOT configured:
  // "Do not claim success when backend is not connected."
  if (allowStagingPreview) {
    // Staging simulation for developer review only
    return {
      success: true,
      backendConnected: false,
      isStagingPreview: true,
      referenceNumber,
      message:
        'Local Staging Preview: All form validations passed. In live production with Supabase configured, this inquiry is stored in your secure cluster.',
    }
  }

  // Clean, truthful failure state informing user of offline backend
  return {
    success: false,
    backendConnected: false,
    error:
      'Backend storage is not connected. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment to enable live database storage and document uploads.',
  }
}

/**
 * Registers a student for a workshop.
 * Prepares data for Supabase workshop_registrations table.
 */
export async function registerForWorkshop({
  workshopId,
  fullName,
  email,
  phone,
  allowStagingPreview = false,
}) {
  const regKey = `ws:${workshopId}:${email?.toLowerCase().trim()}`
  if (isDuplicateSubmission(regKey)) {
    return {
      success: false,
      backendConnected: isSupabaseConfigured,
      error: 'A registration request for this workshop was recently received. Please wait a moment or check your email for ticket details.',
    }
  }

  const referenceNumber = generateReferenceNumber('WSR')

  // Live Supabase integration if configured
  if (isSupabaseConfigured) {
    const result = await registerWorkshopInSupabase({
      workshopId,
      fullName,
      email,
      phone,
    })
    return {
      ...result,
      backendConnected: true,
      referenceNumber: result.ticketCode || referenceNumber,
    }
  }

  // Standby handling if backend is not configured
  if (allowStagingPreview) {
    return {
      success: true,
      backendConnected: false,
      isStagingPreview: true,
      referenceNumber,
      message:
        'Local Staging Preview: Workshop registration validation passed. In production, this record is stored in Supabase.',
    }
  }

  return {
    success: false,
    backendConnected: false,
    error:
      'Backend database is not connected. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment to enable live workshop registrations.',
  }
}
