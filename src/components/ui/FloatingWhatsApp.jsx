import { useSiteConfig } from '../../context/useSiteConfig'
import { WhatsAppIcon } from '../brand/SocialIcons'

export default function FloatingWhatsApp() {
  const { whatsappChatUrl, isWhatsAppContactEnabled } = useSiteConfig()

  if (!isWhatsAppContactEnabled || !whatsappChatUrl) return null

  return (
    <aside
      aria-label="Instant WhatsApp advisory chat"
      className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6"
    >
      <a
        href={whatsappChatUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center size-14 rounded-full bg-[#1F2933] text-white shadow-xl hover:bg-[#0F766E] transition-all duration-300 hover:scale-105 border-2 border-[#FFC83D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC83D]"
        aria-label="Chat directly on WhatsApp with a BZ Education academic adviser"
        title="Chat with BZ Education on WhatsApp"
      >
        {/* Status Indicator */}
        <span className="absolute -top-0.5 -right-0.5 flex size-3.5" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#0F766E] opacity-75" />
          <span className="relative inline-flex size-3.5 rounded-full bg-[#0F766E] border border-white" />
        </span>

        <WhatsAppIcon className="size-7 transition-transform group-hover:scale-110" />

        <span className="pointer-events-none absolute right-16 hidden sm:group-hover:flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1F2933] px-3.5 py-2 text-xs font-semibold text-white shadow-lg border border-[#FFC83D]/50">
          <span>Chat on WhatsApp</span>
        </span>
      </a>
    </aside>
  )
}
