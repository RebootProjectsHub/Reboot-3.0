import { SiteHeader } from "@/components/site-header"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { SiteFooter } from "@/components/site-footer"
import { RevealObserver } from "@/components/reveal"
import { GuideLines } from "@/components/home/home-hero"
import { ReferanserHero } from "@/components/referanser/referanser-hero"
import { ReferanserCases } from "@/components/referanser/referanser-cases"
import { ReferanserQuotes } from "@/components/referanser/referanser-quotes"
import { ReferanserMore } from "@/components/referanser/referanser-more"
import { TjenesterCta } from "@/components/tjenester/tjenester-cta"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Referanser – kundecaser og nettsider vi har levert",
  description:
    "Se hva vi har levert for kunder som OBOS, NAF, Höegh Evi og Ditt Apotek. Nettsider, nettbutikker og digitale løsninger som skaper resultater.",
  path: "/referanser",
})

export default function ReferanserPage() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <RevealObserver />
      <GuideLines />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Kundecaser" }]} />
      <ReferanserHero />
      <div className="relative z-10">
        <ReferanserCases />
        <ReferanserQuotes />
        <ReferanserMore />
        <TjenesterCta />
        <div className="home-band overflow-hidden bg-ink">
          <SiteFooter />
        </div>
      </div>
    </main>
  )
}
