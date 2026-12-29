-- ==============================================================================
-- BZ EDUCATION SUPABASE DATABASE ARCHITECTURE
-- Migration: 20261125000000_initial_schema.sql
-- Description: Creates all 10 core tables, RLS policies, storage bucket policies,
--              automated timestamps, and security triggers.
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 1. AUTOMATED TIMESTAMP TRIGGER
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================================================
-- 2. TABLE: admin_profiles
-- Maps to authenticated Supabase users. Public registration is denied.
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'adviser')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trigger_admin_profiles_updated_at
  BEFORE UPDATE ON public.admin_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Security Helper: Checks if requesting user is an active administrator.
-- Uses SECURITY DEFINER to bypass recursion in RLS policies.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN FALSE;
  END IF;

  RETURN EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE id = auth.uid()
      AND is_active = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Enable RLS
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

-- Policies for admin_profiles
CREATE POLICY "Admins can view admin profiles"
  ON public.admin_profiles
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Super admins can manage admin profiles"
  ON public.admin_profiles
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_profiles
      WHERE id = auth.uid() AND role = 'super_admin' AND is_active = true
    )
  );

-- ==============================================================================
-- 3. TABLE: service_requests (General consultation intake)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number TEXT NOT NULL UNIQUE,
  service_type TEXT NOT NULL CHECK (service_type IN (
    'admission-assistance',
    'assignment-support',
    'examination-arrangements',
    'workshops-events',
    'student-support',
    'other'
  )),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  details JSONB DEFAULT '{}'::jsonb,
  document_path TEXT,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN (
    'Pending',
    'Under Review',
    'Approved',
    'Completed',
    'Rejected'
  )),
  admin_notes TEXT,
  assigned_to UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_service_requests_ref ON public.service_requests(reference_number);
CREATE INDEX IF NOT EXISTS idx_service_requests_email ON public.service_requests(email);
CREATE INDEX IF NOT EXISTS idx_service_requests_status ON public.service_requests(status);
CREATE INDEX IF NOT EXISTS idx_service_requests_created ON public.service_requests(created_at DESC);

CREATE TRIGGER trigger_service_requests_updated_at
  BEFORE UPDATE ON public.service_requests
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;

-- RLS: Public can INSERT only. Reading and managing is restricted to admins.
CREATE POLICY "Public visitors can submit service requests"
  ON public.service_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Only admins can view service requests"
  ON public.service_requests
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Only admins can update service requests"
  ON public.service_requests
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Only admins can delete service requests"
  ON public.service_requests
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ==============================================================================
-- 4. TABLE: admission_requests (Dedicated admission assistance requests)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.admission_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  program_subject TEXT NOT NULL,
  message TEXT NOT NULL,
  document_path TEXT,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN (
    'Pending',
    'Under Review',
    'Approved',
    'Completed',
    'Rejected'
  )),
  admin_notes TEXT,
  assigned_to UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_admission_requests_ref ON public.admission_requests(reference_number);
CREATE INDEX IF NOT EXISTS idx_admission_requests_email ON public.admission_requests(email);
CREATE INDEX IF NOT EXISTS idx_admission_requests_status ON public.admission_requests(status);
CREATE INDEX IF NOT EXISTS idx_admission_requests_created ON public.admission_requests(created_at DESC);

CREATE TRIGGER trigger_admission_requests_updated_at
  BEFORE UPDATE ON public.admission_requests
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.admission_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public visitors can submit admission requests"
  ON public.admission_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Only admins can view admission requests"
  ON public.admission_requests
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Only admins can update admission requests"
  ON public.admission_requests
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Only admins can delete admission requests"
  ON public.admission_requests
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ==============================================================================
-- 5. TABLE: assignment_requests (Dedicated assignment support requests)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.assignment_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  subject TEXT NOT NULL,
  topic TEXT NOT NULL,
  deadline DATE,
  help_type TEXT NOT NULL CHECK (help_type IN (
    'Tutoring',
    'Feedback',
    'Proofreading',
    'Concept Explanation'
  )),
  message TEXT NOT NULL,
  document_path TEXT,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN (
    'Pending',
    'Under Review',
    'Approved',
    'In Progress',
    'Completed',
    'Rejected'
  )),
  admin_notes TEXT,
  assigned_to UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_assignment_requests_ref ON public.assignment_requests(reference_number);
CREATE INDEX IF NOT EXISTS idx_assignment_requests_email ON public.assignment_requests(email);
CREATE INDEX IF NOT EXISTS idx_assignment_requests_status ON public.assignment_requests(status);
CREATE INDEX IF NOT EXISTS idx_assignment_requests_deadline ON public.assignment_requests(deadline);

CREATE TRIGGER trigger_assignment_requests_updated_at
  BEFORE UPDATE ON public.assignment_requests
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.assignment_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public visitors can submit assignment requests"
  ON public.assignment_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Only admins can view assignment requests"
  ON public.assignment_requests
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Only admins can update assignment requests"
  ON public.assignment_requests
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Only admins can delete assignment requests"
  ON public.assignment_requests
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ==============================================================================
-- 6. TABLE: examination_inquiries (Dedicated examination coordination requests)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.examination_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  exam_details TEXT NOT NULL,
  preferred_date TEXT,
  coordination_type TEXT DEFAULT 'Standard Candidate Coordination',
  special_accommodations TEXT,
  message TEXT,
  document_path TEXT,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN (
    'Pending',
    'Under Review',
    'Approved',
    'Completed',
    'Rejected'
  )),
  admin_notes TEXT,
  assigned_to UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_exam_inquiries_ref ON public.examination_inquiries(reference_number);
CREATE INDEX IF NOT EXISTS idx_exam_inquiries_email ON public.examination_inquiries(email);
CREATE INDEX IF NOT EXISTS idx_exam_inquiries_status ON public.examination_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_exam_inquiries_created ON public.examination_inquiries(created_at DESC);

CREATE TRIGGER trigger_examination_inquiries_updated_at
  BEFORE UPDATE ON public.examination_inquiries
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.examination_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public visitors can submit examination inquiries"
  ON public.examination_inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Only admins can view examination inquiries"
  ON public.examination_inquiries
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Only admins can update examination inquiries"
  ON public.examination_inquiries
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Only admins can delete examination inquiries"
  ON public.examination_inquiries
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ==============================================================================
-- 7. TABLE: exam_schedules (External qualification dates & windows)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.exam_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  schedule_code TEXT NOT NULL UNIQUE,
  exam_title TEXT NOT NULL,
  awarding_body TEXT NOT NULL,
  registration_deadline DATE NOT NULL,
  exam_window TEXT NOT NULL,
  venue_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'Active', 'Archived')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_exam_schedules_status ON public.exam_schedules(status);
CREATE INDEX IF NOT EXISTS idx_exam_schedules_deadline ON public.exam_schedules(registration_deadline);

CREATE TRIGGER trigger_exam_schedules_updated_at
  BEFORE UPDATE ON public.exam_schedules
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.exam_schedules ENABLE ROW LEVEL SECURITY;

-- Public can view active or upcoming schedules; admins manage all
CREATE POLICY "Public can view upcoming or active exam schedules"
  ON public.exam_schedules
  FOR SELECT
  TO anon, authenticated
  USING (status IN ('Upcoming', 'Active') OR public.is_admin());

CREATE POLICY "Only admins can modify exam schedules"
  ON public.exam_schedules
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==============================================================================
-- 7. TABLE: workshops (Published and draft academic workshops)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.workshops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  tag TEXT,
  date_label TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ,
  time_slot TEXT NOT NULL,
  format TEXT NOT NULL DEFAULT 'Online Mode',
  location TEXT NOT NULL,
  capacity INTEGER NOT NULL DEFAULT 30 CHECK (capacity > 0),
  registered_count INTEGER NOT NULL DEFAULT 0 CHECK (registered_count >= 0),
  status TEXT NOT NULL DEFAULT 'Published' CHECK (status IN ('Published', 'Draft', 'Archived')),
  is_published BOOLEAN NOT NULL DEFAULT true,
  description TEXT,
  full_details TEXT,
  agenda JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_workshops_published ON public.workshops(is_published, status);
CREATE INDEX IF NOT EXISTS idx_workshops_slug ON public.workshops(slug);

CREATE TRIGGER trigger_workshops_updated_at
  BEFORE UPDATE ON public.workshops
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.workshops ENABLE ROW LEVEL SECURITY;

-- Public can only view published workshops; Admins manage everything
CREATE POLICY "Public can view published workshops"
  ON public.workshops
  FOR SELECT
  TO anon, authenticated
  USING ((is_published = true AND status = 'Published') OR public.is_admin());

CREATE POLICY "Only admins can insert or modify workshops"
  ON public.workshops
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==============================================================================
-- 8. TABLE: workshop_registrations (Attendee tickets for workshops)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.workshop_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_code TEXT NOT NULL UNIQUE,
  workshop_id UUID NOT NULL REFERENCES public.workshops(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Confirmed' CHECK (status IN ('Confirmed', 'Waitlisted', 'Cancelled')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_workshop_reg_workshop ON public.workshop_registrations(workshop_id);
CREATE INDEX IF NOT EXISTS idx_workshop_reg_code ON public.workshop_registrations(ticket_code);
CREATE INDEX IF NOT EXISTS idx_workshop_reg_email ON public.workshop_registrations(email);

CREATE TRIGGER trigger_workshop_registrations_updated_at
  BEFORE UPDATE ON public.workshop_registrations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.workshop_registrations ENABLE ROW LEVEL SECURITY;

-- Public can register (INSERT), but cannot read other people's tickets
CREATE POLICY "Public visitors can register for workshops"
  ON public.workshop_registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Only admins can view workshop registrations"
  ON public.workshop_registrations
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Only admins can modify workshop registrations"
  ON public.workshop_registrations
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Trigger to increment workshop registered_count on successful registration
CREATE OR REPLACE FUNCTION public.increment_workshop_attendees()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.workshops
  SET registered_count = registered_count + 1
  WHERE id = NEW.workshop_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trigger_increment_attendees
  AFTER INSERT ON public.workshop_registrations
  FOR EACH ROW EXECUTE FUNCTION public.increment_workshop_attendees();

-- ==============================================================================
-- 9. TABLE: announcements (Published bulletins and editorial notices)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  tag TEXT NOT NULL,
  publication_date DATE NOT NULL DEFAULT CURRENT_DATE,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT true,
  status TEXT NOT NULL DEFAULT 'Published' CHECK (status IN ('Published', 'Draft', 'Archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_announcements_published ON public.announcements(is_published, status);
CREATE INDEX IF NOT EXISTS idx_announcements_date ON public.announcements(publication_date DESC);

CREATE TRIGGER trigger_announcements_updated_at
  BEFORE UPDATE ON public.announcements
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published announcements"
  ON public.announcements
  FOR SELECT
  TO anon, authenticated
  USING ((is_published = true AND status = 'Published') OR public.is_admin());

CREATE POLICY "Only admins can modify announcements"
  ON public.announcements
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==============================================================================
-- 10. TABLE: contact_messages (Public inquiry desk messages)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Read', 'Replied', 'Archived')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_ref ON public.contact_messages(reference_number);
CREATE INDEX IF NOT EXISTS idx_contact_messages_email ON public.contact_messages(email);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON public.contact_messages(status);

CREATE TRIGGER trigger_contact_messages_updated_at
  BEFORE UPDATE ON public.contact_messages
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public visitors can submit contact messages"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Only admins can view contact messages"
  ON public.contact_messages
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Only admins can modify contact messages"
  ON public.contact_messages
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==============================================================================
-- 11. TABLE: site_settings (Verified contact details & site configurations)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default_config',
  site_name TEXT NOT NULL DEFAULT 'BZ Education',
  tagline TEXT NOT NULL DEFAULT 'Your Pathway to Achievement.',
  office_hours TEXT DEFAULT '',
  address TEXT DEFAULT '',
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '03459364951',
  whatsapp_number TEXT DEFAULT '03459364951',
  whatsapp_country_code TEXT DEFAULT '92',
  whatsapp_community_url TEXT DEFAULT 'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  facebook_url TEXT DEFAULT 'https://www.facebook.com/share/1L28BhZsWq/',
  whatsapp_prefilled_message TEXT DEFAULT 'Assalam-o-Alaikum, I would like to get information about BZ Education services.',
  enable_whatsapp_contact BOOLEAN DEFAULT true,
  enable_whatsapp_community BOOLEAN DEFAULT true,
  enable_facebook BOOLEAN DEFAULT true,
  allow_public_inquiries BOOLEAN DEFAULT true,
  hero_heading TEXT DEFAULT 'Your Pathway to Educational Achievement',
  hero_subheading TEXT DEFAULT 'Comprehensive admission consulting, rigorous coursework tutoring, and structured examination coordination.',
  hero_primary_cta TEXT DEFAULT 'Explore Services',
  hero_secondary_cta TEXT DEFAULT 'Contact Advisory Desk',
  about_mission TEXT DEFAULT 'Empowering ambitious students through tailored academic advisory, ethical tutoring, and structured guidance.',
  banner_enabled BOOLEAN DEFAULT false,
  banner_text TEXT DEFAULT 'Admissions for 2026/2027 intake are now open. Consult with an academic adviser today.',
  banner_link TEXT DEFAULT '/contact',
  meta_title_template TEXT DEFAULT '%title% | BZ Education — Your Pathway to Achievement',
  default_meta_description TEXT DEFAULT 'BZ Education provides premium academic consulting, university admission guidance, assignment tutoring support, and professional examination coordination.',
  meta_keywords TEXT DEFAULT 'BZ Education, admission support, university guidance, coursework tutoring, proofreading, examination coordination, academic advisory',
  canonical_base_url TEXT DEFAULT 'https://bzeducation.org',
  og_title TEXT DEFAULT 'BZ Education — Your Pathway to Achievement',
  og_description TEXT DEFAULT 'Empowering ambitious students through tailored academic advisory, ethical tutoring, and structured examination coordination.',
  og_image TEXT DEFAULT 'https://bzeducation.org/og-banner.jpg',
  allow_indexation BOOLEAN DEFAULT true,
  google_search_console_tag TEXT DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Public can read site settings; Only admins can modify
CREATE POLICY "Public can view site settings"
  ON public.site_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only admins can update site settings"
  ON public.site_settings
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==============================================================================
-- 12. STORAGE BUCKET: inquiry-documents (Private Storage)
-- ==============================================================================
-- Create the private bucket if it doesn't already exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'inquiry-documents',
  'inquiry-documents',
  false,
  10485760, -- 10 MB limit
  ARRAY[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'text/plain',
    'application/rtf',
    'image/png',
    'image/jpeg'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'text/plain',
    'application/rtf',
    'image/png',
    'image/jpeg'
  ];

-- Storage RLS: Public can upload into inquiry-documents bucket
CREATE POLICY "Public can upload documents for inquiries"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'inquiry-documents'
  );

-- Storage RLS: Only admins can view or download private applicant documents
CREATE POLICY "Only admins can view inquiry documents"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'inquiry-documents' AND public.is_admin()
  );

CREATE POLICY "Only admins can delete inquiry documents"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'inquiry-documents' AND public.is_admin()
  );

-- ==============================================================================
-- 13. SEED DEFAULT CONFIGURATION & VERIFIED WORKSHOPS
-- ==============================================================================
INSERT INTO public.site_settings (
  id,
  site_name,
  tagline,
  office_hours,
  address,
  email,
  phone,
  whatsapp_number,
  whatsapp_country_code,
  whatsapp_community_url,
  facebook_url,
  whatsapp_prefilled_message,
  enable_whatsapp_contact,
  enable_whatsapp_community,
  enable_facebook,
  allow_public_inquiries
) VALUES (
  'default_config',
  'BZ Education',
  'Your Pathway to Achievement.',
  '',
  '',
  '',
  '03459364951',
  '03459364951',
  '92',
  'https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT',
  'https://www.facebook.com/share/1L28BhZsWq/',
  'Assalam-o-Alaikum, I would like to get information about BZ Education services.',
  true,
  true,
  true,
  true
) ON CONFLICT (id) DO NOTHING;

-- Seed verified initial workshops
INSERT INTO public.workshops (
  slug,
  title,
  category,
  tag,
  date_label,
  time_slot,
  format,
  location,
  capacity,
  registered_count,
  status,
  is_published,
  description,
  full_details,
  agenda
) VALUES
(
  'ws-application-fundamentals',
  'University Application & Personal Statement Fundamentals',
  'Admissions',
  'Admissions Seminar',
  '12 December 2026',
  '2:00 PM – 4:00 PM (GMT)',
  'Online Mode',
  'Interactive Virtual Classroom (Zoom Link upon registration)',
  30,
  0,
  'Published',
  true,
  'A structured workshop covering personal statement structuring, academic tone, and application document organization.',
  'This interactive seminar equips students with actionable techniques to articulate their academic motivations clearly. Participants will analyze successful application structures, understand admissions criteria, and learn how to present extracurricular achievements without exaggeration.',
  '["Understanding Admissions Criteria and Faculty Benchmarks", "Structuring the Personal Statement: Narrative vs. Academic Depth", "Common Application Pitfalls and Document Verification", "Interactive Q&A Session with Academic Advisers"]'::jsonb
),
(
  'ws-research-methodology',
  'Academic Research & Citation Methodology',
  'Academic Skills',
  'Academic Skills',
  '19 December 2026',
  '10:00 AM – 12:30 PM (GMT)',
  'Online Mode',
  'Interactive Virtual Classroom (Zoom Link upon registration)',
  25,
  0,
  'Published',
  true,
  'Practical guidance on secondary literature search, proper academic referencing styles, and essay outlining.',
  'Designed for secondary and undergraduate scholars embarking on major essays or extended projects. This session focuses on reliable literature review methodologies, primary source evaluation, and mastering referencing standards to ensure absolute academic integrity.',
  '["Navigating Peer-Reviewed Databases and Academic Repositories", "Referencing Frameworks in Practice: Author-Date and Numbered Standards", "Synthesizing Literature and Constructing Coherent Arguments", "Practical Proofreading and Revision Techniques"]'::jsonb
)
ON CONFLICT (slug) DO NOTHING;

-- Seed verified initial announcements
INSERT INTO public.announcements (
  slug,
  title,
  category,
  tag,
  publication_date,
  summary,
  content,
  is_published,
  status
) VALUES
(
  'ann-admissions-open',
  'Advisory Registrations Open for Upcoming Term',
  'Admissions',
  'Admissions Notice',
  '2026-11-24',
  'Candidates planning university applications or requiring examination arrangement assistance for the upcoming term may now submit consultation requests.',
  'BZ Education is pleased to announce that registrations for candidate consultations for the upcoming academic term are now open.\n\nOur advisory desk is currently accepting exploratory requests across all five core service areas:\n• Admission Assistance\n• Assignment Support\n• Examination Arrangements\n• Workshops and Events\n• Student Support\n\nProspective candidates and parents are encouraged to submit inquiries through our online request portal. Early submission ensures sufficient lead time for comprehensive prerequisite mapping and document verification.',
  true,
  'Published'
),
(
  'ann-support-desk-hours',
  'Support Desk Schedule & Consultation Availability',
  'Service Updates',
  'Service Update',
  '2026-11-18',
  'Advisory sessions remain available Monday through Friday. Please submit inquiries via the online contact form to secure your consultation slot.',
  'The BZ Education academic advisory desk operates standard business hours from Monday to Friday (9:00 AM to 5:00 PM).\n\nRemote video consultations and document reviews are scheduled following the submission of an initial service request.\n\nFor deadline-sensitive assignments or examination queries, please include your target submission deadline on the request form so our team can prioritize review accordingly.',
  true,
  'Published'
)
ON CONFLICT (slug) DO NOTHING;

-- Seed verified initial exam schedules
INSERT INTO public.exam_schedules (
  schedule_code,
  exam_title,
  awarding_body,
  registration_deadline,
  exam_window,
  venue_type,
  status,
  notes
) VALUES
(
  'SCH-2027-01',
  'Higher Mathematics & Calculus Assessment',
  'National Assessment Council',
  '2027-02-15',
  '12 May 2027 – 18 May 2027',
  'External Accredited Examination Center',
  'Upcoming',
  'Standard registration window open.'
),
(
  'SCH-2027-02',
  'Advanced Physical Chemistry Qualification',
  'International Examinations Board',
  '2027-02-28',
  '24 May 2027 – 30 May 2027',
  'Authorized Regional Center',
  'Upcoming',
  'Special accommodations requests close 30 days prior.'
)
ON CONFLICT (schedule_code) DO NOTHING;

-- ==============================================================================
-- 14. ADMIN PROVISIONING FUNCTION (Instructions and Initial Admin Creation)
-- Run this function in Supabase SQL Editor to provision the first administrator.
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.provision_initial_admin(
  admin_user_id UUID,
  admin_email TEXT,
  admin_name TEXT DEFAULT 'BZ Chief Administrator'
)
RETURNS VOID AS $$
BEGIN
  INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
  VALUES (admin_user_id, admin_email, admin_name, 'super_admin', true)
  ON CONFLICT (id) DO UPDATE SET
    role = 'super_admin',
    is_active = true,
    full_name = admin_name;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
