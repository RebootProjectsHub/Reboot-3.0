import { SiteHeader } from "@/components/site-header"
import { GuideLines, HomeHero } from "@/components/home/home-hero"
import { HomeServices } from "@/components/home/home-services"
import { HomeDarkBand } from "@/components/home/home-dark-band"
import { HomeCoffee } from "@/components/home/home-coffee"
import { HomeTestimonials } from "@/components/home/home-testimonials"
import { Articles } from "@/components/articles"
import { Cta } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"
import { VideoBubble } from "@/components/video-bubble"
import { RevealObserver } from "@/components/reveal"
import { pageMetadata } from "@/lib/seo"

export const metadata = {
  ...pageMetadata({
    title: "Én partner for alt innen nettsider",
    description:
      "Reboot er et lite webbyrå i Nydalen, Oslo. Vi designer, utvikler og drifter nettsider som synes på Google og i AI-søk. Fastpris og direkte kontakt med teamet.",
    path: "/",
  }),
  // Keep the brand-first wording on the homepage instead of the "%s | Reboot" template.
  title: { absolute: "Reboot | Én partner for alt innen nettsider" },
}

export default function Page() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <RevealObserver />
      <SiteHeader invertOverHero />
      <GuideLines />
      <HomeHero />
      {/* Everything below slides up over the pinned hero photo. */}
      <div data-header-light className="relative z-10">
        <HomeServices />
        <HomeDarkBand />
        <HomeCoffee />
        <HomeTestimonials />
        <div className="home-band bg-background pb-7 pt-6 lg:pb-10 lg:pt-10">
          <Articles />
          <Cta />
        </div>
        <div className="home-band overflow-hidden bg-ink">
          <SiteFooter />
        </div>
      </div>
      <VideoBubble />
    </main>
  )
}
