# BZ Education — Supabase Database Architecture & Security Guide

This document specifies the database architecture, Row-Level Security (RLS) policies, storage access controls, and administrative provisioning procedures for **BZ Education**.

## Current Setup Script

For a fresh project or a manual SQL Editor setup, review and run `supabase/schema.sql` from the repository root. It creates the application tables, explicit API grants, RLS policies, and private upload buckets without dropping existing data. It also updates the known past workshop to “Date to be announced” and closes registration; no replacement date is invented.

The timestamped files in `supabase/migrations/` are historical migrations. Do not run both the consolidated setup script and the historical migrations as separate fresh-project setup paths.

The consolidated setup fills blank Facebook, YouTube, and WhatsApp Community URLs with the verified defaults while preserving any non-empty custom URLs. For an existing migration-based project, apply `supabase/migrations/20261230000000_restore_social_link_defaults.sql`.

---

## 1. Database Schema Overview (Core Tables)

All tables use **UUID** primary keys (`gen_random_uuid()`), automated `updated_at` triggers, foreign key integrity, and performance indexes.

| # | Table Name | Purpose | Primary Key | Key Indexes & Foreign Keys |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `admin_profiles` | Verified staff profiles linked to Supabase Auth users | UUID (`auth.users.id`) | Role check (`super_admin`, `admin`, `adviser`), `is_active` |
| **2** | `service_requests` | General educational consultation intake | UUID | `reference_number` (UNIQUE), `email`, `status`, `assigned_to` |
| **3** | `admission_requests` | Dedicated university/course admission inquiries | UUID | `reference_number` (UNIQUE), `email`, `status`, `created_at` |
| **4** | `assignment_requests` | Academic tutoring, proofreading & feedback requests | UUID | `reference_number` (UNIQUE), `email`, `status`, `deadline` |
| **5** | `examination_inquiries` | Dedicated examination coordination inquiries | UUID | `reference_number` (UNIQUE), `email`, `status`, `created_at` |
| **6** | `exam_schedules` | Assessment windows, awarding bodies & deadlines | UUID | `schedule_code` (UNIQUE), `status`, `registration_deadline` |
| **7** | `workshops` | Academic seminar catalog with capacity tracking | UUID | `slug` (UNIQUE), `is_published`, `status` |
| **8** | `workshop_registrations` | Participant tickets & attendance rosters | UUID | `ticket_code` (UNIQUE), `workshop_id` (FK to `workshops`), `email` |
| **9** | `announcements` | Official academic bulletins and notices | UUID | `slug` (UNIQUE), `is_published`, `publication_date` |
| **10** | `contact_messages` | Inquiries submitted via `/contact` | UUID | `reference_number` (UNIQUE), `email`, `status` |
| **11** | `site_settings` | Verified contact details, WhatsApp, Facebook, content & SEO | TEXT (`default_config`) | Singleton row managing global parameters |

---

## 2. Row Level Security (RLS) Matrix

Every single table has Row-Level Security **ENABLED**.

| Table | Public Visitors (Anon / Unauthenticated) | Authenticated Administrators (`is_admin()`) |
| :--- | :--- | :--- |
| `admin_profiles` | **DENIED** (0 access) | **READ ONLY** (Super admins have full CRUD) |
| `service_requests` | **INSERT ONLY** (with reference number) | **FULL CRUD** (Read, Update, Delete) |
| `admission_requests` | **INSERT ONLY** (with reference number) | **FULL CRUD** (Read, Update, Delete) |
| `assignment_requests` | **INSERT ONLY** (with reference number) | **FULL CRUD** (Read, Update, Delete) |
| `examination_inquiries` | **INSERT ONLY** (with reference number) | **FULL CRUD** (Read, Update, Delete) |
| `contact_messages` | **INSERT ONLY** (with reference number) | **FULL CRUD** (Read, Update, Delete) |
| `workshop_registrations` | **INSERT ONLY** (auto-increments seats) | **FULL CRUD** (Read, Update, Delete) |
| `exam_schedules` | **SELECT ONLY** (`status IN ('Upcoming', 'Active')`) | **FULL CRUD** (Add, Update, Archive) |
| `workshops` | **SELECT ONLY** (`is_published = true AND status = 'Published'`) | **FULL CRUD** (Add, Edit, Draft, Archive) |
| `announcements` | **SELECT ONLY** (`is_published = true AND status = 'Published'`) | **FULL CRUD** (Add, Edit, Publish toggle) |
| `site_settings` | **SELECT ONLY** | **UPDATE / FULL CRUD** |

### Security Definer Guard Function: `is_admin()`
```sql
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
```
* Bypasses RLS recursion during authorization checks.
* Completely blocks users from assigning themselves administrative roles.

---

## 3. Storage Architecture: `inquiry-documents`

* **Bucket Name**: `inquiry-documents`
* **Visibility**: **Private** (`public = false`)
* **Maximum File Size**: 10 MB (`10485760` bytes)
* **Allowed MIME Formats**:
  * PDF (`application/pdf`)
  * Word (`application/vnd.openxmlformats-officedocument.wordprocessingml.document`, `application/msword`)
  * Plain text (`text/plain`, `application/rtf`)
  * Images (`image/png`, `image/jpeg`)

### Storage Policies
1. **Public Upload Policy**:
   * Any visitor (anon) can upload files into `inquiry-documents` matching their inquiry.
2. **Strict Private Download Policy**:
   * Only authenticated administrators where `public.is_admin() = true` can download or view stored attachments.
   * Public visitors cannot read, list, or download any object in the bucket.

---

## 4. Setup & Deployment Instructions

### Step 1: Apply the Database Schema
1. Open your Supabase Dashboard: [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Navigate to **SQL Editor** -> **New Query**.
3. Copy and paste the entire contents of `supabase/schema.sql`.
4. Click **Run**.
   * This creates the tables, triggers, indexes, RLS policies, private storage buckets, and seed records. Do not also run the historical migrations as a second fresh-project setup.

### Step 2: Create Your Initial Administrator Account
Because public administrative registration is strictly disabled, create your first administrative user via the Supabase Dashboard:
1. In Supabase Dashboard, navigate to **Authentication** -> **Users**.
2. Click **Add User** -> **Create User**.
3. Enter your administrator email and a strong password. Do not enable public sign-up.
4. Copy the generated **User UID** (UUID format).

### Step 3: Provision Administrative Privileges
In the Supabase SQL Editor, insert an active super-admin profile using the Auth user's UID and email:
```sql
INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
VALUES (
  'PASTE_AUTH_USER_UUID_HERE'::uuid,
  'admin@example.com',
  'Administrator Name',
  'super_admin',
  true
);
```
Replace the example email and name with the Auth user's details. The profile `id` must match the Auth user's UID. Verify the profile is active:
```sql
SELECT id, email, role, is_active
FROM public.admin_profiles
WHERE id = 'PASTE_AUTH_USER_UUID_HERE'::uuid;
```

### Step 4: Configure Local Frontend `.env`
1. Duplicate `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in your project URL and public anon key from **Project Settings** -> **API**:
   ```ini
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
3. Restart your local Vite development server:
   ```bash
   npm run dev
   ```

---

## 5. Security & Verification Tests

You can run these test queries in Supabase SQL Editor under the `anon` role to verify security enforcement:

### Test 1: Verify Public Cannot Read Private Inquiries
```sql
-- Simulate unauthenticated visitor
SET ROLE anon;

-- Attempt to read admission inquiries (MUST return 0 rows)
SELECT * FROM public.admission_requests;

-- Attempt to read contact inquiries (MUST return 0 rows)
SELECT * FROM public.contact_messages;

-- Reset role
RESET ROLE;
```
*Expected Result*: Returns `0 rows`. Access denied by RLS.

### Test 2: Verify Public Can Read Published Content Only
```sql
SET ROLE anon;

-- Read published workshops (MUST return published items only)
SELECT id, title, is_published, status FROM public.workshops;

-- Read site settings (MUST return default_config)
SELECT site_name, whatsapp_number, facebook_url FROM public.site_settings;

RESET ROLE;
```
*Expected Result*: Returns published rows; draft or archived workshops are hidden.

### Test 3: Verify Public Submission (Insert) Works
```sql
SET ROLE anon;

INSERT INTO public.contact_messages (
  reference_number,
  full_name,
  email,
  phone,
  subject,
  message
) VALUES (
  'BZ-TEST-001',
  'Test Candidate',
  'test@example.com',
  '+92 345 9364951',
  'Security Verification Test',
  'Testing public insert RLS policy.'
);

RESET ROLE;
```
*Expected Result*: Successfully inserted. However, running `SELECT` immediately after as `anon` still returns `0 rows`.
