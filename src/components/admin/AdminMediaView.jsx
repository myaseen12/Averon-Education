import { useCallback, useEffect, useState } from 'react'
import {
  Image as ImageIcon,
  Upload,
  Copy,
  Check,
  Trash2,
  RefreshCw,
  AlertCircle,
  FolderOpen,
} from 'lucide-react'
import { Button, Select } from '../ui'
import {
  listMediaFiles,
  uploadMediaFile,
  deleteMediaFile,
} from '../../lib/supabaseAdminService'

const MEDIA_FOLDERS = [
  { value: 'general', label: 'General Assets' },
  { value: 'homepage', label: 'Homepage & About' },
  { value: 'workshops', label: 'Workshops & Events' },
  { value: 'announcements', label: 'Announcements' },
  { value: 'services', label: 'Services' },
]

export default function AdminMediaView() {
  const [folder, setFolder] = useState('general')
  const [files, setFiles] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState('')
  const [copiedPath, setCopiedPath] = useState('')
  const [confirmDeletePath, setConfirmDeletePath] = useState('')

  const loadFiles = useCallback(async (targetFolder) => {
    setIsLoading(true)
    setError('')
    const res = await listMediaFiles(targetFolder)
    setIsLoading(false)
    if (res.success) {
      setFiles(res.files || [])
    } else {
      setFiles([])
      setError(res.error || 'Unable to load Media Library bucket.')
    }
  }, [])

  useEffect(() => {
    let isMounted = true
    async function syncFolder() {
      const res = await listMediaFiles(folder)
      if (!isMounted) return
      if (res.success) {
        setFiles(res.files || [])
        setError('')
      } else {
        setFiles([])
        setError(res.error || 'Unable to load Media Library bucket.')
      }
      setIsLoading(false)
    }
    syncFolder()
    return () => {
      isMounted = false
    }
  }, [folder])

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    setIsUploading(true)
    const res = await uploadMediaFile(file, folder)
    setIsUploading(false)
    e.target.value = ''

    if (res.success) {
      await loadFiles(folder)
    } else {
      setError(res.error || 'Failed to upload image.')
    }
  }

  const handleCopyUrl = async (file) => {
    try {
      await navigator.clipboard.writeText(file.publicUrl)
      setCopiedPath(file.path)
      setTimeout(() => setCopiedPath(''), 2000)
    } catch {
      setError('Clipboard copy permission denied.')
    }
  }

  const handleConfirmDelete = async () => {
    if (!confirmDeletePath) return
    setError('')
    const res = await deleteMediaFile(confirmDeletePath)
    setConfirmDeletePath('')
    if (res.success) {
      await loadFiles(folder)
    } else {
      setError(res.error || 'Failed to delete media file.')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Controls */}
      <div className="border border-line bg-white p-6 shadow-rest sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="type-eyebrow">Asset Storage (media-library)</span>
            <h2 className="type-title mt-1 text-navy">Media Library</h2>
            <p className="type-small mt-1 text-muted">
              Upload, organize, and copy verified image URLs for Workshops, Announcements, Services, and Homepage sections.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              icon={RefreshCw}
              onClick={() => loadFiles(folder)}
              disabled={isLoading}
            >
              Refresh
            </Button>

            <label className="inline-flex items-center gap-2 rounded-xs bg-navy px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-gold hover:text-navy transition-colors cursor-pointer">
              <Upload className="size-4" />
              <span>{isUploading ? 'Uploading...' : 'Upload Image'}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleUpload}
                disabled={isUploading}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {/* Folder Selector */}
        <div className="mt-6 pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="w-full sm:w-64">
            <Select
              label="Media Folder"
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
              options={MEDIA_FOLDERS}
              placeholder=""
              className="!py-2 !text-xs"
            />
          </div>
          <p className="text-xs text-muted">
            Accepted formats: PNG, JPG, WebP, SVG • Max 10 MB per asset
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs font-semibold text-red-900"
          >
            <AlertCircle className="size-4 shrink-0 text-red-700 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Asset Grid */}
      <div className="border border-line bg-white p-6 shadow-rest">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="border border-line p-3 space-y-3 animate-pulse">
                <div className="h-44 bg-navy/10" />
                <div className="h-3 w-2/3 bg-navy/10" />
                <div className="h-8 w-full bg-navy/10" />
              </div>
            ))}
          </div>
        ) : files.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {files.map((file) => (
              <div
                key={file.path}
                className="border border-line bg-ivory/40 flex flex-col overflow-hidden group"
              >
                <div className="h-44 bg-white border-b border-line overflow-hidden flex items-center justify-center">
                  <img
                    src={file.publicUrl}
                    alt={file.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-semibold text-navy truncate" title={file.name}>
                      {file.name}
                    </p>
                    <p className="text-[11px] text-muted mt-0.5">
                      {file.size ? `${(file.size / 1024).toFixed(1)} KB` : 'Image Asset'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-line">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(file)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xs border border-line bg-white px-2.5 py-1.5 text-xs font-semibold text-navy hover:border-gold transition-colors"
                    >
                      {copiedPath === file.path ? (
                        <>
                          <Check className="size-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied URL</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5 text-gold" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmDeletePath(file.path)}
                      className="p-1.5 rounded-xs border border-red-200 bg-white text-red-700 hover:bg-red-50 transition-colors"
                      aria-label={`Delete ${file.name}`}
                      title="Delete image"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center space-y-2">
            <FolderOpen className="size-10 text-gold/70 mx-auto" aria-hidden="true" />
            <h3 className="font-heading text-sm font-semibold text-navy">
              No Images in "{folder}" Folder
            </h3>
            <p className="text-xs text-muted max-w-md mx-auto">
              Upload an image using the Upload button above, or switch folders to view assets stored in Supabase Storage.
            </p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDeletePath && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-xs">
          <div className="w-full max-w-md border border-line bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2.5">
              <ImageIcon className="size-5 text-red-600" />
              <h3 className="font-heading text-base font-bold text-navy">Delete Media Asset?</h3>
            </div>
            <p className="text-xs text-charcoal leading-relaxed">
              Permanently remove <code className="font-mono bg-ivory px-1">{confirmDeletePath}</code> from the <code className="font-mono">media-library</code> storage bucket? Pages referencing this URL will fall back to placeholders.
            </p>
            <div className="flex justify-end gap-3 pt-3 border-t border-line">
              <Button variant="ghost" size="sm" onClick={() => setConfirmDeletePath('')}>
                Cancel
              </Button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-xs bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-700 transition-colors"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
