import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Send,
  Calendar,
  Sparkles,
  Shield,
  Check,
} from 'lucide-react'
import Logo, { LogoMark } from '../components/brand/Logo'
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Container,
  SectionHeading,
  ServiceCard,
  AnnouncementCard,
  MediaFrame,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  FileInput,
  FormPanel,
} from '../components/ui'

export default function DesignSystemPage() {
  useEffect(() => {
    document.title = 'Design System | BZ Education'
  }, [])

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    serviceInterest: '',
    educationLevel: 'undergraduate',
    message: '',
    agreeConsent: false,
    file: null,
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!formData.fullName || !formData.email) {
      setFormError('Please fill in required fields.')
      return
    }
    setFormError('')
    setFormSubmitted(true)
  }

  return (
    <div className="section-spacer">
      <Container width="wide">
        {/* Design System Header */}
        <div className="border-b border-line pb-12">
          <SectionHeading
            eyebrow="BZ Education Design System 2.0"
            title="Design Language & Shared Component Infrastructure"
            description="Strict brand rules, architectural typography, precision spacing scale, reusable components, and accessible patterns engineered specifically for BZ Education."
            size="display"
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge variant="gold">Brand: BZ Education</Badge>
            <Badge variant="navy">Tagline: Your Pathway to Achievement.</Badge>
            <Badge variant="ivory">Tailwind CSS v4 + React 19</Badge>
            <Badge variant="success" dot>Design Tokens Active</Badge>
          </div>
        </div>

        {/* 1. BRAND PALETTE */}
        <section className="section-spacer" aria-labelledby="palette-heading">
          <SectionHeading
            eyebrow="Strict Brand Colors"
            title="Primary Palette & Contrast Hierarchy"
            description="The BZ Education identity uses white backgrounds, charcoal text, teal actions, soft teal panels, warm grey cards, and compact yellow highlights."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* White Background */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full border border-line bg-[#FFFFFF]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">White Background</p>
                <p className="font-mono text-xs text-muted">#FFFFFF</p>
                <p className="mt-2 text-xs text-charcoal">The light-theme page surface.</p>
              </div>
            </div>

            {/* Text Charcoal */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#1F2933]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Text Charcoal</p>
                <p className="font-mono text-xs text-muted">#1F2933</p>
                <p className="mt-2 text-xs text-charcoal">Headings, body copy, and dark text on light surfaces.</p>
              </div>
            </div>

            {/* Teal Accent */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#0F766E]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Teal Accent</p>
                <p className="font-mono text-xs text-muted">#0F766E</p>
                <p className="mt-2 text-xs text-charcoal">Primary actions, links, focus states, and icons.</p>
              </div>
            </div>

            {/* Light Teal Panel */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#EEF7F4]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Light Teal Panel</p>
                <p className="font-mono text-xs text-muted">#EEF7F4</p>
                <p className="mt-2 text-xs text-charcoal">Soft section backgrounds and secondary panels.</p>
              </div>
            </div>

            {/* Warm Grey Card */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#F6F7F5]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Warm Grey Card</p>
                <p className="font-mono text-xs text-muted">#F6F7F5</p>
                <p className="mt-2 text-xs text-charcoal">Card surfaces and input-disabled states.</p>
              </div>
            </div>

            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#FFC83D]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Yellow Highlight</p>
                <p className="font-mono text-xs text-muted">#FFC83D</p>
                <p className="mt-2 text-xs text-charcoal">Small markers and brief emphasis only.</p>
              </div>
            </div>

            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#FFF3D1]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Soft Yellow</p>
                <p className="font-mono text-xs text-muted">#FFF3D1</p>
                <p className="mt-2 text-xs text-charcoal">Quiet backgrounds behind highlighted notices.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. LOGO SYSTEM */}
        <section className="section-spacer" aria-labelledby="logo-heading">
          <SectionHeading
            eyebrow="Visual Identity"
            title="BZ Education Logo & Geometric Emblem"
            description="Original geometric emblem constructing the structural letters 'BZ' with an ascending pathway culminating in a yellow achievement marker."
          />

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Teal and charcoal on light */}
            <div className="flex flex-col items-center justify-center border border-line bg-white p-8 text-center shadow-rest">
              <Logo tone="navy" size="lg" />
              <p className="mt-6 font-heading text-xs uppercase tracking-wider text-muted">
                Primary Brand Lockup (On Light Surfaces)
              </p>
            </div>

            {/* Light logo on charcoal */}
            <div className="flex flex-col items-center justify-center border border-navy bg-[#1F2933] p-8 text-center shadow-rest">
              <Logo tone="ivory" size="lg" />
              <p className="mt-6 font-heading text-xs uppercase tracking-wider text-gold">
                Light Brand Lockup (On Charcoal Surfaces)
              </p>
            </div>

            {/* Emblem Geometry Breakdown */}
            <div className="flex flex-col justify-center border border-line bg-white p-8 shadow-rest">
              <div className="flex items-center gap-4">
                <LogoMark size={56} className="text-navy" />
                <div>
                  <h4 className="font-heading font-semibold text-navy">Geometric Architecture</h4>
                  <p className="text-xs text-muted">36x36 Precision SVG Geometry</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-charcoal">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gold">•</span>
                  <span><strong>Monogram 'B' & 'Z':</strong> Precision architectural monogram anchoring BZ Education.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gold">•</span>
                  <span><strong>Ascending Diagonal:</strong> The structured pathway to higher achievement.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gold">•</span>
                  <span><strong>Gold Milestone:</strong> Gold horizon line and summit achievement beacon diamond.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 3. TYPOGRAPHY SCALE */}
        <section className="section-spacer" aria-labelledby="typography-heading">
          <SectionHeading
            eyebrow="Typography Scale"
            title="Manrope Headings & DM Sans Body"
            description="Rigorous typographic pairing delivering editorial clarity, balanced rhythm, and uncompromised legibility."
          />

          <div className="mt-8 space-y-6 border border-line bg-white p-8 shadow-rest">
            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Display / Hero (clamp 2.5rem – 4.25rem, Manrope 700)</span>
              <p className="type-display mt-2">Your Pathway to Achievement.</p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Headline / Section (clamp 1.85rem – 2.65rem, Manrope 600)</span>
              <p className="type-headline mt-2">Guiding Students to Elite Universities Worldwide</p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Title / Card Header (clamp 1.2rem – 1.45rem, Manrope 600)</span>
              <p className="type-title mt-2">Higher Education Pathways & Admissions Advisory</p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Subtitle / Lead (1.15rem, DM Sans 400)</span>
              <p className="type-subtitle mt-2">
                BZ Education provides individualized academic roadmaps, mentorship, and institutional preparation.
              </p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Body Text (1.0625rem / 17px, DM Sans 400, 1.65 line-height)</span>
              <p className="type-body mt-2">
                Our educational advisory methodology pairs academic excellence with strategic profile development. Every pathway is curated to reflect student aspirations, academic rigor, and verified institutional benchmarks.
              </p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Small / Caption (0.875rem / 14px, DM Sans 400)</span>
              <p className="type-small mt-2">Official admissions advisory records • Verified academic credentials • 2026 Academic Session</p>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Eyebrow / Overline (0.75rem, Manrope 600, 0.18em tracking with gold rule)</span>
              <div className="mt-2">
                <span className="type-eyebrow">Academic Advisory 2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. BUTTONS */}
        <section className="section-spacer" aria-labelledby="buttons-heading">
          <SectionHeading
            eyebrow="Interactive Elements"
            title="Tactile Buttons & Measured Micro-interactions"
            description="Tactile buttons with active press feedback, accessible contrast ratios, and clear focus-visible outlines."
          />

          <div className="mt-8 space-y-8 border border-line bg-white p-8 shadow-rest">
            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">Button Variants</h4>
              <div className="button-row mt-4">
                <Button variant="primary">Primary Teal</Button>
                <Button variant="secondary">Secondary Outline</Button>
                <Button variant="accent">Teal Accent</Button>
                <Button variant="ghost">Ghost Button</Button>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">Button Sizes</h4>
              <div className="button-row mt-4 items-center">
                <Button variant="primary" size="sm">Small (sm)</Button>
                <Button variant="primary" size="md">Medium Default (md)</Button>
                <Button variant="primary" size="lg">Large Hero (lg)</Button>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">States & Icon Enhancements</h4>
              <div className="button-row mt-4">
                <Button variant="primary" iconRight={ArrowRight}>
                  With Right Icon
                </Button>
                <Button variant="secondary" icon={Compass}>
                  With Left Icon
                </Button>
                <Button variant="primary" loading>
                  Loading State
                </Button>
                <Button variant="primary" disabled>
                  Disabled State
                </Button>
              </div>
            </div>

            {/* Dark context buttons preview */}
            <div className="border border-navy bg-[#1F2933] p-6">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-gold">Buttons on Charcoal (Footer / Hero context)</h4>
              <div className="button-row mt-4">
                <Button variant="accent">Teal Accent</Button>
                <Button variant="outline-white">Outline White</Button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BADGES & STATUS TAGS */}
        <section className="section-spacer" aria-labelledby="badges-heading">
          <SectionHeading
            eyebrow="Status & Classification"
            title="Consistent Badges & Status Indicators"
            description="Crisp status badges engineered for program categories, workshop dates, review stages, and admission statuses."
          />

          <div className="mt-8 space-y-6 border border-line bg-white p-8 shadow-rest">
            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">Badge Color Variants</h4>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Badge variant="gold">Yellow Highlight</Badge>
                <Badge variant="blue">Teal Badge</Badge>
                <Badge variant="ivory">Ivory Badge</Badge>
                <Badge variant="white">White Badge</Badge>
                <Badge variant="success">Success Badge</Badge>
                <Badge variant="warning">Warning Badge</Badge>
                <Badge variant="neutral">Neutral Badge</Badge>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">With Status Indicator Dot</h4>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Badge variant="success" dot>Active Workshop</Badge>
                <Badge variant="warning" dot>Seats Limited</Badge>
                <Badge variant="gold" dot>Under Review</Badge>
                <Badge variant="navy" dot>Verified Advisor</Badge>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">With Lucide Icon</h4>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Badge variant="navy" icon={Shield}>Accredited</Badge>
                <Badge variant="gold" icon={Sparkles}>Premium Service</Badge>
                <Badge variant="success" icon={Check}>Application Approved</Badge>
                <Badge variant="ivory" icon={Calendar}>Nov 28, 2026</Badge>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">Badge Scale Options</h4>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Badge size="sm" variant="navy">Small (sm)</Badge>
                <Badge size="md" variant="navy">Medium (md)</Badge>
                <Badge size="lg" variant="navy">Large (lg)</Badge>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CARDS & SURFACES */}
        <section className="section-spacer" aria-labelledby="cards-heading">
          <SectionHeading
            eyebrow="Editorial Surfaces"
            title="Consistent Cards & Structured Layouts"
            description="Surfaces combine a restrained 1px border, signature top gold accent, numerical indexing, and calibrated imagery."
          />

          {/* Generic Card Demo */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card variant="white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="gold">Pathway 01</Badge>
                  <span className="text-xs text-muted">Structured</span>
                </div>
                <h3 className="type-title mt-2">Comprehensive Advisory</h3>
              </CardHeader>
              <CardBody>
                <p className="type-body text-sm">
                  Personalized one-on-one sessions evaluating academic goals, prerequisites, and university institutional criteria.
                </p>
              </CardBody>
              <CardFooter>
                <span className="text-xs font-semibold text-navy">View Roadmap</span>
                <ArrowRight className="size-4 text-gold transition-transform group-hover:translate-x-1" />
              </CardFooter>
            </Card>

            <Card variant="ivory">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="navy">Pathway 02</Badge>
                  <span className="text-xs text-muted">Mentorship</span>
                </div>
                <h3 className="type-title mt-2">Institutional Review</h3>
              </CardHeader>
              <CardBody>
                <p className="type-body text-sm">
                  Comprehensive review of application materials, recommendation portfolios, and faculty alignment strategies.
                </p>
              </CardBody>
              <CardFooter>
                <span className="text-xs font-semibold text-navy">Learn More</span>
                <ArrowRight className="size-4 text-gold" />
              </CardFooter>
            </Card>

            <Card variant="navy">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="gold">Executive</Badge>
                  <span className="text-xs text-ivory/60">Cohort 2026</span>
                </div>
                <h3 className="type-title mt-2 text-ivory">Direct Advisory</h3>
              </CardHeader>
              <CardBody>
                <p className="type-body text-sm text-ivory/80">
                  Priority consultations with senior educational advisors addressing urgent application deadlines and documentation.
                </p>
              </CardBody>
              <CardFooter className="bg-navy-dark/40 border-navy-light text-ivory">
                <span className="text-xs font-semibold text-gold">Schedule Call</span>
                <ArrowRight className="size-4 text-gold" />
              </CardFooter>
            </Card>
          </div>

          {/* Specialized Service Cards */}
          <div className="mt-8">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted mb-4">
              Specialized Service Cards (With Hover Elevation)
            </h4>
            <div className="grid-cards">
              <ServiceCard
                index="01"
                tag="Advisory"
                title="Higher Education Pathways"
                description="Strategic evaluation of undergraduate and postgraduate options across renowned global institutions."
                actionLabel="Explore Pathway"
                to="/services"
              />

              <ServiceCard
                index="02"
                tag="Admissions"
                title="Admissions Mentorship"
                description="Comprehensive guidance through application portfolios, personal statements, and institutional interviews."
                actionLabel="Explore Advisory"
                to="/services"
              />

              <ServiceCard
                index="03"
                tag="Curriculum"
                title="Curriculum & Profile Development"
                description="Tailored academic roadmap strengthening extracurricular impact, research credentials, and leadership."
                actionLabel="Explore Curriculum"
                to="/services"
              />
            </div>
          </div>

          {/* Standalone Media Frame Demo */}
          <div className="mt-8 border border-line bg-white p-6 shadow-rest">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">
              MediaFrame Fallback & Signature Gold Base Rule
            </h4>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <MediaFrame aspectRatio="landscape" fallbackText="Institutional Campus" />
              <MediaFrame aspectRatio="landscape" fallbackText="Academic Library" />
              <MediaFrame aspectRatio="landscape" fallbackText="Graduation Hall" />
            </div>
          </div>
        </section>

        {/* 7. ANNOUNCEMENT CARDS */}
        <section className="section-spacer" aria-labelledby="announcements-heading">
          <SectionHeading
            eyebrow="Bulletins & Notices"
            title="Announcement Cards"
            description="Structured editorial notices for academic deadlines, admissions announcements, and institutional updates."
          />

          <div className="grid-duo mt-8">
            <AnnouncementCard
              tag="Admissions Notice"
              date="November 2026"
              title="Fall 2027 International Advisory Enrolment Opened"
              summary="Prospective scholars seeking university placement guidance for the upcoming academic cycle may now register for initial portfolio reviews."
              to="/announcements"
            />

            <AnnouncementCard
              tag="Academic Bulletin"
              date="October 2026"
              title="Higher Education Admissions Consultation Series"
              summary="Specialist briefing sessions addressing candidate selection procedures, aptitude assessment dates, and preparation methodologies."
              to="/announcements"
            />
          </div>
        </section>

        {/* 8. FORM INPUT COMPONENTS */}
        <section className="section-spacer" aria-labelledby="forms-heading">
          <SectionHeading
            eyebrow="Form Architecture"
            title="Accessible Form Input Components"
            description="Accessible input elements with high-contrast text, clear focus rings, integrated labels, and real-time validation states."
          />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Interactive Form Preview */}
            <FormPanel onSubmit={handleFormSubmit}>
              <div className="border-b border-line pb-4">
                <h3 className="font-heading text-lg font-semibold text-navy">Advisory Inquiry Form</h3>
                <p className="text-xs text-muted">Complete the fields below to simulate form interaction with real components.</p>
              </div>

              {formSubmitted && (
                <div className="flex items-center gap-2 border border-gold bg-[#FFF3D1] p-4 text-sm font-medium text-navy">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>Inquiry simulated successfully. All components adhere to the design system.</span>
                </div>
              )}

              <div className="form-grid">
                <Input
                  label="Full Name"
                  name="fullName"
                  placeholder="e.g. Eleanor Vance"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  error={formError && !formData.fullName ? 'Full name is required' : ''}
                />

                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="e.g. eleanor@example.com"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  error={formError && !formData.email ? 'Valid email is required' : ''}
                />
              </div>

              <Select
                label="Pathway Area of Interest"
                name="serviceInterest"
                value={formData.serviceInterest}
                onChange={handleInputChange}
                options={[
                  { value: 'undergrad', label: 'Undergraduate University Placement' },
                  { value: 'postgrad', label: 'Postgraduate & Master’s Advisory' },
                  { value: 'curriculum', label: 'Curriculum & Subject Strategy' },
                  { value: 'institutional', label: 'Institutional Partnership' },
                ]}
                hint="Select the primary pathway focus for your consultation."
              />

              <div>
                <label className="field-label mb-2 block">
                  <span>Current Academic Level</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Radio
                    label="Undergraduate Candidate"
                    name="educationLevel"
                    value="undergraduate"
                    checked={formData.educationLevel === 'undergraduate'}
                    onChange={handleInputChange}
                  />
                  <Radio
                    label="Postgraduate Candidate"
                    name="educationLevel"
                    value="postgraduate"
                    checked={formData.educationLevel === 'postgraduate'}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <FileInput
                label="Academic Transcript or Portfolio (Optional)"
                name="file"
                hint="PDF, DOCX, PNG, or JPG up to 10 MB"
                onChange={(e) => setFormData((prev) => ({ ...prev, file: e.target.files?.[0] || null }))}
              />

              <Textarea
                label="Academic Background & Inquiries"
                name="message"
                placeholder="Briefly describe academic goals, intended field of study, and target institutions..."
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
              />

              <Checkbox
                label="I agree to receive academic advisement correspondence from BZ Education."
                name="agreeConsent"
                checked={formData.agreeConsent}
                onChange={handleInputChange}
              />

              <div className="mt-2">
                <Button type="submit" variant="primary" iconRight={Send} fullWidth>
                  Submit Inquiry
                </Button>
              </div>
            </FormPanel>

            {/* Validation States Reference */}
            <div className="flex flex-col gap-6 border border-line bg-white p-6 shadow-rest">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">
                Validation & Error States Reference
              </h4>

              <Input
                label="Required Field with Validation Error"
                defaultValue="invalid_email_format"
                error="Please enter a valid academic email address."
                required
              />

              <Input
                label="Disabled Form Field"
                defaultValue="Confidential Reference Code: BZ-2026-X"
                disabled
                hint="This parameter is automatically assigned by the admissions office."
              />

              <Select
                label="Select with Disabled State"
                disabled
                options={[{ value: '1', label: 'UK Universities (Locked)' }]}
              />

              <FileInput
                label="File Dropzone with Error State"
                error="File size exceeds the 10 MB limit. Please compress and re-upload."
              />

              <div className="mt-auto border-t border-line pt-4 text-xs text-muted">
                <p className="font-semibold text-navy">Accessibility Compliance:</p>
                <p className="mt-1">
                  All inputs include explicit <code>htmlFor</code> association, <code>aria-invalid</code>, <code>aria-describedby</code> error linking, and 2px offset focus indicators.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. SUBTLE ANIMATIONS & MICRO-INTERACTIONS */}
        <section className="section-spacer" aria-labelledby="animations-heading">
          <SectionHeading
            eyebrow="Rhythm & Polish"
            title="Subtle Animations & Hover Effects"
            description="Deliberate, calibrated micro-interactions that communicate tactile elegance without distraction or performance penalties."
          />

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-line bg-white p-6 shadow-rest">
              <span className="font-heading text-xs font-bold text-gold uppercase tracking-wider">Button Press Feedback</span>
              <p className="type-body text-sm mt-3">
                Buttons feature a subtle <code>translateY(1px)</code> active press state paired with smooth shadow transitions, providing satisfying physical click feedback.
              </p>
              <div className="mt-4">
                <Button variant="primary" size="sm">Click & Hold Me</Button>
              </div>
            </div>

            <div className="border border-line bg-white p-6 shadow-rest">
              <span className="font-heading text-xs font-bold text-gold uppercase tracking-wider">Card Lift & Shadow Depth</span>
              <p className="type-body text-sm mt-3">
                Cards elevate by <code>-2px</code> on hover with a cubic-bezier transition, while expanding shadow elevation from rest (0.04 alpha) to raise (0.07 alpha).
              </p>
              <div className="mt-4">
                <Card variant="ivory" className="p-3 text-center text-xs font-semibold text-navy">
                  Hover over this card
                </Card>
              </div>
            </div>

            <div className="border border-line bg-white p-6 shadow-rest">
              <span className="font-heading text-xs font-bold text-gold uppercase tracking-wider">Gold Navigation Underlines</span>
              <p className="type-body text-sm mt-3">
                Navigation links reveal a 2px Muted Gold underline indicator that expands smoothly using <code>transform: scaleX()</code> from center.
              </p>
              <div className="mt-4 flex items-center gap-4">
                <span className="nav-link cursor-pointer">Sample Link</span>
                <span className="nav-link is-active cursor-pointer">Active State</span>
              </div>
            </div>
          </div>
        </section>

        {/* 10. BREAKPOINTS & SPACING SPECIFICATION */}
        <section className="section-spacer" aria-labelledby="specs-heading">
          <SectionHeading
            eyebrow="Architectural Specifications"
            title="Responsive Breakpoints & Layout Scales"
            description="Systematic parameters ensuring identical visual hierarchy across mobile, tablet, and desktop viewports."
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="border border-line bg-white p-6 shadow-rest">
              <span className="font-heading text-xs font-bold text-gold uppercase tracking-wider">Breakpoints</span>
              <ul className="mt-4 space-y-2 text-sm text-charcoal">
                <li className="flex justify-between border-b border-line pb-1">
                  <span className="font-mono text-xs">sm (mobile landscape)</span>
                  <span className="font-semibold text-navy">40rem (640px)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span className="font-mono text-xs">md (tablets)</span>
                  <span className="font-semibold text-navy">48rem (768px)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span className="font-mono text-xs">lg (laptops / desktop)</span>
                  <span className="font-semibold text-navy">64rem (1024px)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span className="font-mono text-xs">xl (widescreen)</span>
                  <span className="font-semibold text-navy">80rem (1280px)</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-mono text-xs">2xl (ultra-wide)</span>
                  <span className="font-semibold text-navy">96rem (1536px)</span>
                </li>
              </ul>
            </div>

            <div className="border border-line bg-white p-6 shadow-rest">
              <span className="font-heading text-xs font-bold text-gold uppercase tracking-wider">Container Widths</span>
              <ul className="mt-4 space-y-2 text-sm text-charcoal">
                <li className="flex justify-between border-b border-line pb-1">
                  <span>Default Container</span>
                  <span className="font-semibold text-navy">76rem (1216px)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span>Wide Container</span>
                  <span className="font-semibold text-navy">84rem (1344px)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span>Narrow Container</span>
                  <span className="font-semibold text-navy">48rem (768px)</span>
                </li>
                <li className="flex justify-between">
                  <span>Horizontal Gutters</span>
                  <span className="font-semibold text-navy">1.25rem – 2.5rem</span>
                </li>
              </ul>
            </div>

            <div className="border border-line bg-white p-6 shadow-rest">
              <span className="font-heading text-xs font-bold text-gold uppercase tracking-wider">Design Restraint Manifesto</span>
              <ul className="mt-4 space-y-2 text-sm text-charcoal">
                <li className="flex justify-between border-b border-line pb-1">
                  <span>No Glassmorphism</span>
                  <span className="font-semibold text-navy">High-contrast solid fills</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span>No Neon Gradients</span>
                  <span className="font-semibold text-navy">Teal, Charcoal & Warm Grey</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span>Restrained Radii</span>
                  <span className="font-semibold text-navy">2px (Crisp, not bubbly)</span>
                </li>
                <li className="flex justify-between">
                  <span>Accessible Text</span>
                  <span className="font-semibold text-navy">WCAG AAA Compliance</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Container>
    </div>
  )
}
