import { isSupabaseConfigured, supabase } from './supabase.js'

/**
 * Verifies the active Supabase session AND confirms the user has an active
 * row in public.admin_profiles. Never simulates authentication.
 */
export async function getAdminSession() {
  if (!isSupabaseConfigured || !supabase) {
    return null
  }

  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession()

    if (error || !session?.user) {
      return null
    }

    const { data: profile, error: profileError } = await supabase
      .from('admin_profiles')
      .select('id, email, full_name, role, is_active, created_at')
      .eq('id', session.user.id)
      .maybeSingle()

    if (profileError || !profile || !profile.is_active) {
      await supabase.auth.signOut()
      return null
    }

    return {
      user: {
        ...session.user,
        email: profile.email || session.user.email,
        name: profile.full_name || 'BZ Administrator',
        role: profile.role || 'admin',
        createdAt: profile.created_at || session.user.created_at,
      },
      session,
      mode: 'supabase',
    }
  } catch {
    return null
  }
}

/**
 * Signs in an administrator strictly via Supabase Auth and verifies admin_profiles.
 * No fake login or hardcoded credentials.
 */
export async function adminSignIn({ email, password }) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      notConfigured: true,
      error:
        'Supabase authentication is not configured. Provide VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local to authenticate.',
    }
  }

  const trimmedEmail = typeof email === 'string' ? email.trim() : ''
  if (!trimmedEmail || !password) {
    return {
      success: false,
      error: 'Email address and password are required.',
    }
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    })

    if (error) {
      return {
        success: false,
        error: error.message || 'Invalid login credentials.',
      }
    }

    if (!data?.user) {
      return {
        success: false,
        error: 'Authentication did not return an active user session.',
      }
    }

    const { data: profile, error: profileError } = await supabase
      .from('admin_profiles')
      .select('id, email, full_name, role, is_active, created_at')
      .eq('id', data.user.id)
      .maybeSingle()

    if (profileError || !profile || !profile.is_active) {
      await supabase.auth.signOut()
      return {
        success: false,
        error:
          'Access denied: Your account does not hold active administrator privileges for BZ Education.',
      }
    }

    return {
      success: true,
      user: {
        ...data.user,
        email: profile.email || data.user.email,
        name: profile.full_name || 'BZ Administrator',
        role: profile.role || 'admin',
        createdAt: profile.created_at || data.user.created_at,
      },
      mode: 'supabase',
    }
  } catch (err) {
    return {
      success: false,
      error: err.message || 'Authentication request failed.',
    }
  }
}

/**
 * Signs out the currently authenticated administrator via Supabase Auth.
 */
export async function adminSignOut() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        return { success: false, error: error.message }
      }
    } catch (err) {
      return { success: false, error: err.message || 'Failed to sign out cleanly.' }
    }
  }
  return { success: true }
}

/**
 * Updates the current authenticated administrator's password.
 */
export async function updateAdminPassword(newPassword) {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, error: 'Supabase is not configured.' }
  }
  if (!newPassword || newPassword.length < 8) {
    return { success: false, error: 'New password must be at least 8 characters long.' }
  }

  try {
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) return { success: false, error: error.message }
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message || 'Password update failed.' }
  }
}

/**
 * Updates the current authenticated administrator's display name in admin_profiles.
 */
export async function updateAdminProfileName(userId, fullName) {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, error: 'Supabase is not configured.' }
  }
  const cleanName = fullName?.trim()
  if (!cleanName) {
    return { success: false, error: 'Full name cannot be empty.' }
  }

  try {
    const { data, error } = await supabase
      .from('admin_profiles')
      .update({ full_name: cleanName })
      .eq('id', userId)
      .select()
      .maybeSingle()

    if (error) return { success: false, error: error.message }
    return { success: true, profile: data }
  } catch (err) {
    return { success: false, error: err.message || 'Profile update failed.' }
  }
}
