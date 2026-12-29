import { useState } from 'react'
import {
  Shield,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  Database,
  ArrowLeft,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '../brand/Logo'
import { Button } from '../ui'
import { adminSignIn } from '../../lib/adminAuth'
import { isSupabaseConfigured } from '../../lib/supabase'
import { isValidEmail } from '../../lib/inquiryService'

export default function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!email.trim()) {
      nextErrors.email = 'Administrator email address is required.'
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!password) {
      nextErrors.password = 'Password is required.'
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }
    setFieldErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!validate()) {
      return
    }

    setIsSubmitting(true)
    const result = await adminSignIn({ email, password })
    setIsSubmitting(false)

    if (result.success) {
      onLoginSuccess(result.user)
    } else {
      setError(result.error || 'Authentication failed. Please check your credentials.')
    }
  }

  return (
    <div className="min-h-screen bg-ivory flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto space-y-6">
        {/* Back to Public Site */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-gold transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Public Website</span>
          </Link>
        </div>

        {/* Brand & Security Header */}
        <div className="text-center">
          <div className="inline-flex justify-center mb-3">
            <Logo size="lg" to="/" />
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy font-heading">
            <Shield className="size-3.5 text-gold" aria-hidden="true" />
            <span>Protected Admin Portal</span>
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold tracking-tight text-navy">
            BZ Education Administration
          </h1>
          <p className="mt-1 text-xs text-muted font-body">
            Sign in with your authorized Supabase administrator account.
          </p>
        </div>

        {/* Supabase Backend Setup Warning (Honest, Zero Fake Auth) */}
        {!isSupabaseConfigured ? (
          <div className="border border-amber-300 bg-amber-50 p-5 text-xs text-amber-950 shadow-rest space-y-2.5">
            <div className="flex items-start gap-2.5">
              <Database className="size-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="font-heading font-bold uppercase tracking-wider text-amber-900">
                  Supabase Configuration Required
                </p>
                <p className="leading-relaxed text-amber-900/90">
                  Live database credentials were not detected. Authentication is disabled until Supabase is configured in <code className="bg-amber-100 px-1 py-0.5 rounded-xs">.env</code>:
                </p>
                <pre className="bg-white/90 border border-amber-200 p-2.5 font-mono text-[11px] text-navy overflow-x-auto">
{`VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_project_key`}
                </pre>
                <p className="text-[11px] text-amber-900/80">
                  Then run the SQL migrations in <code className="font-mono">supabase/migrations/</code> and provision your admin account via <code className="font-mono">provision_initial_admin</code>.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="border border-line bg-white px-4 py-3 shadow-xs text-xs flex items-center justify-between">
            <span className="font-semibold text-navy">Authentication Provider:</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
              <span className="size-2 rounded-full bg-emerald-600" />
              Supabase Auth (Active)
            </span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900 animate-fade-in"
          >
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="border border-line bg-white p-7 sm:p-8 shadow-rest space-y-5"
        >
          {/* Email Input */}
          <div>
            <label
              htmlFor="admin-email"
              className="block font-heading text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
            >
              Administrator Email
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }))
                  if (error) setError('')
                }}
                placeholder="admin@bzeducation.org"
                disabled={isSubmitting}
                aria-invalid={Boolean(fieldErrors.email)}
                className={`w-full rounded-xs border bg-white pl-10 pr-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  fieldErrors.email ? 'border-red-400' : 'border-line focus:border-navy'
                }`}
              />
            </div>
            {fieldErrors.email && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.email}</p>
            )}
          </div>

          {/* Password Input with Show/Hide Toggle */}
          <div>
            <label
              htmlFor="admin-password"
              className="block font-heading text-xs font-semibold uppercase tracking-wider text-navy mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: '' }))
                  if (error) setError('')
                }}
                placeholder="Enter your password"
                disabled={isSubmitting}
                aria-invalid={Boolean(fieldErrors.password)}
                className={`w-full rounded-xs border bg-white pl-10 pr-11 py-2.5 text-sm text-charcoal placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  fieldErrors.password ? 'border-red-400' : 'border-line focus:border-navy'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-navy transition-colors rounded-xs"
                tabIndex={0}
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.password}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            iconRight={ArrowRight}
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing In...' : 'Sign In to Dashboard'}
          </Button>
        </form>

        {/* Security Notice */}
        <p className="text-center text-[11px] text-muted leading-relaxed">
          Public registration is disabled. All dashboard sessions are enforced by Supabase Auth and PostgreSQL Row Level Security.
        </p>
      </div>
    </div>
  )
}
