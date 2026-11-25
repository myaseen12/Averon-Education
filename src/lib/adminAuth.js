import { isSupabaseConfigured, supabase } from './supabase'

const DEMO_SESSION_KEY = 'bz_education_admin_session'

/**
 * Checks current administrative session.
 */
export async function getAdminSession() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session }, error } = await supabase.auth.getSession()
      if (error || !session) return null
      return {
        user: session.user,
        mode: 'supabase',
      }
    } catch {
      return null
    }
  }

  // Local demo session storage fallback
  try {
    const raw = sessionStorage.getItem(DEMO_SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

/**
 * Signs in administrator.
 */
export async function adminSignIn({ email, password, isDemoBypass = false }) {
  if (isSupabaseConfigured) {
    if (isDemoBypass) {
      return {
        success: false,
        error: 'Demo authentication bypass is strictly disabled when live Supabase is configured.',
      }
    }

    if (!supabase) {
      return { success: false, error: 'Supabase client is not initialized.' }
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (error) {
        return { success: false, error: error.message }
      }

      // Verify active admin profile permissions
      const { data: profile, error: profileError } = await supabase
        .from('admin_profiles')
        .select('role, is_active, full_name')
        .eq('id', data.user.id)
        .maybeSingle()

      if (profileError || !profile || !profile.is_active) {
        await supabase.auth.signOut()
        return {
          success: false,
          error: 'Access denied: Your account does not possess authorized administrator privileges for BZ Education.',
        }
      }

      return {
        success: true,
        user: {
          ...data.user,
          role: profile.role,
          name: profile.full_name || 'BZ Administrator',
        },
        mode: 'supabase',
      }
    } catch (err) {
      return { success: false, error: err.message || 'Authentication error.' }
    }
  }

  // Local Development Demo Authentication:
  // When Supabase is not yet configured with production keys,
  // we allow verified local administrative sign-in with clear disclosure.
  if (isDemoBypass || (email && password && password.length >= 6)) {
    const session = {
      user: {
        id: 'usr_admin_001',
        email: email.trim() || 'admin@bzeducation.org',
        name: 'BZ Chief Administrator',
        role: 'Administrator',
      },
      mode: 'demo',
      createdAt: new Date().toISOString(),
    }
    sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session))
    return {
      success: true,
      user: session.user,
      mode: 'demo',
    }
  }

  return {
    success: false,
    error: 'Invalid credentials. Password must be at least 6 characters.',
  }
}

/**
 * Signs out administrator.
 */
export async function adminSignOut() {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.auth.signOut()
    } catch {
      // ignore
    }
  }
  sessionStorage.removeItem(DEMO_SESSION_KEY)
  return { success: true }
}
