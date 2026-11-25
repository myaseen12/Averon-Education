import { ArrowUpRight, Clock, MapPin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '../brand/Logo'
import Container from '../ui/Container'
import { WhatsAppIcon, WhatsAppCommunityIcon, FacebookIcon } from '../brand/SocialIcons'
import { footerNav } from '../../lib/navigation'
import { useSiteConfig } from '../../context/useSiteConfig'

/**
 * Elegant Footer component for BZ Education.
 * Grounded in primary navy with muted gold highlights and ivory typography.
 */
export default function Footer() {
  const currentYear = 2026
  const {
    config,
    whatsappChatUrl,
    whatsappDisplayNumber,
    whatsappCommunityUrl,
    facebookUrl,
    isWhatsAppContactEnabled,
    isWhatsAppCommunityEnabled,
    isFacebookEnabled,
  } = useSiteConfig()

  return (
    <footer className="site-footer" role="contentinfo">
      <Container width="wide">
        <div className="site-footer-grid">
          {/* Brand Info & Mission */}
          <div className="footer-brand">
            <Logo tone="ivory" size="md" to="/" />
            <p className="footer-tagline">
              {config.tagline} Empowering ambitious learners with structured pathways
              to academic excellence, admission guidance, and educational achievement.
            </p>
            <div className="footer-socials flex items-center gap-3 mt-4">
              {isFacebookEnabled && facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center size-9 rounded-sm border border-ivory/20 bg-ivory/5 text-ivory hover:border-gold hover:bg-gold hover:text-navy transition-all duration-200"
                  aria-label="BZ Education Official Facebook Page"
                  title="Official Facebook Page"
                >
                  <FacebookIcon className="size-4" />
                </a>
              )}
              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center size-9 rounded-sm border border-ivory/20 bg-ivory/5 text-ivory hover:border-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-200"
                  aria-label="Direct WhatsApp Consultation"
                  title="Chat on WhatsApp"
                >
                  <WhatsAppIcon className="size-4" />
                </a>
              )}
              {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                <a
                  href={whatsappCommunityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center size-9 rounded-sm border border-ivory/20 bg-ivory/5 text-ivory hover:border-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-200"
                  aria-label="Join Official WhatsApp Community"
                  title="Official WhatsApp Community"
                >
                  <WhatsAppCommunityIcon className="size-4" />
                </a>
              )}
            </div>
          </div>

          {/* Educational Services */}
          <div>
            <h4 className="footer-heading">Our Services</h4>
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
            <h4 className="footer-heading">Explore Pages</h4>
            <ul className="footer-links">
              {footerNav.pages.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details & WhatsApp Community */}
          <div>
            <h4 className="footer-heading">Advisory Contact</h4>
            <div className="space-y-3 text-sm text-ivory/85">
              {isWhatsAppContactEnabled && whatsappChatUrl && (
                <div className="flex items-start gap-2.5">
                  <WhatsAppIcon className="size-4 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold/90 block">
                      WhatsApp Advisory
                    </span>
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ivory hover:text-gold transition-colors font-mono font-medium"
                    >
                      {whatsappDisplayNumber}
                    </a>
                  </div>
                </div>
              )}

              {isWhatsAppCommunityEnabled && whatsappCommunityUrl && (
                <div className="flex items-start gap-2.5">
                  <WhatsAppCommunityIcon className="size-4 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold/90 block">
                      Student Community
                    </span>
                    <a
                      href={whatsappCommunityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-ivory hover:text-gold transition-colors inline-flex items-center gap-1"
                    >
                      <span>Join WhatsApp Channel</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <Clock className="size-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-xs text-ivory/80">{config.officeHours}</span>
              </div>

              {config.email && (
                <div className="flex items-start gap-2.5">
                  <Mail className="size-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-xs text-ivory/80">{config.email}</span>
                </div>
              )}

              {config.address && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="size-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-xs text-ivory/80">{config.address}</span>
                </div>
              )}
            </div>

            <div className="mt-5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors duration-200 hover:text-white"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Base */}
        <div className="footer-base">
          <p>© {currentYear} {config.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6 text-xs text-ivory/70">
            <Link to="/privacy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/design-system" className="hover:text-gold transition-colors">
              Design System
            </Link>
            <span className="uppercase tracking-widest text-gold/80">
              Your Pathway to Achievement
            </span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
