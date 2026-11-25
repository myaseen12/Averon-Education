import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import FloatingWhatsApp from '../ui/FloatingWhatsApp'

/**
 * Global Site Layout for BZ Education.
 * Applies the consistent header, main shell, skip navigation target, and footer
 * across every page in the application.
 */
export default function SiteLayout() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
