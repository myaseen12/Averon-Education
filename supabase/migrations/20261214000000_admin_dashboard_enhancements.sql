-- ==============================================================================
-- BZ EDUCATION ADMIN DASHBOARD ENHANCEMENTS
-- Migration: 20261214000000_admin_dashboard_enhancements.sql
-- Description: Adds image_url support for workshops/announcements, full homepage
--              editor & services catalog columns in site_settings, activity_logs
--              audit table, and the admin-managed media-library storage bucket.
-- ==============================================================================

-- 1. Workshops & Announcements Image Support
ALTER TABLE public.workshops
  ADD COLUMN IF NOT EXISTS image_url TEXT DEFAULT '';

ALTER TABLE public.announcements
  ADD COLUMN IF NOT EXISTS image_url TEXT DEFAULT '';

-- 2. Expand site_settings for Homepage Editor, Services Catalog & Footer Content
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS hero_image_url TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS about_heading TEXT DEFAULT 'Dedicated Academic Guidance Built on Integrity',
  ADD COLUMN IF NOT EXISTS about_description TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS about_image_url TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS admission_summary TEXT DEFAULT 'Help students with admission-related guidance, information and registration inquiries.',
  ADD COLUMN IF NOT EXISTS assignment_summary TEXT DEFAULT 'Academic guidance, tutoring, proofreading, feedback and concept explanation.',
  ADD COLUMN IF NOT EXISTS examination_summary TEXT DEFAULT 'Examination-related coordination, schedule information and inquiries.',
  ADD COLUMN IF NOT EXISTS footer_tagline TEXT DEFAULT 'Your Pathway to Achievement. Empowering ambitious learners with structured pathways to academic excellence, admission guidance, and educational achievement.',
  ADD COLUMN IF NOT EXISTS footer_copyright TEXT DEFAULT 'BZ Education. All rights reserved.',
  ADD COLUMN IF NOT EXISTS faqs JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS services_catalog JSONB DEFAULT '[]'::jsonb;

-- 3. TABLE: activity_logs (Real Administrative Audit Log)
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  admin_email TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_created ON public.activity_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_logs_entity ON public.activity_logs(entity_type);

ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Only admins can view activity logs" ON public.activity_logs;
CREATE POLICY "Only admins can view activity logs"
  ON public.activity_logs
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Only admins can insert activity logs" ON public.activity_logs;
CREATE POLICY "Only admins can insert activity logs"
  ON public.activity_logs
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

-- 4. STORAGE BUCKET: media-library (Public read for published site images, Admin-only write/delete)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'media-library',
  'media-library',
  true,
  10485760, -- 10 MB limit
  ARRAY[
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/svg+xml'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY[
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/svg+xml'
  ];

DROP POLICY IF EXISTS "Public can view media library images" ON storage.objects;
CREATE POLICY "Public can view media library images"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'media-library');

DROP POLICY IF EXISTS "Only admins can upload to media library" ON storage.objects;
CREATE POLICY "Only admins can upload to media library"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'media-library' AND public.is_admin()
  );

DROP POLICY IF EXISTS "Only admins can update media library" ON storage.objects;
CREATE POLICY "Only admins can update media library"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'media-library' AND public.is_admin()
  )
  WITH CHECK (
    bucket_id = 'media-library' AND public.is_admin()
  );

DROP POLICY IF EXISTS "Only admins can delete from media library" ON storage.objects;
CREATE POLICY "Only admins can delete from media library"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'media-library' AND public.is_admin()
  );
