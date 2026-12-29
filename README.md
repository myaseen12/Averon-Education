# BZ Education — Client Handover & Operational Manual

> **Brand Identity:** BZ Education  
> **Official Tagline:** Your Pathway to Achievement.  
> **Repository Baseline:** Production-Ready Client Handover  
> **Local Server URL:** `http://localhost:5173`  
> **Current Status:** Verified Locally • Not Deployed Online

---

## 1. Executive Overview & Brand Guidelines

BZ Education is an educational consulting and academic advisory service delivering structured admissions mentorship, course structure tutoring, logistical examination coordination, and skills workshops for ambitious scholars.

### Official Brand Design Tokens
- **Deep Navy (`#172B45`):** Primary brand anchor, primary buttons, headers, and footer ground.
- **Muted Gold (`#B89A62`):** Achievement accent, badges, card rules, and interactive highlights.
- **Warm Ivory (`#F8F7F3`):** Editorial background canvas providing warmth and visual breathing room.
- **Charcoal (`#252A30`):** High-contrast body typography meeting WCAG AAA accessibility.
- **Pure White (`#FFFFFF`):** Card surfaces, form inputs, and content panels.

### Typography Specifications
- **Headings:** `Manrope` (Weights: 600, 700, 800) — Modern, authoritative geometric proportions.
- **Body & Captions:** `DM Sans` (Weights: 400, 500, 700) — Editorial readability across mobile, tablet, and desktop screens.

---

## 2. Directory Structure

```text
├── _backups/                     # Clean project handover archives (timestamped .zip backups)
├── docs/                         # Executive summaries and client handover packages
├── public/                       # Static public assets served at root
│   ├── favicon.svg               # Vector brand favicon (Navy & Gold geometric emblem)
│   ├── robots.txt                # Search engine crawler policies (disallows /admin)
│   ├── sitemap.xml               # Canonical XML sitemap indexing all 11 public routes
│   └── _redirects                # SPA fallback configuration for Cloudflare Pages / Netlify
├── src/
│   ├── assets/                   # Static media and brand graphics
│   ├── components/
│   │   ├── admin/                # 13 Admin dashboard views, modals, tables, and login
│   │   ├── brand/                # Geometric brand logo, vector marks, and official social icons
│   │   ├── layout/               # Accessible Header, Footer, SiteLayout shells
│   │   └── ui/                   # Reusable design system atoms (Button, Card, Badge, Form)
│   ├── context/                  # Reactive SiteConfigContext & useSiteConfig hook
│   ├── lib/
│   │   ├── adminAuth.js          # Supabase & local staging admin authentication services
│   │   ├── adminData.js          # Full CRUD operations, filtering, pagination, CSV exports
│   │   ├── data.js               # Baseline verified workshops and announcements
│   │   ├── inquiryService.js     # Form validation, spam traps, debouncing, reference numbers
│   │   ├── navigation.js         # Centralized navigation arrays and route maps
│   │   ├── site.js               # Centralized contact and social parameters singleton
│   │   ├── supabase.js           # Supabase client initializer with graceful fallback
│   │   └── supabaseService.js    # Direct PostgreSQL & private storage integration
│   ├── pages/                    # 15 Page controllers (Home, Services, Forms, Legal, 404)
│   ├── routes/                   # Code-split router configuration with lazy loading
│   └── styles/                   # Design system tokens, Tailwind directives, components.css
├── supabase/
│   ├── migrations/               # Production PostgreSQL database migration script
│   └── README.md                 # Complete schema architecture, RLS, and storage docs
├── index.html                    # Root HTML5 template with Schema.org JSON-LD structured data
├── package.json                  # Dependencies, scripts, and runtime engines
├── vite.config.js                # Vite build configuration
└── .env.example                  # Environment variable blueprint (no secrets)
```

---

## 3. Installation & Local Development Instructions

### Prerequisites
- **Node.js:** v18.0.0 or higher (Node v20+ LTS recommended)
- **Package Manager:** `npm` (included with Node.js)

### Step 1: Install Dependencies
Open your command terminal in the project root directory and run:
```bash
npm install
```

### Step 2: Run the Website Locally
Start the local development server:
```bash
npm run dev
```
The application will launch on:
👉 **`http://localhost:5173`**

### Available NPM Scripts
| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server with Hot Module Replacement (HMR). |
| `npm run build` | Compiles an optimized, minified production distribution into `dist/`. |
| `npm run preview` | Locally serves and previews the compiled production build from `dist/`. |
| `npm run lint` | Runs `oxlint` across all files to verify code quality (0 errors, 0 warnings). |

---

## 4. Supabase Backend Setup & Configuration Guide

The website is designed with **dual-engine architecture**:
1. **Standby Mode (Current Default):** Runs with zero cloud dependencies using structured local state, clear honest disclaimers, and local staging previews.
2. **Live Production Mode:** Automatically activates when Supabase credentials are provided.

### Step 1: Create a Free Supabase Project
1. Navigate to [https://supabase.com](https://supabase.com) and create a free account.
2. Click **"New Project"**.
3. Choose a project name (e.g., `bz-education-production`).
4. Set a strong database password (store this safely).
5. Select a data center region close to your primary audience (e.g., `eu-west-1` or `eu-central-1`).
6. Click **"Create new project"**.

### Step 2: Apply the Database Schema & Migrations
1. In the Supabase project dashboard, navigate to the **SQL Editor** (icon on the left sidebar).
2. Click **"New Query"**.
3. Open the file `supabase/migrations/20261125000000_initial_schema.sql` from this repository.
4. Copy the entire file contents and paste them into the Supabase SQL Editor.
5. Click **"Run"** (Ctrl+Enter).
6. Verify in the **Table Editor** that all 11 tables and storage buckets are created:
   - `admin_profiles`
   - `service_inquiries`
   - `workshops`
   - `workshop_registrations`
   - `announcements`
   - `contact_messages`
   - `exam_schedules`
   - `site_settings`
   - `inquiry_files`
   - Storage bucket: `inquiry-documents`

### Step 3: Configure Environment Variables
1. In your local project root, duplicate `.env.example` and name the copy `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. In the Supabase dashboard, go to **Project Settings > API**.
3. Copy the **Project URL** and the **publishable API key** (the legacy anon public key is also supported).
4. Update your `.env.local` file:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_project_key
   ```
5. Restart your local server (`npm run dev`). The application will connect to Supabase.

> [!CAUTION]
> **Never** place a `service_role` secret key in a `VITE_` variable or browser code. The optional Vercel media signer uses `SUPABASE_SERVICE_ROLE_KEY` only in its server runtime. The browser uses only the publishable key; PostgreSQL Row Level Security protects data.

### Vercel routes

`vercel.json` rewrites client-side routes to `index.html` so direct links such as `/admin/dashboard` load correctly. The rewrite excludes `/api/`, allowing Vercel Functions in the root `api/` directory to serve API requests.

---

## 5. Secure First-Admin Account Setup

To prevent unauthorized public administrative registrations, public user registration is permanently disabled.

### Step 1: Provision the Initial Administrator
After running `supabase/schema.sql`, create the first Auth user in Supabase Dashboard > Authentication > Users. Copy that user UUID, then insert the corresponding administrator profile in the Supabase SQL Editor:
```sql
INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
VALUES ('AUTH_USER_UUID', 'admin@example.com', 'Administrator Name', 'super_admin', true);
```
The Auth user UUID must match the new `admin_profiles.id`. Do not enable public sign-up.

### Step 2: Log In to the Admin Console
1. Navigate to: `http://localhost:5173/admin`
2. Enter the administrator email and password configured above.
3. Click **"Sign In"**. You will be directed to the protected Administrative Dashboard.

---

## 6. Admin Console Operations Guide

The protected `/admin` interface features 12 dedicated functional areas:

### 1. Overview & Analytics
- Live visual overview cards displaying total admission requests, active assignment inquiries, upcoming workshops, and unread messages.
- Monthly inquiry volume trends and recent activity feed.

### 2. Managing Student Inquiries (Admissions, Assignments & Examinations)
- **Review Requests:** Click the eye icon to view full applicant background, submitted coursework briefs, and contact details.
- **Update Status:** Change candidate status to *Pending*, *Under Review*, *Approved*, or *Rejected*.
- **Download Attachments:** Candidate transcripts and coursework files can be securely retrieved from the private storage bucket.
- **Search & Filter:** Search by applicant name, email, or filter by review status.

### 3. Managing Workshops & Events
- **Create New Workshop:** Click **"Create Workshop"** to publish a session title, date, time slot, location (physical or virtual), format (Webinar / Seminar / Masterclass), and attendance capacity.
- **Edit Workshop:** Update session logistics or archive past workshops.
- **View Registrations:** View registered student tickets under the **Workshop Registrations** tab.
- **Export Attendees:** Click **"Export CSV"** to generate an attendee spreadsheet.

### 4. Managing Announcements & Bulletins
- **Post Announcement:** Create admissions updates, holiday schedules, or examination bulletins.
- **Public State Toggle:** Instantly toggle any announcement between **Published** (live on website) and **Draft** (hidden from students).

### 5. Managing Contact Messages
- Review direct consultation requests submitted via `/contact`.
- Filter by status and export inquiries to CSV for external advisory staff distribution.

### 6. Website Content & FAQ Management
- **Brand Tagline & Hero Copy:** Edit homepage headlines, lead narratives, and CTA button labels without code changes.
- **Service Catalog Summaries:** Update the introductory descriptions for each service.
- **FAQ Management:** Add new questions, edit answers, delete obsolete entries, or reorder questions. All changes instantly reflect in the homepage FAQ accordion.

### 7. Social Media & Contact Settings
Authorized administrators can modify:
- **WhatsApp Phone Number:** (e.g., `03459364951`)
- **WhatsApp Pre-filled Message:** (e.g., `Assalam-o-Alaikum, I would like to get information...`)
- **WhatsApp Community Invite Link:** (e.g., `https://chat.whatsapp.com/B4mM51TTH2fB0a1CBtSlgT`)
- **Facebook Official Page URL:** (e.g., `https://www.facebook.com/share/1L28BhZsWq/`)
- **Toggles:** Turn the floating WhatsApp button or Facebook links on or off with a single click.

All changes made here update **all** components sitewide (Header, Hero, Footer, Contact Page, and Floating Button) in real-time.

### 8. Search Engine Optimization (SEO) & Indexation Settings
- Configure meta title templates (e.g., `%title% | BZ Education — Your Pathway to Achievement`).
- Update default meta descriptions (140–160 characters recommended).
- Enter Google Search Console verification codes.
- Manage canonical domain and social card OpenGraph preview images.

### 9. CSV Data Export
- Every data table includes an **"Export CSV"** button that generates an RFC 4180-compliant spreadsheet of current inquiries or attendees.

---

## 7. Database Backup, Snapshot & Disaster Recovery

### Automated Backups (Supabase Cloud)
- Supabase automatically performs **daily automated backups** of all PostgreSQL databases on paid tiers.
- Point-in-time recovery (PITR) is available on the Pro tier for recovery to any specific minute.

### Manual Backup (Recommended Weekly)
To take an immediate full database snapshot:
1. In the Supabase dashboard, go to **Database > Backups**.
2. Alternatively, run the standard PostgreSQL command from your terminal:
   ```bash
   pg_dump -h db.your-project.supabase.co -U postgres -d postgres -F c -b -v -f "bz_education_backup_$(date +%Y%m%d).dump"
   ```

### Restoring from Backup
To restore a snapshot into a new database:
```bash
pg_restore -h db.your-new-project.supabase.co -U postgres -d postgres -v "bz_education_backup_20261125.dump"
```

---

## 8. Free-Tier Limitations & Service Requirements

The entire BZ Education platform is architected to operate with **$0 monthly infrastructure costs** at launch:

| Service | Free-Tier Capacity | Limitations & Notes | Upgrade Needed? |
| :--- | :--- | :--- | :--- |
| **Supabase (Backend & DB)** | 500 MB database, 1 GB file storage, 50,000 monthly active users, 2 projects. | Free projects automatically pause after 7 days of inactivity (zero API requests). Can be resumed in 1 click or kept awake via periodic ping. | **No.** Free tier is sufficient for launch. Pro tier ($25/mo) is only needed after scaling past 500 MB or if automated daily PITR backups are desired. |
| **Cloudflare Pages / Vercel** | Unlimited bandwidth, 100 custom domains, global edge CDN, free automated SSL certificates. | 100 builds per day on free tier (far exceeds normal requirements). | **No.** 100% free indefinitely for static and client-side applications. |
| **Domain Name (DNS)** | Not included in hosting (purchased from registrar like Namecheap, Cloudflare, or GoDaddy). | Standard `.org` or `.com` domain registration costs approximately $10–$15 per year. | **Yes.** Client must register `bzeducation.org` or similar domain. |

---

## 9. Remaining Client Information & Approval Checklist

Before final public domain deployment, the following items should be reviewed and confirmed by BZ Education management:

- [ ] **Physical Office Address:** Confirm whether BZ Education will list a public office address on the website or continue with the current verified model: *"Consultations conducted by appointment."*
- [ ] **Direct Inquiry Email Address:** Confirm whether an official domain email (e.g., `info@bzeducation.org` or `admissions@bzeducation.org`) should be displayed alongside the verified WhatsApp line.
- [ ] **Business Operating Hours:** Confirm whether specific hours (e.g., Monday–Friday 9:00 AM – 6:00 PM PKT) should be published or remain appointment-based.
- [ ] **Domain Registration & DNS:** Confirm domain ownership of `bzeducation.org` and configure DNS `A`/`CNAME` records when ready to publish.
- [ ] **Final Deployment Authorization:** Explicit written client sign-off required prior to production deployment.

---

## 10. Handover Verification Sign-off

- **Backup Archive Generated:** `_backups/bz_education_final_handover_20261125.zip` (verified 81 files, excludes `node_modules`, `.git`, `.env`).
- **Secret Scanning:** All `.env*` files excluded from version control via `.gitignore`.
- **Code Quality:** `npm run lint` yields 0 warnings and 0 errors across 72 files.
- **Production Build:** `npm run build` compiles clean minified bundles in `dist/`.
- **Dev Server:** Actively serving on `http://localhost:5173`.
