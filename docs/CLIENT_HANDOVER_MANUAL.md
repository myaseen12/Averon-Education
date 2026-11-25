# BZ Education: Client Handover & Operations Manual

**Organization:** BZ Education  
**Tagline:** Your Pathway to Achievement.  
**Version:** 1.0 (Production Handover)  
**Document Classification:** Client Operational Documentation  

---

## Table of Contents
1. [Website Features & Architectural Overview](#1-website-features--architectural-overview)
2. [Admin Dashboard Usage & Navigation](#2-admin-dashboard-usage--navigation)
3. [Managing Admission Requests](#3-managing-admission-requests)
4. [Managing Assignment Support Requests](#4-managing-assignment-support-requests)
5. [Managing Examination Schedules & Compliance](#5-managing-examination-schedules--compliance)
6. [Creating & Managing Workshops & Event Registrations](#6-creating--managing-workshops--event-registrations)
7. [Publishing Institutional Announcements & Bulletins](#7-publishing-institutional-announcements--bulletins)
8. [Managing Website Content](#8-managing-website-content)
9. [Updating Contact Information & Social Channels](#9-updating-contact-information--social-channels)
10. [Managing Admin Access & Team Security](#10-managing-admin-access--team-security)
11. [Database Backup & Disaster Recovery](#11-database-backup--disaster-recovery)
12. [Hosting, Custom Domain & DNS Management](#12-hosting-custom-domain--dns-management)
13. [Free-Tier Resource Limitations & Scaling Roadmap](#13-free-tier-resource-limitations--scaling-roadmap)

---

## 1. Website Features & Architectural Overview

The BZ Education digital platform is engineered as a modern, high-performance Single Page Application (SPA) paired with an enterprise-grade cloud database.

### Brand Design System
- **Warm Ivory (`#F8F7F3`):** Primary background offering warm, premium scholarly contrast without harsh glare.
- **Deep Navy (`#172B45`):** Dominant brand tone conveying authority, stability, and academic prestige.
- **Muted Gold (`#B89A62`):** Sophisticated accent tone highlighting achievements, active navigation indicators, and primary actions.
- **Charcoal (`#252A30`):** High-legibility text color optimized for long-form reading comfort.
- **Typography:** **Manrope** for authoritative headlines and **DM Sans** for clear, accessible editorial prose.

### Public Experience
- **Homepage (`/`):** Hero section, verified social proof, academic service highlights, curated WhatsApp Community onboarding section, and latest published bulletins.
- **Institutional About (`/about`):** Mission, vision, core values, pedagogical principles, and executive leadership statement.
- **Services Directory (`/services`):** Detailed breakdown of all five authorized service domains with anchor navigation.
- **Dedicated Service Portals:**
  - Admission Assistance (`/services/admission-assistance`)
  - Assignment Support (`/services/assignment-support`)
  - Examination Arrangements (`/services/examination-arrangements`)
- **Interactive Workshops (`/workshops` & `/workshops/:id`):** Live seminar listings, dynamic syllabus views, seat reservation form, and instant ticket code generation.
- **Institutional Bulletins (`/announcements` & `/announcements/:id`):** Searchable, categorized repository of official academic advisories.
- **Contact Desk (`/contact`):** Direct multi-channel consultation portal featuring verified Pakistani WhatsApp routing (`03459364951`), official Facebook channel, and general inquiry desk.
- **Legal Compliance:** Privacy Policy (`/privacy`) and Terms of Service (`/terms`) with mandatory assessment disclaimers.

---

## 2. Admin Dashboard Usage & Navigation

The Administrative Console (`/admin`) is a restricted operational portal designed for admissions officers, academic advisers, and executive directors.

### Dashboard Sections
1. **Overview & Analytics:** Real-time summary metrics (Total Requests, Pending Submissions, Approved Candidates, Rejected Inquiries, Published Workshops) and monthly submission trends.
2. **Admission Requests:** Full applicant dossiers, prerequisite reviews, and status tracking.
3. **Assignment Support:** Academic tutoring, proofreading, and concept guidance requests with deadlines.
4. **Examination Inquiries:** Qualification coordination and timetable scheduling requests.
5. **Exam Schedules:** External assessment windows, awarding body specifications, and cutoff dates.
6. **Workshops:** Seminar catalog curation, capacity controls, and date management.
7. **Workshop Registrations:** Live attendee rosters with confirmed ticket codes.
8. **Announcements:** Bulletin drafting, category tagging, and one-click public toggle.
9. **Contact Messages:** Direct messages received through the general contact form.
10. **Services Management:** Real-time editing of service summaries, tags, and syllabus deliverables.
11. **Site Settings:** Live management of WhatsApp numbers, social links, and office hours.

### Common Data Grid Operations
- **Real-Time Search:** Search records instantly across candidate names, reference codes, subjects, and email addresses.
- **Status Filter:** Filter tables by `Pending`, `Under Review`, `Approved`, `Completed`, or `Rejected`.
- **Pagination:** Clean, server-friendly pagination to maintain high performance.
- **CSV Data Export:** Click **Export CSV** on any data table to generate spreadsheet exports for offline executive reporting or archival audits.

---

## 3. Managing Admission Requests

Every admission assistance submission generates an official reference code in the format `BZ-ADM-YY-XXXX`.

### Standard Workflow
```
[Candidate Submits Form] 
       │
       ▼
[Status: Pending] ──> Officer Reviews Prerequisites & Document 
       │
       ├───> [Status: Under Review] (Candidate contacted for interview / grades)
       │
       ├───> [Status: Approved] (Candidate accepted into admission advisory cohort)
       │
       └───> [Status: Rejected] (Candidate redirected or outside advisory jurisdiction)
```

### Step-by-Step Instructions:
1. Navigate to **Admission Requests** in the admin sidebar.
2. Locate the applicant using the search bar (by name or reference code).
3. Click the **Inspect** button (eye icon) to open the candidate modal.
4. Review the applicant's preferred program, inquiry message, and attached transcript.
5. In the **Internal Review Notes** field, enter consultation dates, adviser feedback, or checklist progress.
6. Click **Save Notes**.
7. Update the candidate status using the **Status Dropdown** (e.g. `Under Review` or `Approved`).

---

## 4. Managing Assignment Support Requests

The assignment support desk handles scholarly guidance requests, proofreading, structural feedback, and concept tutoring.

### Request Fields:
- **Reference Code:** `BZ-ASG-YY-XXXX`
- **Help Type:** `Tutoring`, `Feedback`, `Proofreading`, or `Concept Explanation`.
- **Deadline Date:** Clearly displays candidate deadline to ensure timely allocation.
- **Attachment:** Attached research outline, prompt, or draft.

### Step-by-Step Instructions:
1. Open **Assignment Support Requests** from the sidebar.
2. Review incoming requests flagged as `Pending`.
3. Check the **Deadline** column to prioritize imminent academic dates.
4. Open the modal by clicking **Inspect**.
5. Add internal notes indicating which academic mentor or subject specialist has been allocated to the candidate.
6. Update the record status to `Approved` or `In Progress`. Once feedback or tutoring sessions conclude, transition the status to `Completed`.

---

## 5. Managing Examination Schedules & Compliance

> [!IMPORTANT]
> **Regulatory Compliance Directive:**  
> BZ Education operates strictly as an educational support, tutoring, and coordination service. BZ Education does **not** claim official authority to conduct university degree examinations or issue accredited diplomas. All schedules published must represent external accredited bodies or mock assessment rehearsals.

### Adding an Examination Schedule:
1. Navigate to **Exam Schedules** in the admin console.
2. Click **Add Exam Schedule** in the top right corner.
3. Fill in the required fields:
   - **Assessment Title:** (e.g. *Advanced Quantitative Economics Qualifying Assessment*)
   - **Awarding Body:** (e.g. *External Regional Examinations Council*)
   - **Registration Deadline:** Set the final date for candidate registration.
   - **Exam Window:** (e.g. *15 May 2027 – 22 May 2027*)
   - **Venue Type:** (e.g. *Authorized Regional Testing Center*)
   - **Status:** Set to `Upcoming` or `Active`.
4. Click **Save Schedule**. The schedule will immediately become visible to public visitors.

---

## 6. Creating & Managing Workshops & Event Registrations

### Adding a New Workshop:
1. Open **Workshop Management** from the admin sidebar.
2. Click **Create Workshop**.
3. Complete the workshop metadata:
   - **Workshop Title:** Clear, scholarly headline.
   - **Category:** `Admissions`, `Academic Skills`, or `Research`.
   - **Scheduled Date & Time:** (e.g. *Saturday, 12 December 2026 | 11:00 AM – 1:00 PM GMT*).
   - **Format:** `Online Mode` or `Interactive Virtual Classroom`.
   - **Cohort Capacity:** Default is 30 participants.
   - **Detailed Syllabus:** Enter key learning outcomes and modules.
4. Set status to `Published` (or `Draft` if still finalizing details).
5. Click **Create Workshop**.

### Managing Attendee Rosters:
1. Navigate to **Workshop Registrations**.
2. View attendee names, email addresses, contact numbers, and verified **Ticket Codes** (`BZ-WSR-YY-XXXX`).
3. To export the attendee sign-in sheet for an upcoming live session, click **Export CSV**.

---

## 7. Publishing Institutional Announcements & Bulletins

Announcements allow BZ Education to communicate admissions cycle dates, holiday hours, and academic deadlines.

### Drafting and Publishing a Bulletin:
1. Go to **Announcements Management**.
2. Click **Post Announcement**.
3. Complete the bulletin fields:
   - **Title:** (e.g. *Spring 2027 International Admissions Advisory*)
   - **Category:** `Admissions`, `Service Updates`, or `Academic Notices`.
   - **Tag:** Short pill badge (e.g. *Advisory*, *Notice*, *Deadline*).
   - **Publication Date:** Auto-populates with current date.
   - **Executive Summary:** 1–2 sentence overview for the cards view.
   - **Full Content:** Comprehensive announcement details (supports multi-paragraph text).
4. **Publish Toggle:** You can set the public visibility immediately or leave it in `Draft` state.
5. In the announcements table, click the **Published / Draft** badge at any time to instantly toggle public visibility on or off without deleting the article.

---

## 8. Managing Website Content

BZ Education includes live content management tools built directly into the administrative console.

### Modifying Service Descriptions:
1. Navigate to **Services Management** in the sidebar.
2. Click **Edit Service** on any of the five authorized services.
3. Update the promotional summary, tag, or detailed description.
4. In the **Included Points** area, enter one feature per line. The system automatically updates the bullet points on both the public Services directory and individual service request pages.
5. Click **Save Service Changes**.

---

## 9. Updating Contact Information & Social Channels

Verified contact information can be updated in real time through the **Website Settings** tab.

### Configurable Details:
- **Site Name & Tagline:** Displayed across browser title bars and brand hero banners.
- **WhatsApp Direct Number:** Domestic Pakistani format (`03459364951`).
- **WhatsApp Country Code:** Pakistan (`92`).
- **Pre-filled WhatsApp Consultation Message:** The introductory greeting pre-loaded into the visitor's WhatsApp app.
- **WhatsApp Student Community URL:** Official community invite link.
- **Facebook Page URL:** Verified social channel link.
- **Office Operating Hours:** Displayed in the website footer and contact page.

### Steps:
1. Open **Website Settings** in the admin sidebar.
2. Edit the desired contact fields.
3. Click **Save Settings**.
4. All header links, floating WhatsApp triggers, footer text, and contact cards across the entire website update instantly.

---

## 10. Managing Admin Access & Team Security

Security is anchored on **Supabase Authentication** with strict **Row Level Security (RLS)**.

### Access Rules:
- There is **no public registration** for administrative accounts.
- Public visitors cannot assign themselves administrator roles.
- The `is_admin()` database function guarantees that only records in `admin_profiles` with `is_active = true` can query private applicant dossiers.

### Provisioning a New Administrator:
1. In the Supabase Cloud Dashboard, open **Authentication** > **Users**.
2. Click **Add User** and supply the team member's corporate email and a secure password.
3. Copy the generated User UID.
4. In the **SQL Editor**, execute the secure provisioning procedure:
   ```sql
   SELECT provision_initial_admin(
     'USER-UID-COPIED-FROM-SUPABASE',
     'officer.name@bzeducation.org',
     'Admissions Officer Name'
   );
   ```

### Deactivating an Administrator:
To immediately revoke a team member's administrative access:
1. Run in SQL Editor:
   ```sql
   UPDATE public.admin_profiles
   SET is_active = false
   WHERE email = 'officer.name@bzeducation.org';
   ```
2. The user will be automatically logged out on their next request and denied access to private records.

---

## 11. Database Backup & Disaster Recovery

### Automated Daily Cloud Backups:
- Supabase automatically performs **daily backups** of the PostgreSQL cluster.
- Backups are stored with point-in-time encryption and retained according to your plan tier.

### Manual SQL Backup (Recommended Monthly):
To take an independent snapshot of all applicant records:
1. In Supabase Dashboard, go to **Database** > **Backups**.
2. Click **Download Backup** or run via Supabase CLI:
   ```bash
   supabase db dump -f bz_education_backup_$(date +%Y%m%d).sql
   ```
3. Store the downloaded SQL file in an encrypted corporate storage archive.

### Restoration Procedure:
In the unlikely event of data corruption or disaster recovery:
1. Navigate to Supabase **Database** > **Backups**.
2. Select the desired restore snapshot and confirm restoration.
3. Alternatively, execute the saved SQL dump in the SQL Editor to recreate tables and records.

---

## 12. Hosting, Custom Domain & DNS Management

The BZ Education frontend is a static production build (`dist/`) that can be hosted on any standard static hosting platform.

### Recommended Production Hosts:
- **Cloudflare Pages** (High performance, global CDN, automated SSL, free tier)
- **Vercel** or **Netlify** (Zero-configuration React/Vite hosting)

### Build Command & Output:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node.js Version:** 20.x or 22.x LTS

### SPA Route Rewrites:
Because BZ Education uses client-side routing (`react-router-dom`), your host must route all incoming URLs to `index.html`.
- For Netlify: A `_redirects` file with `/*  /index.html  200`.
- For Vercel: A `vercel.json` with `{"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}`.
- For Cloudflare Pages: Handled automatically by selecting Vite preset.

### Custom Domain & DNS Configuration:
To link your official domain (e.g. `bzeducation.org`):
1. In your domain registrar (Namecheap, GoDaddy, Cloudflare Registrar), add the DNS records provided by your host:
   - **Apex domain (`@`):** `A` record pointing to the host IP or `CNAME` flattening.
   - **Subdomain (`www`):** `CNAME` pointing to `your-site.pages.dev` or `cname.vercel-dns.com`.
2. SSL certificates (HTTPS) are provisioned automatically within 15–30 minutes of DNS propagation.

---

## 13. Free-Tier Resource Limitations & Scaling Roadmap

BZ Education is architected to run completely free during early institutional operations.

### Supabase Cloud Free Tier Limits:
| Resource | Free Tier Capacity | BZ Education Usage Estimate |
| :--- | :--- | :--- |
| **Database Space** | 500 MB | ~150,000 text inquiries & records |
| **Document Storage** | 1.0 GB | ~1,000 applicant PDF transcripts (1MB average) |
| **Monthly Bandwidth** | 2.0 GB | ~50,000 public pageviews per month |
| **Active Users (Auth)** | 50,000 MAU | Ample for entire administrative team |
| **Database Pausing** | Pauses after 7 days of inactivity | Prevented by periodic admin logins |

### Static Frontend Hosting Free Tier Limits:
- **Bandwidth:** 100 GB / month (Vercel/Netlify) or Unlimited (Cloudflare Pages).
- **SSL Certificates:** Free, automatic renewal.

### When to Upgrade:
Upgrade to the Supabase Pro Tier ($25/mo) only when:
- Stored applicant documents exceed 1.0 GB.
- You require point-in-time database restoration (7-day PITR).
- You wish to disable automated project pausing during extended holiday intervals.
