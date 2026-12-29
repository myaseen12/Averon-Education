/**
 * Centralized Site and Social Configuration for BZ Education.
 * Contains verified business contact information, official social channels,
 * and WhatsApp messaging parameters.
 */

export const DEFAULT_SITE_CONFIG = {
  name: 'BZ Education',
  tagline: 'Your Pathway to Achievement.',
  officeHours: '', // Business hours pending final client confirmation; consultations arranged by appointment
  address: '', // Physical address pending final client confirmation
  email: 'bakhtzada.6451@gmail.com',
  phone: '03459364951',

  // Official Verified Social & WhatsApp Details
  whatsappNumber: '03459364951',
  whatsappCountryCode: '92', // Pakistan (+92)
  whatsappCommunityUrl: 'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  facebookUrl: 'https://www.facebook.com/share/1L28BhZsWq/',
  youtubeUrl: 'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0',
  whatsappPrefilledMessage: 'Assalam-o-Alaikum, I would like to get information about BZ Education services.',

  // Visibility and Feature Toggles
  enableWhatsAppContact: true,
  enableWhatsAppCommunity: true,
  enableFacebook: true,
  enableYouTube: true,
  enableEmail: true,
  allowPublicInquiries: true,

  // Homepage Editor & Footer Defaults
  heroHeading: 'Your Pathway to Achievement.',
  heroSubheading:
    'Explore structured educational support, comprehensive admissions advisory, assignment preparation, and academic workshops designed to help ambitious scholars move forward with confidence.',
  heroPrimaryCta: 'Explore Services',
  heroSecondaryCta: 'Request Consultation',
  heroImageUrl:
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  aboutHeading: 'Dedicated Academic Guidance Built on Integrity',
  aboutDescription:
    'BZ Education is an educational support and academic advisory service founded to assist learners in navigating selective admissions, assignment preparation, and assessment arrangements with confidence.',
  aboutMission:
    'We believe educational advancement requires both strategic clarity and thoughtful individual attention. Our guidance emphasizes genuine understanding and disciplined preparation.',
  aboutImageUrl:
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
  admissionSummary:
    'Help students with admission-related guidance, information and registration inquiries.',
  assignmentSummary:
    'Academic guidance, tutoring, proofreading, feedback and concept explanation.',
  examinationSummary:
    'Examination-related coordination, schedule information and inquiries.',
  footerTagline:
    'Your Pathway to Achievement. Empowering ambitious learners with structured pathways to academic excellence, admission guidance, and educational achievement.',
  footerCopyright: 'BZ Education. All rights reserved.',
  bannerEnabled: false,
  bannerText:
    'Advisory registrations for the upcoming term are now open. Contact our desk for a consultation.',
  bannerLink: '/contact',

  // Frequently Asked Questions
  faqs: [
    {
      id: 'faq-1',
      question: 'What types of academic guidance does BZ Education provide?',
      answer:
        'BZ Education provides structured educational support across four primary areas: Higher Education Admissions Mentorship, Assignment Structure and Research Advisory, Examination Schedules and Arrangements, and Interactive Skills Workshops. Our guidance is individualized according to each candidate’s academic level and target institutions.',
    },
    {
      id: 'faq-2',
      question: 'How do I schedule an initial consultation or submit an inquiry?',
      answer:
        'You can submit an inquiry through our verified online forms on the Contact page or directly on the relevant service page (Admission Assistance or Assignment Support). Once submitted, our academic advisers evaluate your requirements and reach out via email or direct phone consultation.',
    },
    {
      id: 'faq-3',
      question: 'Are the workshops conducted online or in person?',
      answer:
        'We offer both interactive virtual sessions and structured physical workshops. Each published workshop listing clearly specifies the format, scheduled date, time zone, and instructions for attendance upon registration.',
    },
    {
      id: 'faq-4',
      question: 'What documents should I prepare when requesting admission assistance?',
      answer:
        'Prospective students typically provide current academic transcripts, intended fields of study or university choices, and any draft statements or resumes. This allows our advisory desk to conduct a preliminary academic assessment.',
    },
    {
      id: 'faq-5',
      question: 'How do I join the official BZ Education student community?',
      answer:
        'You can join our moderated WhatsApp Community using the verified link provided on this page. The community shares official academic deadline updates, workshop notifications, and study resources under strict academic moderation.',
    },
  ],
}

const CONFIG_STORAGE_KEY = 'bz_education_site_config_v1'

function restoreSocialLinkDefaults(config) {
  return {
    ...config,
    whatsappCommunityUrl: config.whatsappCommunityUrl || DEFAULT_SITE_CONFIG.whatsappCommunityUrl,
    facebookUrl: config.facebookUrl || DEFAULT_SITE_CONFIG.facebookUrl,
    youtubeUrl: config.youtubeUrl || DEFAULT_SITE_CONFIG.youtubeUrl,
  }
}

/**
 * Loads the active configuration from storage or falls back to defaults.
 */
export function getStoredSiteConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY) || sessionStorage.getItem(CONFIG_STORAGE_KEY)
    if (raw) {
      return restoreSocialLinkDefaults({ ...DEFAULT_SITE_CONFIG, ...JSON.parse(raw) })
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
  const merged = restoreSocialLinkDefaults({ ...DEFAULT_SITE_CONFIG, ...newConfig })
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

/**
 * Generates a functional mailto link for official email inquiries.
 */
export function buildMailtoUrl(
  email = DEFAULT_SITE_CONFIG.email,
  subject = 'BZ Education Service Inquiry'
) {
  if (!email || typeof email !== 'string' || !email.trim()) return ''
  const cleanEmail = email.trim()
  return subject ? `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}` : `mailto:${cleanEmail}`
}

// Active singleton instance for static references
export const site = getStoredSiteConfig()
