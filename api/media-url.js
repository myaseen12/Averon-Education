import { createClient } from '@supabase/supabase-js'

const MEDIA_BUCKET = 'media-library'
const SIGNED_URL_TTL_SECONDS = 1800
const ALLOWED_FOLDERS = new Set([
  'general',
  'homepage',
  'workshops',
  'announcements',
  'services',
])

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const { path } = req.body || {}
  if (typeof path !== 'string' || path.length > 512 || path.includes('..')) {
    return res.status(400).json({ error: 'Invalid media path.' })
  }

  const normalizedPath = path.replace(/^\/+/, '')
  const folder = normalizedPath.split('/')[0]
  if (!normalizedPath || !ALLOWED_FOLDERS.has(folder)) {
    return res.status(400).json({ error: 'Media path is not allowed.' })
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!supabaseUrl || !serviceRoleKey) {
    return res.status(503).json({ error: 'Media signing is not configured.' })
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  const { data, error } = await adminClient.storage
    .from(MEDIA_BUCKET)
    .createSignedUrl(normalizedPath, SIGNED_URL_TTL_SECONDS)

  if (error || !data?.signedUrl) {
    return res.status(404).json({ error: 'Media asset could not be signed.' })
  }

  return res.status(200).json({ signedUrl: data.signedUrl })
}
