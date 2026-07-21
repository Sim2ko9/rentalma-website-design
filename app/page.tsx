import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { TrustBar } from "@/components/trust-bar"
import { ServicesGrid } from "@/components/services-grid"
import { HowItWorks } from "@/components/how-it-works"
import { OwnerValue } from "@/components/owner-value"
import { DashboardPreview } from "@/components/dashboard-preview"
import { AssessmentCta } from "@/components/assessment-cta"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <ServicesGrid />
        <HowItWorks />
        <OwnerValue />
        <DashboardPreview />
        <AssessmentCta />
      </main>
      <SiteFooter />
    </>
  )
}
