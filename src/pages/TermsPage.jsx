import { useEffect } from 'react'
import { Container, SectionHeading } from '../components/ui'
import { site } from '../lib/site'

/**
 * Terms and Conditions page for BZ Education.
 * Adheres strictly to BZ Education brand rules, typography, and advisory scope.
 */
export default function TermsPage() {
  useEffect(() => {
    document.title = `Terms & Conditions | ${site.name}`
  }, [])

  return (
    <div className="section-spacer">
      <Container width="narrow">
        <SectionHeading
          eyebrow="Legal & Terms of Service"
          title="Terms & Conditions"
          description={`Terms governing the use of educational advisory, consultation, and support services provided by ${site.name}.`}
          size="display"
        />

        <div className="mt-12 space-y-8 text-charcoal">
          {/* 1. Educational Advisory Scope */}
          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">1. Educational Advisory Scope</h2>
            <p className="type-body mt-3">
              {site.name} provides educational advisory, admissions guidance, tutoring support, and assessment logistical coordination. {site.name} is an independent educational consultancy and does not represent itself as a degree-awarding university, accreditation body, or authorized examination board. All formal admissions decisions, matriculation offers, and degree conferrals rest exclusively with the respective educational institutions and qualification awarding bodies.
            </p>
          </section>

          {/* 2. Academic Integrity & Authorship */}
          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">2. Academic Integrity & Student Authorship</h2>
            <p className="type-body mt-3">
              All assignment guidance, concept explanation, and proofreading services provided by {site.name} strictly adhere to high standards of academic integrity. Our role is strictly pedagogical: we facilitate subject understanding, structural feedback, citation methodology, and writing clarity. We do not write, complete, or submit coursework, dissertations, or examination assessments on behalf of students. The candidate retains sole authorship and responsibility for all work submitted to their academic institution.
            </p>
          </section>

          {/* 3. Examination Arrangements */}
          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">3. Examination Arrangements & Logistics</h2>
            <p className="type-body mt-3">
              Where candidates request assistance with examination-related logistics or candidate scheduling, {site.name} acts strictly as an advisory and informational coordinator. {site.name} does not conduct official examinations or issue examination certifications. Candidates are personally responsible for verifying registration deadlines, fee requirements, and entry prerequisites with their official examination center or awarding body.
            </p>
          </section>

          {/* 4. Accuracy of Candidate Information */}
          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">4. Candidate Submissions & Information Accuracy</h2>
            <p className="type-body mt-3">
              Candidates and prospective clients warrant that all academic transcripts, background information, and documents submitted through our consultation portals are genuine, accurate, and complete. {site.name} reserves the right to decline or terminate consultation services if false or misleading information is provided.
            </p>
          </section>

          {/* 5. Intellectual Property */}
          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">5. Intellectual Property</h2>
            <p className="type-body mt-3">
              All content, emblems, design assets, workshop materials, and documentation published on this website are the intellectual property of {site.name}. Unauthorized reproduction, distribution, or public display of our materials without prior written consent is strictly prohibited.
            </p>
          </section>

          {/* 6. Limitation of Liability */}
          <section className="border-b border-line pb-6">
            <h2 className="type-title text-navy">6. Limitation of Liability</h2>
            <p className="type-body mt-3">
              While {site.name} exercises professional care in delivering guidance and educational advice, we do not guarantee specific admission outcomes, university offers, or examination grades. Outcomes depend upon candidate diligence, independent performance, and institutional admissions criteria outside our control.
            </p>
          </section>

          {/* 7. Contact & Updates */}
          <section className="text-xs text-muted">
            <p>
              Effective Date: November 2026. For questions regarding these terms, please contact the {site.name} administration desk through our official inquiry portal.
            </p>
          </section>
        </div>
      </Container>
    </div>
  )
}
