import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { SiteConfigProvider } from './context/SiteConfigContext'
import { ThemeProvider } from './context/ThemeContext.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <SiteConfigProvider>
          <AppRoutes />
        </SiteConfigProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
