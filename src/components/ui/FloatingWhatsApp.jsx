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
        className="group relative flex items-center justify-center size-13 sm:size-14 rounded-full bg-[#172B45] text-white shadow-xl hover:bg-[#25D366] transition-all duration-300 hover:scale-105 border-2 border-[#B89A62] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A62]"
        aria-label="Chat directly on WhatsApp with a BZ Education academic adviser"
        title="Chat with BZ Education on WhatsApp"
      >
        {/* Pulsing indicator */}
        <span className="absolute -top-1 -right-1 flex size-3.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#25D366] opacity-75" />
          <span className="relative inline-flex size-3.5 rounded-full bg-[#25D366] border border-white" />
        </span>

        {/* WhatsApp Icon */}
        <WhatsAppIcon className="size-7 transition-transform group-hover:scale-110" />

        {/* Desktop Hover Tooltip */}
        <span className="pointer-events-none absolute right-16 hidden sm:group-hover:flex items-center gap-1.5 whitespace-nowrap rounded-xs bg-[#172B45] px-3 py-1.5 text-xs font-semibold text-white shadow-lg border border-[#B89A62]/40 animate-fade-in font-body">
          <span>Chat on WhatsApp</span>
        </span>
      </a>
    </aside>
  )
}
