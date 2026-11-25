import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { SiteConfigProvider } from './context/SiteConfigContext'

export default function App() {
  return (
    <BrowserRouter>
      <SiteConfigProvider>
        <AppRoutes />
      </SiteConfigProvider>
    </BrowserRouter>
  )
}
