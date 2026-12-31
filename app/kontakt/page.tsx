import { SiteHeader } from "@/components/site-header"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { SiteFooter } from "@/components/site-footer"
import { RevealObserver } from "@/components/reveal"
import { GuideLines } from "@/components/home/home-hero"
import { KontaktHero } from "@/components/kontakt/kontakt-hero"
import { KontaktFormBand } from "@/components/kontakt/kontakt-form-band"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Kontakt oss – få et uforpliktende tilbud",
  description:
    "Trenger du ny nettside, nettbutikk eller hjelp med drift? Ta kontakt med Reboot i Nydalen, Oslo for en uforpliktende prat – vi svarer i løpet av dagen.",
  path: "/kontakt",
})

export default function KontaktPage() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <RevealObserver />
      <GuideLines />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Kontakt" }]} />
      <KontaktHero />
      <div className="relative z-10">
        <KontaktFormBand />
        {/* Same colour as the band above, so a rule at content width marks
            where the footer starts (the footer's own bottom rule, repeated). */}
        <div className="bg-ink">
          <div className="home-wrap">
            <div className="border-t border-ink-foreground/15" />
          </div>
          <SiteFooter />
        </div>
      </div>
    </main>
  )
}
