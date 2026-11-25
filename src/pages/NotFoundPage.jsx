import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Container, Button, SectionHeading } from '../components/ui'
import { site } from '../lib/site'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = `Page Not Found | ${site.name}`
  }, [])

  return (
    <div className="section-spacer">
      <Container width="narrow">
        <SectionHeading
          eyebrow="404 Error"
          title="Page Not Found"
          description="The requested page could not be located. It may have been relocated or is currently in development."
          size="display"
        />

        <div className="mt-8">
          <Button to="/" variant="primary" icon={ArrowLeft}>
            Return to Home
          </Button>
        </div>
      </Container>
    </div>
  )
}
