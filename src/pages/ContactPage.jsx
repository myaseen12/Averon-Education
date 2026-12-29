import { ExternalLink, Mail, MessageSquare, Phone, ShieldCheck } from 'lucide-react'
import { Container } from '../components/ui'
import ContactInquiryForm from '../components/ui/ContactInquiryForm'
import PageHero from '../components/ui/PageHero'
import {
  FacebookIcon,
  WhatsAppCommunityIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/brand/SocialIcons'
import { useSiteConfig } from '../context/useSiteConfig'
import { usePageMeta } from '../lib/usePageMeta'

export default function ContactPage() {
  const {
    config,
    whatsappChatUrl,
    whatsappDisplayNumber,
    whatsappCommunityUrl,
    facebookUrl,
    youtubeUrl,
    email,
    mailtoUrl,
    isWhatsAppContactEnabled,
    isWhatsAppCommunityEnabled,
    isFacebookEnabled,
    isYouTubeEnabled,
    isEmailEnabled,
  } = useSiteConfig()

  usePageMeta(
    `Contact Us | ${config.name} — Advisory Desk`,
    'Submit an academic inquiry or reach BZ Education directly via official WhatsApp (03459364951), email (bakhtzada.6451@gmail.com), WhatsApp Community, Facebook, or YouTube.'
  )

  return (
    <div>
      {/* 1. NAVY HERO */}
      <PageHero
        eyebrow="Advisory Desk"
        title="Connect directly with"
        highlight="BZ Education."
        description="Reach our academic advisory team regarding admissions planning, assignment support, examination coordination, or scheduled workshops."
      />

      {/* 2. FORM & DIRECT CHANNELS */}
      <section className="section-spacer" aria-labelledby="contact-form-section">
        <Container width="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactInquiryForm idPrefix="contact-page" />
            </div>

            {/* Verified Contact Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="ui-panel p-6 sm:p-8 space-y-6">
                <div>
                  <span className="type-eyebrow">Direct Channels</span>
                  <h2 className="type-title mt-2">Official Contact Details</h2>
                </div>

                {isWhatsAppContactEnabled && whatsappChatUrl && (
                  <div className="border-b border-[var(--border-subtle)] pb-5 space-y-3">
                    <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                      <Phone className="size-3.5 text-[#0F766E]" aria-hidden="true" />
                      <span>WhatsApp Direct Consultation</span>
                    </span>
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-heading text-lg font-bold text-[var(--text-heading)] hover:text-[#0F766E] transition-colors"
                    >
                      {whatsappDisplayNumber}
                    </a>
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm bg-[#0F766E] text-white border-[#0F766E] hover:bg-[#0B5F59] font-bold"
                    >
                      <WhatsAppIcon className="size-4" />
                      <span>Chat on WhatsApp</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                {isEmailEnabled && email && mailtoUrl && (
                  <div className="border-b border-[var(--border-subtle)] pb-5 space-y-3">
                    <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                      <Mail className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                      <span>Official Email Advisory</span>
                    </span>
                    <a
                      href={mailtoUrl}
                      className="block font-heading text-sm sm:text-base font-bold text-[var(--text-heading)] hover:text-[var(--color-blue)] break-all transition-colors"
                    >
                      {email}
                    </a>
                    <a href={mailtoUrl} className="btn btn-sm btn-primary">
                      <Mail className="size-4" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                  </div>
                )}

                <div className="space-y-2">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted-ui)]">
                    <MessageSquare className="size-3.5 text-[var(--color-blue)] dark:text-[var(--color-yellow)]" aria-hidden="true" />
                    <span>Consultation Scheduling</span>
                  </span>
                  <p className="text-xs leading-relaxed text-[var(--text-body)]">
                    Consultations are arranged by appointment. All inquiries submitted via our portal, WhatsApp, or email are reviewed directly by our advisory team.
                  </p>
                </div>
              </div>

              {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                <div className="ui-card p-6 space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#0F766E]/40 bg-[#0F766E]/10 px-3.5 py-1 text-xs font-bold text-[var(--text-heading)]">
                    <WhatsAppCommunityIcon className="size-3.5 text-[#0F766E]" />
                    <span>Student Community</span>
                  </span>
                  <h3 className="type-title">Join Our WhatsApp Community</h3>
                  <p className="type-small">
                    Receive deadline notices, workshop invitations, and verified bulletins without spam.
                  </p>
                  <div className="space-y-1.5 text-xs text-[var(--text-body)]">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="size-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                      <span>Moderated official academic updates</span>
                    </div>
                  </div>
                  <a
                    href={whatsappCommunityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-secondary w-full justify-between"
                  >
                    <span className="inline-flex items-center gap-2">
                          <WhatsAppCommunityIcon className="size-4 text-[#0F766E]" />
                      <span>Join WhatsApp Community</span>
                    </span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              {(isFacebookEnabled || isYouTubeEnabled) && (
                <div className="ui-card p-6 space-y-4">
                  <span className="type-eyebrow">Official Social Media</span>
                  <h3 className="type-title">Follow &amp; Watch BZ Education</h3>
                  <div className="grid gap-3">
                    {isFacebookEnabled && facebookUrl && (
                      <a
                        href={facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-secondary w-full justify-between"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FacebookIcon className="size-4 text-[#0F766E]" />
                          <span>Follow on Facebook</span>
                        </span>
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {isYouTubeEnabled && youtubeUrl && (
                      <a
                        href={youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm w-full justify-between bg-[#0F766E] text-white border-[#0F766E] hover:bg-[#0B5F59]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <YouTubeIcon className="size-4" />
                          <span>Watch &amp; Subscribe on YouTube</span>
                        </span>
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
