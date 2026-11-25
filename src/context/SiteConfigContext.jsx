import { useState, useEffect, useMemo } from 'react'
import { SiteConfigContext } from './context'
import {
  getStoredSiteConfig,
  persistSiteConfig,
  buildWhatsAppChatUrl,
  formatWhatsAppDisplayNumber,
} from '../lib/site'

export function SiteConfigProvider({ children }) {
  const [config, setConfig] = useState(() => getStoredSiteConfig())

  useEffect(() => {
    function handleConfigUpdate(e) {
      if (e.detail) {
        setConfig(e.detail)
      } else {
        setConfig(getStoredSiteConfig())
      }
    }

    window.addEventListener('bz_site_config_updated', handleConfigUpdate)
    window.addEventListener('storage', handleConfigUpdate)

    return () => {
      window.removeEventListener('bz_site_config_updated', handleConfigUpdate)
      window.removeEventListener('storage', handleConfigUpdate)
    }
  }, [])

  const updateConfig = (newValues) => {
    const updated = persistSiteConfig(newValues)
    setConfig(updated)
    return updated
  }

  const value = useMemo(() => {
    const chatUrl = buildWhatsAppChatUrl(
      config.whatsappNumber,
      config.whatsappPrefilledMessage,
      config.whatsappCountryCode
    )
    const displayNumber = formatWhatsAppDisplayNumber(config.whatsappNumber)

    return {
      config,
      updateConfig,
      whatsappChatUrl: chatUrl,
      whatsappDisplayNumber: displayNumber,
      whatsappCommunityUrl: config.whatsappCommunityUrl,
      facebookUrl: config.facebookUrl,
      isWhatsAppContactEnabled: config.enableWhatsAppContact,
      isWhatsAppCommunityEnabled: config.enableWhatsAppCommunity,
      isFacebookEnabled: config.enableFacebook,
    }
  }, [config])

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  )
}
