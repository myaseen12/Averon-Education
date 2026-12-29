# BZ Education — Client Handover Manual & Operations Guide

> **Organization:** BZ Education  
> **Tagline:** Your Pathway to Achievement.  
> **Handover Date:** November 25, 2026  
> **Current Environment:** Verified Local Staging (`http://localhost:5173`)  
> **Deployment Status:** Offline / Local Only (Deployment suspended until explicit client approval)

---

## 1. Executive Summary

This comprehensive handover manual serves as the primary operational and technical reference for BZ Education. The platform comprises a public academic advisory website, service inquiry portals, a dynamic workshops and announcements catalog, and a protected administrative dashboard (`/admin`) for operational governance.

---

## 2. Verified Business & Social Configuration

All contact parameters are centrally configurable via the Admin Dashboard (`/admin` -> Social & Contact Settings) without touching any source code:

| Parameter | Current Value | Notes |
| :--- | :--- | :--- |
| **Brand Name** | `BZ Education` | Displayed across hero, navigation, and footer. |
| **Brand Tagline** | `Your Pathway to Achievement.` | Prominently displayed across all public pages. |
| **Official WhatsApp Number** | `03459364951` | Domestic format for direct calls and SMS. |
| **WhatsApp International** | `923459364951` | Converted automatically for international link routing. |
| **Pre-filled Message** | `Assalam-o-Alaikum, I would like to get information about BZ Education services.` | Automatically URL-encoded for one-click chat initiation. |
| **WhatsApp Community** | `https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT` | Verified official community invitation channel. |
| **Facebook Page** | `https://www.facebook.com/share/1L28BhZsWq/` | Verified official Facebook page channel. |
| **Physical Address** | *Pending confirmation* | Currently designated: *"Consultations by appointment."* |
| **Operating Hours** | *Pending confirmation* | Consultations scheduled individually. |
| **Email Address** | *Pending confirmation* | Official domain email pending DNS setup. |

---

## 3. Local Installation & Operation

### Prerequisites
- Node.js (version 18.0.0 or higher; LTS v20+ recommended)
- `npm` (bundled with Node.js)

### Launching the Application Locally
```bash
# 1. Install project dependencies
npm install

# 2. Start the local development server
npm run dev
```
Open **`http://localhost:5173`** in any modern web browser.

### Verification Commands
```bash
# Run code quality & linting checks (0 errors, 0 warnings expected)
npm run lint

# Compile production distribution bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 4. Supabase Backend Setup & Database Migration

BZ Education includes a consolidated PostgreSQL schema and private storage setup in `supabase/schema.sql`.

### Connecting Your Supabase Project
1. Log in to [Supabase](https://supabase.com) and create a project.
2. Review `supabase/schema.sql`; run it in the Supabase **SQL Editor** after confirming the contents.
3. In your local project, copy `.env.example` to `.env.local`:
   ```env
  VITE_SUPABASE_URL=https://your-project.supabase.co
  VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_project_key
   ```
4. Restart Vite (`npm run dev`).

### Creating the First Administrator
Create the first user in Supabase Dashboard > Authentication > Users, then add its matching `admin_profiles` row in the SQL Editor:
```sql
INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
VALUES ('AUTH_USER_UUID', 'admin@example.com', 'Administrator Name', 'super_admin', true);
```

### Accessing the Protected Admin Portal
Navigate to:
👉 **`http://localhost:5173/admin`**
Enter the credentials configured above to access the 12 dashboard management modules.

---

## 5. Security & Data Integrity Policies

1. **Zero Fake Success Simulation:** If backend storage is not connected, the application openly notifies the applicant rather than simulating fake database writes.
2. **Pedagogical Integrity Standards:** All coursework support strictly focuses on concept tutoring, feedback, proofreading, and learning guidance.
3. **Assessment Regulatory Limits:** Examination coordination is strictly logistical and informational; BZ Education does not claim authority to conduct official university exams.
4. **Secret Protection:** `.env` and `.env.*` are permanently excluded from Git version control. Service-role keys are never embedded in the frontend bundle.
5. **Private Candidate Document Storage:** The `inquiry-documents` bucket is private; candidate attachments cannot be accessed by public users.

---

## 6. Client Decisions & Final Checklist

- [ ] Confirm physical office address or approve appointment-only model.
- [ ] Confirm official email address (e.g., `info@bzeducation.org`).
- [ ] Register domain name `bzeducation.org`.
- [ ] Explicit written authorization required before cloud deployment.
