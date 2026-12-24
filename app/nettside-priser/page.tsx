import { SiteHeader } from "@/components/site-header"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ServicesMaintenanceWide } from "@/components/services-maintenance"
import { SiteFooter } from "@/components/site-footer"
import { AnchorHighlight } from "@/components/anchor-highlight"
import { RevealObserver } from "@/components/reveal"
import { GuideLines } from "@/components/home/home-hero"
import { PriserHero } from "@/components/priser/priser-hero"
import { PriserNewSite } from "@/components/priser/priser-new-site"
import { PriserVisibility } from "@/components/priser/priser-visibility"
import { TjenesterCta } from "@/components/tjenester/tjenester-cta"
import { pageMetadata } from "@/lib/seo"

export const metadata = {
  ...pageMetadata({
    title: "Nettsidepriser 2026: fastpris fra 29 900,-",
    description:
      "Faste, forutsigbare priser på nettside, hosting og vedlikehold. Ny nettside fra 29 900,‑ og støtteavtaler fra 990,‑ per måned. Ingen overraskelser.",
    path: "/nettside-priser",
  }),
  title: { absolute: "Nettsidepriser 2026: fastpris fra 29 900,- | Reboot" },
}

export default function NettsidePriserPage() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <RevealObserver />
      <AnchorHighlight />
      <GuideLines />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Priser" }]} />
      <PriserHero />
      <div className="relative z-10">
        <PriserNewSite />
        <ServicesMaintenanceWide />
        <PriserVisibility />
        <TjenesterCta />
        <div className="home-band overflow-hidden bg-ink">
          <SiteFooter />
        </div>
      </div>
    </main>
  )
}
