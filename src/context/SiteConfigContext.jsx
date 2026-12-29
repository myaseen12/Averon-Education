import { useState, useEffect, useMemo } from 'react'
import { SiteConfigContext } from './context'
import {
  getStoredSiteConfig,
  persistSiteConfig,
  buildWhatsAppChatUrl,
  buildMailtoUrl,
  formatWhatsAppDisplayNumber,
} from '../lib/site'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { fetchRemoteSiteSettings } from '../lib/supabaseService'

export function SiteConfigProvider({ children }) {
  const [config, setConfig] = useState(() => getStoredSiteConfig())
  const [remoteSyncCount, setRemoteSyncCount] = useState(0)

  useEffect(() => {
    let isMounted = true

    async function loadRemoteSettings() {
      if (isSupabaseConfigured && supabase) {
        const res = await fetchRemoteSiteSettings()
        if (isMounted && res.data && res.isRemote) {
          const merged = persistSiteConfig(res.data)
          setConfig(merged)
          setRemoteSyncCount((c) => c + 1)
        }
      }
    }

    loadRemoteSettings()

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
      isMounted = false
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
    const mailtoUrl = buildMailtoUrl(config.email)

    return {
      config,
      remoteSyncCount,
      updateConfig,
      whatsappChatUrl: chatUrl,
      whatsappDisplayNumber: displayNumber,
      whatsappCommunityUrl: config.whatsappCommunityUrl,
      facebookUrl: config.facebookUrl,
      youtubeUrl: config.youtubeUrl,
      email: config.email,
      mailtoUrl,
      isWhatsAppContactEnabled: config.enableWhatsAppContact ?? true,
      isWhatsAppCommunityEnabled: config.enableWhatsAppCommunity ?? true,
      isFacebookEnabled: config.enableFacebook ?? true,
      isYouTubeEnabled: config.enableYouTube ?? true,
      isEmailEnabled: config.enableEmail ?? true,
    }
  }, [config, remoteSyncCount])

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  )
}
