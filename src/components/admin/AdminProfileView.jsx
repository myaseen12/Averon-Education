import { useState } from 'react'
import {
  ShieldCheck,
  LogOut,
  ExternalLink,
  KeyRound,
  Lock,
  Database,
  CheckCircle2,
  AlertCircle,
  Save,
} from 'lucide-react'
import { Button, Input } from '../ui'
import { isSupabaseConfigured } from '../../lib/supabase'
import { updateAdminPassword, updateAdminProfileName } from '../../lib/adminAuth'

export default function AdminProfileView({ user, onProfileUpdated, onRequestLogout }) {
  const [fullName, setFullName] = useState(user?.name || '')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [isSavingProfile, setIsSavingProfile] = useState(false)
  const [isSavingPassword, setIsSavingPassword] = useState(false)
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' })
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' })

  const handleProfileSave = async (e) => {
    e.preventDefault()
    setProfileMessage({ type: '', text: '' })
    setIsSavingProfile(true)
    const res = await updateAdminProfileName(user.id, fullName)
    setIsSavingProfile(false)

    if (res.success) {
      setProfileMessage({ type: 'success', text: 'Display name updated in admin_profiles.' })
      if (onProfileUpdated) onProfileUpdated({ ...user, name: fullName.trim() })
    } else {
      setProfileMessage({ type: 'error', text: res.error || 'Failed to update profile.' })
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    setPasswordMessage({ type: '', text: '' })

    if (newPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: 'New password must be at least 8 characters.' })
      return
    }
    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: 'error', text: 'Passwords do not match.' })
      return
    }

    setIsSavingPassword(true)
    const res = await updateAdminPassword(newPassword)
    setIsSavingPassword(false)

    if (res.success) {
      setNewPassword('')
      setConfirmPassword('')
      setPasswordMessage({ type: 'success', text: 'Administrator password updated cleanly.' })
    } else {
      setPasswordMessage({ type: 'error', text: res.error || 'Password update failed.' })
    }
  }

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'BZ'

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="border border-line bg-white p-6 shadow-rest sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Account & Access Control</span>
            <h2 className="type-title mt-1 text-navy">Admin Profile & Session Security</h2>
            <p className="type-small mt-1 text-muted">
              Manage your Supabase administrator identity, rotate your password, or terminate your session.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xs border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-gold transition-colors"
            >
              <span>Public Website</span>
              <ExternalLink className="size-3.5" />
            </a>
            <button
              type="button"
              onClick={onRequestLogout}
              className="inline-flex items-center gap-1.5 rounded-xs bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white tracking-wider uppercase hover:bg-red-700 transition-colors"
            >
              <LogOut className="size-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Identity Card & Name Update */}
        <div className="border border-line bg-white p-6 shadow-rest lg:col-span-5 space-y-6">
          <div className="flex items-center gap-4 border-b border-line pb-6">
            <div className="flex size-16 items-center justify-center rounded-full bg-navy text-gold font-heading text-xl font-bold border-2 border-gold/40">
              {initials}
            </div>
            <div className="min-w-0">
              <h3 className="font-heading text-lg font-bold text-navy truncate">
                {user?.name || 'BZ Administrator'}
              </h3>
              <p className="font-mono text-xs text-muted truncate mt-0.5">{user?.email}</p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold/15 border border-gold/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy font-heading">
                <ShieldCheck className="size-3 text-gold" />
                <span>{user?.role || 'admin'}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleProfileSave} className="space-y-4">
            <Input
              label="Administrator Display Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              disabled={isSavingProfile}
            />

            {profileMessage.text && (
              <div
                className={`flex items-center gap-2 text-xs font-semibold p-2.5 border ${
                  profileMessage.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-800'
                }`}
              >
                {profileMessage.type === 'success' ? (
                  <CheckCircle2 className="size-4 shrink-0" />
                ) : (
                  <AlertCircle className="size-4 shrink-0" />
                )}
                <span>{profileMessage.text}</span>
              </div>
            )}

            <Button
              type="submit"
              variant="secondary"
              size="sm"
              icon={Save}
              loading={isSavingProfile}
              disabled={isSavingProfile}
            >
              Update Display Name
            </Button>
          </form>

          <div className="pt-4 border-t border-line">
            <button
              type="button"
              onClick={onRequestLogout}
              className="w-full flex items-center justify-center gap-2 rounded-xs border border-red-200 bg-red-50 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors"
            >
              <LogOut className="size-4" />
              <span>Sign Out of Admin Console</span>
            </button>
          </div>
        </div>

        {/* Right Column: Password Change & Security Diagnostics */}
        <div className="border border-line bg-white p-6 shadow-rest lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div className="flex items-center gap-2.5">
              <KeyRound className="size-5 text-gold" />
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
                Security & Password Update
              </h3>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full ${
                isSupabaseConfigured
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-amber-50 text-amber-900 border border-amber-200'
              }`}
            >
              <span
                className={`size-2 rounded-full ${
                  isSupabaseConfigured ? 'bg-emerald-600' : 'bg-amber-500'
                }`}
              />
              {isSupabaseConfigured ? 'Supabase Auth Active' : 'Offline'}
            </span>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-4 border-b border-line pb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="New Password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                disabled={isSavingPassword}
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                disabled={isSavingPassword}
              />
            </div>

            {passwordMessage.text && (
              <div
                className={`flex items-center gap-2 text-xs font-semibold p-2.5 border ${
                  passwordMessage.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-800'
                }`}
              >
                {passwordMessage.type === 'success' ? (
                  <CheckCircle2 className="size-4 shrink-0" />
                ) : (
                  <AlertCircle className="size-4 shrink-0" />
                )}
                <span>{passwordMessage.text}</span>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="sm"
              icon={Lock}
              loading={isSavingPassword}
              disabled={isSavingPassword}
            >
              Update Administrator Password
            </Button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="border border-line p-4 bg-ivory/40 space-y-1">
              <span className="text-muted text-[11px] block">Database Enforcement</span>
              <p className="font-semibold text-navy font-mono flex items-center gap-1.5">
                <Database className="size-3.5 text-gold" />
                <span>PostgreSQL RLS (`public.is_admin()`)</span>
              </p>
            </div>

            <div className="border border-line p-4 bg-ivory/40 space-y-1">
              <span className="text-muted text-[11px] block">Public Admin Registration</span>
              <p className="font-semibold text-emerald-800 font-mono">
                Disabled (SQL Provisioning Only)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
