import { ArrowUpRight, Clock, MapPin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '../brand/Logo'
import Container from '../ui/Container'
import {
  WhatsAppIcon,
  WhatsAppCommunityIcon,
  FacebookIcon,
  YouTubeIcon,
} from '../brand/SocialIcons'
import { footerNav } from '../../lib/navigation'
import { useSiteConfig } from '../../context/useSiteConfig'

/**
 * Global Site Footer for BZ Education.
 * Grounded in charcoal with teal accents and verified channels.
 */
export default function Footer() {
  const currentYear = 2026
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

  return (
    <footer className="site-footer" role="contentinfo">
      <Container width="wide">
        <div className="site-footer-grid">
          {/* Brand Info & Official Channels */}
          <div className="footer-brand">
            <Logo tone="ivory" size="md" to="/" />
            <p className="footer-tagline">
              {config.footerTagline ||
                `${config.tagline} Empowering learners with structured guidance for admissions, study planning, and academic achievement.`}
            </p>
            <div className="footer-socials">
              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F3F5F4] hover:border-[#5FD0C0] hover:bg-[#0F766E] hover:text-white transition-colors"
                  aria-label="Direct WhatsApp Consultation"
                  title="Chat on WhatsApp"
                >
                  <WhatsAppIcon className="size-4.5" />
                </a>
              )}
              {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                <a
                  href={whatsappCommunityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F3F5F4] hover:border-[#5FD0C0] hover:bg-[#0F766E] hover:text-white transition-colors"
                  aria-label="Join Official WhatsApp Community"
                  title="Official WhatsApp Community"
                >
                  <WhatsAppCommunityIcon className="size-4.5" />
                </a>
              )}
              {isFacebookEnabled && facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F3F5F4] hover:border-[#5FD0C0] hover:bg-[#0F766E] hover:text-white transition-colors"
                  aria-label="BZ Education Official Facebook Page"
                  title="Official Facebook Page"
                >
                  <FacebookIcon className="size-4.5" />
                </a>
              )}
              {isYouTubeEnabled && youtubeUrl && (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F3F5F4] hover:border-[#5FD0C0] hover:bg-[#0F766E] hover:text-white transition-colors"
                  aria-label="Subscribe to BZ Education on YouTube"
                  title="Official YouTube Channel"
                >
                  <YouTubeIcon className="size-4.5" />
                </a>
              )}
              {isEmailEnabled && mailtoUrl && (
                <a
                  href={mailtoUrl}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F3F5F4] hover:border-[#5FD0C0] hover:bg-[#0F766E] hover:text-white transition-colors"
                  aria-label={`Email BZ Education at ${email}`}
                  title={email}
                >
                  <Mail className="size-4.5" />
                </a>
              )}
            </div>
          </div>

          {/* Educational Services */}
          <div>
            <h3 className="footer-heading">Our Services</h3>
            <ul className="footer-links">
              {footerNav.services.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Page Links */}
          <div>
            <h3 className="footer-heading">Explore Pages</h3>
            <ul className="footer-links">
              {footerNav.pages.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Channels */}
          <div>
            <h3 className="footer-heading">Advisory Contact</h3>
            <div className="space-y-3.5 text-sm text-[#F3F5F4]/85">
              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <div className="flex items-start gap-2.5">
                  <WhatsAppIcon className="size-4 text-[#5FD0C0] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5FD0C0] block">
                      WhatsApp Advisory
                    </span>
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#5FD0C0] transition-colors font-medium"
                    >
                      {whatsappDisplayNumber}
                    </a>
                  </div>
                </div>
              )}

              {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                <div className="flex items-start gap-2.5">
                  <WhatsAppCommunityIcon className="size-4 text-[#5FD0C0] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5FD0C0] block">
                      Student Community
                    </span>
                    <a
                      href={whatsappCommunityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#F3F5F4] hover:text-[#5FD0C0] transition-colors inline-flex items-center gap-1"
                    >
                      <span>Join WhatsApp Community</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {isEmailEnabled && email && mailtoUrl && (
                <div className="flex items-start gap-2.5">
                  <Mail className="size-4 text-[#5FD0C0] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5FD0C0] block">
                      Official Email
                    </span>
                    <a
                      href={mailtoUrl}
                      className="text-xs text-[#F3F5F4] hover:text-[#5FD0C0] transition-colors break-all"
                    >
                      {email}
                    </a>
                  </div>
                </div>
              )}

              {isYouTubeEnabled && youtubeUrl && (
                <div className="flex items-start gap-2.5">
                  <YouTubeIcon className="size-4 text-[#5FD0C0] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5FD0C0] block">
                      YouTube Channel
                    </span>
                    <a
                      href={youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#F3F5F4] hover:text-[#5FD0C0] transition-colors inline-flex items-center gap-1"
                    >
                      <span>Watch &amp; Subscribe</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {config.officeHours && (
                <div className="flex items-start gap-2.5">
                  <Clock className="size-4 text-[#5FD0C0] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-xs text-[#F3F5F4]/80">{config.officeHours}</span>
                </div>
              )}

              {config.address && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="size-4 text-[#5FD0C0] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-xs text-[#F3F5F4]/80">{config.address}</span>
                </div>
              )}
            </div>

            <div className="mt-5">
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0F766E] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B5F59] transition-colors"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Base */}
        <div className="footer-base">
          <p>© {currentYear} {config.footerCopyright || `${config.name}. All rights reserved.`}</p>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#F3F5F4]/75">
            <Link to="/privacy" className="hover:text-[#5FD0C0] transition-colors py-1">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#5FD0C0] transition-colors py-1">
              Terms &amp; Conditions
            </Link>
            <span className="font-semibold text-[#5FD0C0]">
              Your pathway to achievement.
            </span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
