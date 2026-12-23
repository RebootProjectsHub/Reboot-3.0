import { SiteHeader } from "@/components/site-header"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ServicesMaintenanceWide } from "@/components/services-maintenance"
import { SiteFooter } from "@/components/site-footer"
import { AnchorHighlight } from "@/components/anchor-highlight"
import { RevealObserver } from "@/components/reveal"
import { GuideLines } from "@/components/home/home-hero"
import { TjenesterHero } from "@/components/tjenester/tjenester-hero"
import { TjenesterDigital, TjenesterServices } from "@/components/tjenester/tjenester-services"
import { TjenesterPhoto } from "@/components/tjenester/tjenester-photo"
import { TjenesterCta } from "@/components/tjenester/tjenester-cta"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Moderne nettsider, design og digitale tjenester",
  description:
    "Nettsider, SEO og AI-rådgivning fra et lite team i Oslo. Vi bygger raske, moderne nettsider og sørger for at dere blir funnet, både på Google og i AI-søk.",
  path: "/tjenester",
})

export default function TjenesterPage() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <RevealObserver />
      <AnchorHighlight />
      <GuideLines />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Tjenester" }]} />
      <TjenesterHero />
      <div className="relative z-10">
        <TjenesterServices />
        <TjenesterDigital />
        <TjenesterPhoto />
        <ServicesMaintenanceWide />
        <TjenesterCta />
        <div className="home-band overflow-hidden bg-ink">
          <SiteFooter />
        </div>
      </div>
    </main>
  )
}
