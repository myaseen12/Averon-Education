import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Send,
} from 'lucide-react'
import Logo, { LogoMark } from '../components/brand/Logo'
import {
  Button,
  Container,
  SectionHeading,
  ServiceCard,
  AnnouncementCard,
  MediaFrame,
  Input,
  Textarea,
  Select,
  Checkbox,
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
    message: '',
    agreeConsent: false,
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
            eyebrow="BZ Education Design System 1.0"
            title="Design Language & Shared Component Library"
            description="Strict brand rules, architectural typography, precision spacing scale, and reusable component infrastructure engineered for BZ Education."
            size="display"
          />
        </div>

        {/* 1. BRAND PALETTE */}
        <section className="section-spacer" aria-labelledby="palette-heading">
          <SectionHeading
            eyebrow="Strict Brand Colors"
            title="Primary Palette & Contrast Hierarchy"
            description="The BZ Education identity relies on five immutable colors. Gold is strictly reserved for rules, indicators, and accents on navy, maintaining rigorous accessibility."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {/* Ivory */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full border border-line bg-[#F8F7F3]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Background Ivory</p>
                <p className="font-mono text-xs text-muted">#F8F7F3</p>
                <p className="mt-2 text-xs text-charcoal">Global page background, warmth, tactile academic feel.</p>
              </div>
            </div>

            {/* Navy */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#172B45]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Primary Navy</p>
                <p className="font-mono text-xs text-muted">#172B45</p>
                <p className="mt-2 text-xs text-charcoal">Headings, primary buttons, footers. 12.8:1 contrast on ivory.</p>
              </div>
            </div>

            {/* Gold */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#B89A62]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Muted Gold</p>
                <p className="font-mono text-xs text-muted">#B89A62</p>
                <p className="mt-2 text-xs text-charcoal">Editorial rules, apex emblems, active borders, text on navy.</p>
              </div>
            </div>

            {/* Charcoal */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full bg-[#252A30]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Charcoal</p>
                <p className="font-mono text-xs text-muted">#252A30</p>
                <p className="mt-2 text-xs text-charcoal">Body copy and paragraphs. 10.1:1 contrast on ivory.</p>
              </div>
            </div>

            {/* White */}
            <div className="overflow-hidden border border-line bg-white p-5 shadow-rest">
              <div className="h-20 w-full border border-line bg-[#FFFFFF]" />
              <div className="mt-4">
                <p className="font-heading text-sm font-bold text-navy">Surface White</p>
                <p className="font-mono text-xs text-muted">#FFFFFF</p>
                <p className="mt-2 text-xs text-charcoal">Cards, form inputs, dialogs, elevated crisp surfaces.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. LOGO SYSTEM */}
        <section className="section-spacer" aria-labelledby="logo-heading">
          <SectionHeading
            eyebrow="Visual Identity"
            title="BZ Education Logo & Geometric Emblem"
            description="Original geometric emblem constructing the structural letters 'BZ' with an ascending pathway culminating in a muted gold achievement beacon."
          />

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Navy on Light */}
            <div className="flex flex-col items-center justify-center border border-line bg-white p-8 text-center shadow-rest">
              <Logo tone="navy" size="lg" />
              <p className="mt-6 font-heading text-xs uppercase tracking-wider text-muted">
                Primary Brand Lockup (On Light Surfaces)
              </p>
            </div>

            {/* Ivory on Navy */}
            <div className="flex flex-col items-center justify-center border border-navy bg-[#172B45] p-8 text-center shadow-rest">
              <Logo tone="ivory" size="lg" />
              <p className="mt-6 font-heading text-xs uppercase tracking-wider text-gold">
                Inverted Brand Lockup (On Navy Surfaces)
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
                  <span><strong>Monogram 'A':</strong> Structural outer chevron anchoring the institution.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gold">•</span>
                  <span><strong>Concentric Stair:</strong> The structured pathway to higher education.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gold">•</span>
                  <span><strong>Gold Milestone:</strong> Gold horizon line and summit diamond beacon.</span>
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
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Display / Hero (clamp 2.5rem – 4.25rem)</span>
              <p className="type-display mt-2">Your Pathway to Achievement</p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Headline / Section (clamp 1.85rem – 2.65rem)</span>
              <p className="type-headline mt-2">Guiding Students to Elite Universities Worldwide</p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Title / Card Header (clamp 1.2rem – 1.45rem)</span>
              <p className="type-title mt-2">Higher Education Pathways & Admissions Advisory</p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Subtitle / Lead (1.15rem)</span>
              <p className="type-subtitle mt-2">
                BZ Education provides individualized academic roadmaps, mentorship, and institutional preparation.
              </p>
            </div>

            <div className="border-b border-line pb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Body Text (1.0625rem / 17px)</span>
              <p className="type-body mt-2">
                Our educational advisory methodology pairs academic excellence with strategic profile development. Every pathway is curated to reflect student aspirations, academic rigor, and verified institutional benchmarks.
              </p>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">Eyebrow / Overline (0.75rem, uppercase, 0.18em tracking)</span>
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
            title="Premium Buttons & Subtle Transitions"
            description="Tactile buttons with measured hover states, accessible contrast ratios, and clear focus-visible outlines."
          />

          <div className="mt-8 space-y-8 border border-line bg-white p-8 shadow-rest">
            <div>
              <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">Button Variants</h4>
              <div className="button-row mt-4">
                <Button variant="primary">Primary Navy</Button>
                <Button variant="secondary">Secondary Outline</Button>
                <Button variant="accent">Accent Gold</Button>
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
            <div className="border border-navy bg-[#172B45] p-6">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-gold">Buttons on Dark Navy (Footer / Hero context)</h4>
              <div className="button-row mt-4">
                <Button variant="accent">Accent Gold</Button>
                <Button variant="outline-white">Outline White</Button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SERVICE CARDS & MEDIA FRAME IMAGE TREATMENT */}
        <section className="section-spacer" aria-labelledby="cards-heading">
          <SectionHeading
            eyebrow="Editorial Surfaces"
            title="Refined Service Cards & Media Treatment"
            description="Service cards combine a restrained 1px border, white card body, signature top gold accent, numerical indexing, and calibrated imagery."
          />

          <div className="grid-cards mt-8">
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

        {/* 6. ANNOUNCEMENT CARDS */}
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

        {/* 7. FORM INPUT COMPONENTS */}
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
                <p className="text-xs text-muted">Complete the fields below to simulate form interaction.</p>
              </div>

              {formSubmitted && (
                <div className="flex items-center gap-2 border border-gold bg-[#B89A62]/10 p-4 text-sm font-medium text-navy">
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
                defaultValue="Confidential Reference Code: AGY-2026"
                disabled
                hint="This parameter is automatically assigned by the admissions office."
              />

              <Select
                label="Select with Disabled State"
                disabled
                options={[{ value: '1', label: 'UK Universities (Locked)' }]}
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

        {/* 8. BREAKPOINTS & SPACING SPECIFICATION */}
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
                  <span className="font-mono text-xs">sm</span>
                  <span className="font-semibold text-navy">40rem (640px)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span className="font-mono text-xs">md</span>
                  <span className="font-semibold text-navy">48rem (768px)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span className="font-mono text-xs">lg</span>
                  <span className="font-semibold text-navy">64rem (1024px)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span className="font-mono text-xs">xl</span>
                  <span className="font-semibold text-navy">80rem (1280px)</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-mono text-xs">2xl</span>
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
                  <span>Gutters</span>
                  <span className="font-semibold text-navy">1.25rem – 2.5rem</span>
                </li>
              </ul>
            </div>

            <div className="border border-line bg-white p-6 shadow-rest">
              <span className="font-heading text-xs font-bold text-gold uppercase tracking-wider">Surface Details</span>
              <ul className="mt-4 space-y-2 text-sm text-charcoal">
                <li className="flex justify-between border-b border-line pb-1">
                  <span>Border Width</span>
                  <span className="font-semibold text-navy">1px (#E2DFD7)</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span>Accent Rule</span>
                  <span className="font-semibold text-navy">2.5px Gold Top</span>
                </li>
                <li className="flex justify-between border-b border-line pb-1">
                  <span>Border Radius</span>
                  <span className="font-semibold text-navy">2px (Restrained)</span>
                </li>
                <li className="flex justify-between">
                  <span>Transition Pacing</span>
                  <span className="font-semibold text-navy">180ms – 220ms ease</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </Container>
    </div>
  )
}
