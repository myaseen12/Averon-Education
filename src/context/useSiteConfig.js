import { useContext } from 'react'
import { SiteConfigContext } from './context'
import {
  getStoredSiteConfig,
  persistSiteConfig,
  buildWhatsAppChatUrl,
  formatWhatsAppDisplayNumber,
} from '../lib/site'

export function useSiteConfig() {
  const context = useContext(SiteConfigContext)
  if (!context) {
    // Fallback if rendered outside of provider
    const cfg = getStoredSiteConfig()
    return {
      config: cfg,
      updateConfig: persistSiteConfig,
      whatsappChatUrl: buildWhatsAppChatUrl(cfg.whatsappNumber, cfg.whatsappPrefilledMessage, cfg.whatsappCountryCode),
      whatsappDisplayNumber: formatWhatsAppDisplayNumber(cfg.whatsappNumber),
      whatsappCommunityUrl: cfg.whatsappCommunityUrl,
      facebookUrl: cfg.facebookUrl,
      isWhatsAppContactEnabled: cfg.enableWhatsAppContact,
      isWhatsAppCommunityEnabled: cfg.enableWhatsAppCommunity,
      isFacebookEnabled: cfg.enableFacebook,
    }
  }
  return context
}
