import { useState } from 'react'
import { Shield, Lock, Mail, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react'
import Logo from '../brand/Logo'
import { Button, Input } from '../ui'
import { adminSignIn } from '../../lib/adminAuth'
import { isSupabaseConfigured } from '../../lib/supabase'

export default function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState('admin@bzeducation.org')
  const [password, setPassword] = useState('AdminPass2026!')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    const result = await adminSignIn({ email, password })
    setIsSubmitting(false)

    if (result.success) {
      onLoginSuccess(result.user)
    } else {
      setError(result.error || 'Authentication failed. Please verify credentials.')
    }
  }

  const handleQuickDemoAccess = async () => {
    setIsSubmitting(true)
    setError('')
    const result = await adminSignIn({ isDemoBypass: true })
    setIsSubmitting(false)
    if (result.success) {
      onLoginSuccess(result.user)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Brand & Security Header */}
        <div className="text-center">
          <div className="inline-flex justify-center mb-4">
            <Logo size="lg" to="/" />
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-[#B89A62]/10 px-3 py-1 text-xs font-semibold text-navy">
            <Shield className="size-3.5 text-gold" aria-hidden="true" />
            <span>Administrative Console Access</span>
          </div>
          <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-navy">
            Sign in to Administration Desk
          </h2>
          <p className="mt-1 text-xs text-muted">
            Internal operations portal for admissions, inquiries, workshops, and content governance.
          </p>
        </div>

        {/* Security & Infrastructure Status Banner */}
        <div className="border border-line bg-white p-4 shadow-sm text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-navy">Authentication Provider:</span>
            <span className={`inline-flex items-center gap-1.5 font-medium ${isSupabaseConfigured ? 'text-emerald-700' : 'text-amber-800'}`}>
              <span className={`size-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-600' : 'bg-amber-500'}`} />
              {isSupabaseConfigured ? 'Supabase Auth (Remote)' : 'Development Mode (Local Standby)'}
            </span>
          </div>
          <p className="text-muted leading-relaxed">
            {isSupabaseConfigured
              ? 'Secured with Supabase session tokens. Public registration is disabled; only verified staff accounts may sign in.'
              : 'Local development environment. Pre-filled with demo credentials to evaluate all management controls locally.'}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-900">
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="border border-line bg-white p-8 shadow-rest space-y-5">
          <Input
            label="Administrative Email"
            type="email"
            required
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@bzeducation.org"
            disabled={isSubmitting}
          />

          <Input
            label="Password"
            type="password"
            required
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            disabled={isSubmitting}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            iconRight={ArrowRight}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Authenticating...' : 'Sign In to Dashboard'}
          </Button>

          {!isSupabaseConfigured && (
            <div className="pt-2 border-t border-line">
              <button
                type="button"
                onClick={handleQuickDemoAccess}
                className="w-full text-center text-xs font-semibold text-gold hover:text-navy transition-colors py-1 flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="size-3.5 text-gold" aria-hidden="true" />
                <span>One-Click Development Access (Demo Session)</span>
              </button>
            </div>
          )}
        </form>

        {/* Security Disclaimers */}
        <div className="text-center text-xs text-muted">
          <p>
            BZ Education Security Policy: Strictly no public user or candidate accounts. All applicant requests are reviewed privately by authorized personnel.
          </p>
        </div>
      </div>
    </div>
  )
}
