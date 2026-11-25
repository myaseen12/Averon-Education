/**
 * Centralized Site and Social Configuration for BZ Education.
 * Contains verified business contact information, official social channels,
 * and WhatsApp messaging parameters.
 */

export const DEFAULT_SITE_CONFIG = {
  name: 'BZ Education',
  tagline: 'Your Pathway to Achievement.',
  officeHours: 'Monday – Friday, Standard Business Hours',
  address: '', // Physical address pending final client confirmation
  email: '', // Direct email pending final client confirmation
  phone: '03459364951',

  // Official Verified Social & WhatsApp Details
  whatsappNumber: '03459364951',
  whatsappCountryCode: '92', // Pakistan (+92)
  whatsappCommunityUrl: 'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  facebookUrl: 'https://www.facebook.com/share/1L28BhZsWq/',
  whatsappPrefilledMessage: 'Assalam-o-Alaikum, I would like to get information about BZ Education services.',

  // Visibility and Feature Toggles
  enableWhatsAppContact: true,
  enableWhatsAppCommunity: true,
  enableFacebook: true,
  allowPublicInquiries: true,
}

const CONFIG_STORAGE_KEY = 'bz_education_site_config_v1'

/**
 * Loads the active configuration from storage or falls back to defaults.
 */
export function getStoredSiteConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY) || sessionStorage.getItem(CONFIG_STORAGE_KEY)
    if (raw) {
      return { ...DEFAULT_SITE_CONFIG, ...JSON.parse(raw) }
    }
  } catch {
    // ignore
  }
  return DEFAULT_SITE_CONFIG
}

/**
 * Persists updated configuration.
 */
export function persistSiteConfig(newConfig) {
  const merged = { ...DEFAULT_SITE_CONFIG, ...newConfig }
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(merged))
    sessionStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(merged))
    // Dispatch a storage event so all tabs and listeners update reactively
    window.dispatchEvent(new CustomEvent('bz_site_config_updated', { detail: merged }))
  } catch {
    // ignore
  }
  return merged
}

/**
 * Generates an international WhatsApp direct chat link.
 * Converts local Pakistani format (03459364951) to international format (923459364951).
 */
export function buildWhatsAppChatUrl(
  number = DEFAULT_SITE_CONFIG.whatsappNumber,
  message = DEFAULT_SITE_CONFIG.whatsappPrefilledMessage,
  countryCode = DEFAULT_SITE_CONFIG.whatsappCountryCode
) {
  if (!number) return ''

  // Strip non-digits
  let cleanNumber = number.replace(/\D/g, '')

  // If number starts with 0 (e.g. 03459364951), strip leading zero and prepend country code
  if (cleanNumber.startsWith('0')) {
    cleanNumber = `${countryCode}${cleanNumber.slice(1)}`
  } else if (!cleanNumber.startsWith(countryCode) && cleanNumber.length === 10) {
    cleanNumber = `${countryCode}${cleanNumber}`
  }

  const encodedMessage = encodeURIComponent(message || '')
  return `https://wa.me/${cleanNumber}${encodedMessage ? `?text=${encodedMessage}` : ''}`
}

/**
 * Formats a domestic Pakistani mobile number for clear international presentation.
 * e.g. "03459364951" -> "+92 345 9364951"
 */
export function formatWhatsAppDisplayNumber(number = DEFAULT_SITE_CONFIG.whatsappNumber) {
  if (!number) return ''
  const clean = number.replace(/\D/g, '')

  if (clean.length === 11 && clean.startsWith('0')) {
    return `+92 ${clean.slice(1, 4)} ${clean.slice(4)}`
  }
  if (clean.length === 12 && clean.startsWith('92')) {
    return `+92 ${clean.slice(2, 5)} ${clean.slice(5)}`
  }
  return number
}

// Active singleton instance for static references
export const site = getStoredSiteConfig()
