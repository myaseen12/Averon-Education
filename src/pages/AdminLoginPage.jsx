import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import AdminLogin from '../components/admin/AdminLogin'
import { getAdminSession } from '../lib/adminAuth'
import { site } from '../lib/site'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isCheckingSession, setIsCheckingSession] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    document.title = `Admin Sign In | ${site.name}`
  }, [])

  useEffect(() => {
    let isMounted = true
    async function verifyExistingSession() {
      const session = await getAdminSession()
      if (isMounted) {
        setIsAuthenticated(Boolean(session?.user))
        setIsCheckingSession(false)
      }
    }
    verifyExistingSession()
    return () => {
      isMounted = false
    }
  }, [])

  if (isCheckingSession) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
          <p className="text-xs font-semibold uppercase tracking-wider text-navy font-heading">
            Checking Session...
          </p>
        </div>
      </div>
    )
  }

  if (isAuthenticated) {
    const destination = location.state?.from?.pathname || '/admin/dashboard'
    return <Navigate to={destination} replace />
  }

  return (
    <AdminLogin
      onLoginSuccess={() => {
        const destination = location.state?.from?.pathname || '/admin/dashboard'
        navigate(destination, { replace: true })
      }}
    />
  )
}
