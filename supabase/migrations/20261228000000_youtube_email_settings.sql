-- ==============================================================================
-- BZ EDUCATION YOUTUBE & OFFICIAL EMAIL INTEGRATION
-- Migration: 20261228000000_youtube_email_settings.sql
-- Description: Adds official YouTube channel URL and visibility toggles
--              (enable_youtube, enable_email) plus verified Gmail default.
-- ==============================================================================

ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS youtube_url TEXT DEFAULT 'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0',
  ADD COLUMN IF NOT EXISTS enable_youtube BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS enable_email BOOLEAN DEFAULT true;

ALTER TABLE public.site_settings
  ALTER COLUMN email SET DEFAULT 'bakhtzada.6451@gmail.com';

UPDATE public.site_settings
SET
  email = COALESCE(NULLIF(email, ''), 'bakhtzada.6451@gmail.com'),
  youtube_url = COALESCE(NULLIF(youtube_url, ''), 'https://youtube.com/@bakhtzada.6451?si=WSWuD6Z8L4FJuNG0'),
  enable_youtube = COALESCE(enable_youtube, true),
  enable_email = COALESCE(enable_email, true)
WHERE id = 'default_config';
