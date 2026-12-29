import { createClient } from '@supabase/supabase-js'

const env = typeof import.meta !== 'undefined' && import.meta.env
  ? import.meta.env
  : (typeof process !== 'undefined' ? process.env : {})

function getCredentials() {
  const url =
    env.VITE_SUPABASE_URL ||
    (typeof localStorage !== 'undefined' ? localStorage.getItem('bz_supabase_url') : '') ||
    ''
  const key =
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    (typeof localStorage !== 'undefined' ? localStorage.getItem('bz_supabase_anon_key') : '') ||
    ''
  return { url: url.trim(), key: key.trim() }
}

const { url: supabaseUrl, key: supabaseAnonKey } = getCredentials()

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

export function getActiveSupabaseUrl() {
  return supabaseUrl
}

export function saveBrowserSupabaseCredentials(url, key) {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('bz_supabase_url', url.trim())
    localStorage.setItem('bz_supabase_anon_key', key.trim())
    window.location.reload()
  }
}
