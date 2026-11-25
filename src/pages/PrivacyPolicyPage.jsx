import { useEffect } from 'react'
import { Container, SectionHeading } from '../components/ui'
import { site } from '../lib/site'

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = `Privacy Policy | ${site.name}`
  }, [])

  return (
    <div className="section-spacer">
      <Container width="narrow">
        <SectionHeading
          eyebrow="Legal & Data Governance"
          title="Privacy Policy"
          description={`How ${site.name} collects, protects, and handles student and inquiry information.`}
          size="display"
        />

        <div className="mt-12 space-y-8 text-charcoal">
          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">1. Information We Collect</h2>
            <p className="type-body mt-3">
              When you submit a consultation request or register for educational assistance through {site.name}, we may collect your name, email address, telephone contact number, academic background, and relevant details necessary to provide you with academic guidance.
            </p>
          </section>

          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">2. How We Use Your Information</h2>
            <p className="type-body mt-3">
              Information submitted is used solely for the purpose of responding to your inquiry, organizing consultation meetings, coordinating examination arrangements, and providing requested educational support. We do not sell, rent, or lease personal information to third parties.
            </p>
          </section>

          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">3. Data Security & Integrity</h2>
            <p className="type-body mt-3">
              We employ standard administrative and technical safeguards to preserve the confidentiality and security of candidate submissions. Access to inquiries is restricted to designated advisory personnel directly responsible for fulfilling support requests.
            </p>
          </section>

          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">4. Your Rights & Inquiries</h2>
            <p className="type-body mt-3">
              You retain the right to review, update, or request deletion of your contact records at any time. For privacy inquiries or data requests, please contact the {site.name} administration desk via our official contact channels.
            </p>
          </section>

          <section className="text-xs text-muted">
            <p>Effective Date: November 2026. BZ Education reserves the right to update this policy in accordance with relevant data protection legislation.</p>
          </section>
        </div>
      </Container>
    </div>
  )
}
