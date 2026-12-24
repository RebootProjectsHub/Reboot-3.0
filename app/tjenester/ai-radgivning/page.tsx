import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Star } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { SiteFooter } from "@/components/site-footer"
import { FaqList } from "@/components/faq-list"
import { TjenesterCta } from "@/components/tjenester/tjenester-cta"
import { RevealObserver } from "@/components/reveal"
import { Words, delay } from "@/components/reveal-text"
import { GuideLines } from "@/components/home/home-hero"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "AI-rådgivning i Oslo",
  description:
    "Reboot hjelper små og mellomstore bedrifter i Nydalen, Oslo med AI-rådgivning: kartlegging, workshops og trygg bruk av kunstig intelligens i hverdagen.",
  path: "/tjenester/ai-radgivning",
})

const pains = [
  "«Alle hos oss bruker ChatGPT, men hver på sin måte.»",
  "«Vi har testet mye, men lite har blitt en del av hverdagen.»",
  "«Vi betaler for flere AI-verktøy uten å vite hva vi får igjen.»",
]

const services = [
  {
    num: "01",
    title: "AI-kartlegging av bedriften din",
  },
  {
    num: "02",
    title: "Workshop og opplæring for teamet",
  },
  {
    num: "03",
    title: "Riktige verktøy og trygt oppsett",
  },
  {
    num: "04",
    title: "Automatisering av rutineoppgaver",
  },
  {
    num: "05",
    title: "Løpende sparring når dere trenger det",
  },
]

const faqItems = [
  {
    question: "Vi bruker allerede AI litt hver for oss. Trenger vi rådgivning?",
    answer: (
      <p>
        Ofte er det nettopp da det lønner seg. Når alle bruker verktøyene
        på sin egen måte, er det vanskelig å se hva som faktisk sparer tid.
        Etter en kartlegging og en workshop har teamet felles verktøy og
        kjøreregler.
      </p>
    ),
    plainAnswer:
      "Ofte er det nettopp da det lønner seg. Når alle bruker verktøyene på sin egen måte, er det vanskelig å se hva som faktisk sparer tid. Etter en kartlegging og en workshop har teamet felles verktøy og kjøreregler.",
  },
  {
    question: "Hva slags bedrifter passer dette for?",
    answer: (
      <p>
        Små og mellomstore bedrifter i alle bransjer. Det viktige er ikke
        bransjen, men at dere har oppgaver som tar tid: tilbud, e-post,
        dokumenter, innhold eller kundeoppfølging.
      </p>
    ),
    plainAnswer:
      "Små og mellomstore bedrifter i alle bransjer. Det viktige er ikke bransjen, men at dere har oppgaver som tar tid: tilbud, e-post, dokumenter, innhold eller kundeoppfølging.",
  },
  {
    question: "Hva med personvern og sikkerhet?",
    answer: (
      <p>
        En del av rådgivningen handler nettopp om dette. Vi setter opp
        verktøyene riktig og lager enkle kjøreregler for hva som kan deles
        med AI, i tråd med GDPR.
      </p>
    ),
    plainAnswer:
      "En del av rådgivningen handler nettopp om dette. Vi setter opp verktøyene riktig og lager enkle kjøreregler for hva som kan deles med AI, i tråd med GDPR.",
  },
  {
    question: "Må vi kjøpe dyre verktøy eller nye systemer?",
    answer: (
      <p>
        Som regel ikke. De fleste kommer langt med abonnement på ett eller
        to verktøy, som ChatGPT eller Claude. Vi anbefaler aldri mer enn
        dere faktisk trenger.
      </p>
    ),
    plainAnswer:
      "Som regel ikke. De fleste kommer langt med abonnement på ett eller to verktøy, som ChatGPT eller Claude. Vi anbefaler aldri mer enn dere faktisk trenger.",
  },
  {
    question: "Hvordan kommer vi i gang?",
    answer: (
      <p>
        Send oss en melding, så tar vi et uforpliktende møte om hvor dere
        står i dag. Så foreslår vi en konkret vei videre.
      </p>
    ),
    plainAnswer:
      "Send oss en melding, så tar vi et uforpliktende møte om hvor dere står i dag. Så foreslår vi en konkret vei videre.",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.plainAnswer },
  })),
}

export default function AiRadgivningPage() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <RevealObserver />
      <GuideLines />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Tjenester", href: "/tjenester" }, { label: "AI-rådgivning" }]} />

      {/* Hero: one left-aligned stack */}
      <section className="home-wrap pb-16 pt-10 lg:pb-28 lg:pt-16">
        <span
          style={delay(0)}
          className="hero-fade inline-flex items-center rounded-full bg-secondary px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground"
        >
          Rådgivning &amp; kompetanse
        </span>
        <h1 className="hero-words mt-6 max-w-[16ch] font-heading text-[clamp(38px,8vw,56px)] font-normal leading-[1.02] tracking-[-0.02em] text-foreground lg:mt-7 lg:text-[clamp(52px,3.9vw,68px)]">
          <Words text="AI-rådgivning for bedrifter i Norge" />
        </h1>
        <p
          style={delay(350)}
          className="hero-fade mt-5 max-w-[640px] text-pretty text-[19px] leading-[1.55] text-foreground/70 lg:mt-6 lg:text-xl lg:leading-[1.55]"
        >
          Bruker dere AI, men uten en felles plan? Vi hjelper små og
          mellomstore bedrifter å finne ut hvor AI faktisk gir verdi.
        </p>
        <div style={delay(500)} className="hero-fade mt-8">
          <a
            href="/kontakt"
            className="inline-flex items-center rounded-full bg-brand px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
          >
            Kontakt oss
          </a>
        </div>
      </section>

      <div className="relative z-10">
        {/* Kjenner du deg igjen: dark band, photo beside the three quotes */}
        <div className="home-band bg-ink pb-7 text-ink-foreground max-lg:overflow-hidden lg:pb-10">
          <section className="home-wrap grid items-center gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
            <div
              data-reveal
              className="band-bleed relative aspect-[4/3] overflow-hidden rounded-[22px] max-lg:-mt-16 sm:max-lg:aspect-[16/9] lg:col-span-6 lg:aspect-[4/3] lg:rounded-[28px]"
            >
              <Image
                src="/Felles5.webp"
                alt="Lyst kontorbygg med trapp og sittegrupper"
                fill
                priority
                className="scroll-zoom object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
                Kjenner du deg igjen?
              </span>
              <h2
                data-reveal="words"
                className="mt-4 text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] lg:text-[clamp(34px,2.5vw,44px)]"
              >
                <Words text="Vanlige problemstillinger" />
              </h2>
              <ul className="mt-9 divide-y divide-ink-foreground/20 border-y border-ink-foreground/20">
                {pains.map((pain, i) => (
                  <li
                    key={pain}
                    data-reveal
                    style={delay(i * 100)}
                    className="py-6 font-heading text-[21px] font-light leading-[1.35] lg:text-[23px]"
                  >
                    {pain}
                  </li>
                ))}
              </ul>
              <p data-reveal className="mt-7 max-w-[46ch] text-[15.5px] leading-[1.6] text-ink-foreground/75">
                Kjenner du deg igjen? Da er du i godt selskap. Dette er de vanligste
                utgangspunktene hos kundene våre.
              </p>
            </div>
          </section>
        </div>

        {/* Tjenester: sand band, heading left and the numbered list right */}
        <div className="home-band bg-card pb-7 lg:pb-10">
          <section className="home-wrap grid gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
            <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
                Praktisk hjelp
              </span>
              <h2
                data-reveal="words"
                className="mt-4 text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground lg:text-[clamp(34px,2.5vw,44px)]"
              >
                <Words text="AI-rådgivning fra Reboot" />
              </h2>
            </div>
            <ol className="divide-y divide-foreground/15 border-y border-foreground/15 lg:col-span-7 lg:col-start-6">
              {services.map((service, i) => (
                <li
                  key={service.title}
                  data-reveal
                  style={delay(i * 80)}
                  className="flex items-baseline gap-6 py-6 sm:gap-10 lg:py-8"
                >
                  <span className="font-mono text-xs tracking-[0.1em] text-brand">{service.num}</span>
                  <h3 className="font-heading text-[22px] font-normal leading-[1.2] text-foreground lg:text-[28px]">
                    {service.title}
                  </h3>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Referanse: full-width dark band */}
        <div className="home-band bg-ink pb-7 text-ink-foreground max-lg:overflow-hidden lg:pb-10">
          <section className="home-wrap grid items-center gap-x-10 gap-y-10 py-16 max-lg:flex max-lg:flex-col max-lg:items-stretch lg:grid-cols-12 lg:py-24">
            <div data-reveal className="lg:col-span-5">
              <div className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-brand text-brand" />
                ))}
              </div>
              <blockquote className="mt-6 text-balance font-heading text-[26px] font-light leading-[1.3] tracking-[-0.01em] lg:text-[clamp(26px,2.1vw,34px)]">
                «Godt samarbeid og vi følte vi fikk veldig mye igjen for alt vi investerte i dette. Kan anbefales til alle.»
              </blockquote>
              <p className="mt-7 text-sm font-medium text-ink-foreground/85">Julian Opedal</p>
              <p className="mt-0.5 text-[13px] text-ink-foreground/55">Smartkjøkken</p>
              <div className="mt-7">
                <Link
                  href="/referanser"
                  className="inline-flex items-center gap-2 text-base font-medium text-brand transition-[gap] duration-200 hover:gap-3.5"
                >
                  Se referanser
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
            <div
              data-reveal
              style={delay(120)}
              className="band-bleed relative aspect-[4/3] overflow-hidden rounded-[22px] max-lg:order-first max-lg:-mt-16 sm:max-lg:aspect-[16/9] lg:col-span-6 lg:col-start-7 lg:rounded-[28px]"
            >
              <Image
                src="/team-meeting.webp"
                alt="Møte rundt et bord"
                fill
                className="scroll-zoom object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </section>
        </div>

        {/* FAQ: heading left, list right */}
        <div className="home-band bg-background pb-7 lg:pb-10">
          <section className="home-wrap grid gap-x-10 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
            <h2
              data-reveal
              className="text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground lg:sticky lg:top-28 lg:col-span-4 lg:self-start lg:text-[clamp(34px,2.5vw,44px)]"
            >
              FAQ: Bruk av AI som verktøy
            </h2>
            <div data-reveal style={delay(120)} className="lg:col-span-7 lg:col-start-6">
              <FaqList
                items={faqItems.map(({ question, answer }) => ({ question, answer }))}
              />
            </div>
          </section>
        </div>

        {/* Hurtighjelp: dark band, pitch left and the fixed price right */}
        <div className="home-band bg-ink pb-7 text-ink-foreground lg:pb-10">
          <section className="home-wrap grid items-end gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-7">
              <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
                Hurtighjelp
              </span>
              <h2
                data-reveal="words"
                className="mt-4 max-w-[22ch] text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] lg:text-[clamp(34px,2.5vw,44px)]"
              >
                <Words text="Har du allerede noe konkret du vil ha opp på siden din?" />
              </h2>
              <p data-reveal style={delay(150)} className="mt-5 max-w-[520px] text-pretty text-lg leading-[1.6] text-ink-foreground/75">
                Vi setter det opp for deg, til fastpris. En enkel funksjon, et
                kontaktskjema og lignende. Kjøp, så fikser vi.
              </p>
            </div>
            <div
              data-reveal
              style={delay(250)}
              className="border-t border-ink-foreground/20 pt-8 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
            >
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-foreground/70">
                Fastpris
              </span>
              <p className="mt-2 flex items-baseline gap-3">
                <span className="font-heading text-[clamp(60px,5vw,84px)] font-normal leading-none tracking-[-0.03em] text-brand">
                  790,-
                </span>
                <span className="text-[15px] text-ink-foreground/70">
                  eks.&nbsp;mva
                </span>
              </p>
              <a
                href="/kontakt"
                className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-brand px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
              >
                Kjøp hurtighjelp
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </section>
        </div>

        <TjenesterCta title="Klar for å komme i gang med AI?" />
        <div className="home-band overflow-hidden bg-ink">
          <SiteFooter />
        </div>
      </div>
    </main>
  )
}
