import { SiteHeader } from "@/components/site-header"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { SiteFooter } from "@/components/site-footer"
import { RevealObserver } from "@/components/reveal"
import { GuideLines } from "@/components/home/home-hero"
import { OmOssHero } from "@/components/om-oss/om-oss-hero"
import { OmOssAbout } from "@/components/om-oss/om-oss-about"
import { OmOssTeam } from "@/components/om-oss/om-oss-team"
import { TjenesterCta } from "@/components/tjenester/tjenester-cta"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Om oss – lite webbyrå i Nydalen, Oslo",
  description:
    "Møt teamet bak Reboot. Vi er et lite webbyrå i Nydalen, Oslo, der du snakker direkte med de som designer, utvikler og drifter nettsiden din.",
  path: "/om-oss",
})

export default function OmOssPage() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <RevealObserver />
      <GuideLines />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Om oss" }]} />
      <OmOssHero />
      <div className="relative z-10">
        <OmOssAbout />
        <OmOssTeam />
        <TjenesterCta
          title="Vi hører gjerne fra deg"
          text="Enten du har et konkret prosjekt eller bare en idé, send oss en melding, så svarer vi i løpet av dagen."
        />
        <div className="home-band overflow-hidden bg-ink">
          <SiteFooter />
        </div>
      </div>
    </main>
  )
}
