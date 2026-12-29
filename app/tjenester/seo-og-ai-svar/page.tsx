import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { SiteFooter } from "@/components/site-footer"
import { FaqList } from "@/components/faq-list"
import { PricingCarousel } from "@/components/pricing-carousel"
import { TjenesterCta } from "@/components/tjenester/tjenester-cta"
import { RevealObserver } from "@/components/reveal"
import { Words, delay } from "@/components/reveal-text"
import { GuideLines } from "@/components/home/home-hero"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "SEO og AI-svar i Oslo",
  description:
    "Reboot er et SEO-byrå i Nydalen, Oslo. Vi jobber med teknisk SEO og GEO: synlighet i AI-søk som ChatGPT og Gemini, i tillegg til Google. Fastpris og norsk support.",
  path: "/tjenester/seo-og-ai-svar",
})

const services = [
  {
    title: "Teknisk SEO og innholdsoptimalisering",
    body: "Hastighet, struktur og indeksering i orden og innhold spisset mot det kundene dine faktisk søker etter.",
  },
  {
    title: "GEO: synlighet i AI-svar og chatbots",
    body: "Generativ søkeoptimalisering. Vi strukturerer innholdet slik at ChatGPT, Claude og Gemini finner, forstår og anbefaler bedriften din.",
  },
  {
    title: "Lokal synlighet og Google Bedriftsprofil",
    body: "Oppsett og vedlikehold av bedriftsprofilen, slik at dere vises på kart og i lokale søk.",
  },
  {
    title: "Måling og rapportering av resultater",
    body: "En kort månedlig rapport som viser hva som fungerer og hva vi gjør videre.",
  },
]

const whyAiPoints = [
  {
    title: "Folk googler mindre og spør mer",
    body: "Folk skriver ikke lenger søkeord. De stiller spørsmål og stoler på svaret de får.",
  },
  {
    title: "AI-svar siterer få kilder",
    body: "Der Google viser ti blå lenker, trekker et AI-svar frem to eller tre. Vi hjelper deg å bli én av dem.",
  },
  {
    title: "Godt SEO-arbeid teller dobbelt",
    body: "Riktig grunnarbeid løfter dere i både Google-søk og AI-svar.",
  },
]

const packages = [
  {
    name: "Light",
    price: "4 900",
    body: "Bli mer synlig i både Google og AI-svar.",
    features: ["Google Bedriftsprofil", "Månedlig rapport", "Synlighet i AI-svar", "Innholdsoptimalisering"],
  },
  {
    name: "Medium",
    price: "11 900",
    body: "For bedrifter som ønsker ledende posisjon lokalt.",
    features: [
      "Alt i Light",
      "Innholdsproduksjon",
      "Tekstforfatter: artikler og fagstoff",
      "Nye landingssider",
    ],
    highlighted: true,
  },
  {
    name: "Komplett",
    price: "19 900",
    body: "For bedrifter som ønsker ledende posisjon nasjonalt.",
    features: [
      "Alt i Medium",
      "Større SEO-team",
      "Utvidet innholdsproduksjon",
      "Utvidet nettverk for trafikk",
    ],
  },
]

type Package = (typeof packages)[number]

function SeoPackageCard({
  pkg,
  borderColor,
}: {
  pkg: Package
  /** Overrides the resting border color class. Defaults to the ordinary
   *  border; the mobile slider passes its own constant brand color instead. */
  borderColor?: string
}) {
  const border = borderColor ?? "border-border"
  return (
    <div
      className={`group relative flex h-full flex-col rounded-[26px] border-[1.5px] bg-card px-6 pb-8 pt-[28px] transition-colors duration-200 hover:border-brand sm:px-8 sm:pt-[34px] ${border}`}
    >
      {pkg.highlighted && (
        <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-white">
          Anbefalt
        </span>
      )}

      <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-brand">
        {pkg.name}
      </span>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-[13px] text-foreground/60 sm:text-[14.5px]">kr</span>
        <span className="whitespace-nowrap font-heading text-[32px] font-normal leading-none text-foreground sm:text-[46px]">
          {pkg.price}
        </span>
        <span className="text-[13px] text-foreground/60 sm:text-[14.5px]">/mnd</span>
      </div>
      <p className="mt-3 text-[14.5px] leading-[1.5] text-foreground/70">{pkg.body}</p>

      <ul className="mt-6 space-y-2.5 border-t border-border pt-6 sm:mt-7 sm:space-y-3">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2.5 sm:gap-3">
            <Check className="size-[15px] shrink-0 text-brand sm:size-[17px]" strokeWidth={2.5} />
            <span className="text-[13.5px] text-foreground/85 sm:text-[14.5px]">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="flex-1" />
      <a
        href="/kontakt"
        className="mt-8 inline-flex items-center justify-center rounded-full border border-border bg-foreground/5 px-6 py-3.5 text-base font-normal text-foreground transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-ink-foreground"
      >
        Kom i gang
      </a>
    </div>
  )
}

const faqItems = [
  {
    question: "Hvor raskt ser vi resultater?",
    answer: (
      <p>
        SEO er langsiktig arbeid. De fleste ser tydelig bevegelse etter tre
        til seks måneder, og lokale søk og bedriftsprofil gir ofte effekt
        raskere.
      </p>
    ),
    plainAnswer:
      "SEO er langsiktig arbeid. De fleste ser tydelig bevegelse etter tre til seks måneder, og lokale søk og bedriftsprofil gir ofte effekt raskere.",
  },
  {
    question: "Hva er synlighet i AI-svar?",
    answer: (
      <p>
        Når noen spør ChatGPT, Claude eller Gemini om anbefalinger, henter
        modellene svar fra nettsider de forstår og stoler på. Vi jobber med
        struktur, innhold og omtale slik at bedriften din blir en av kildene
        som trekkes frem.
      </p>
    ),
    plainAnswer:
      "Når noen spør ChatGPT, Claude eller Gemini om anbefalinger, henter modellene svar fra nettsider de forstår og stoler på. Vi jobber med struktur, innhold og omtale slik at bedriften din blir en av kildene som trekkes frem.",
  },
  {
    question: "Er vi bundet til en lang avtale?",
    answer: (
      <p>
        Nei. Alle pakker er løpende med tre måneders oppsigelse. Vi vil at
        dere blir fordi det virker, ikke fordi kontrakten sier det.
      </p>
    ),
    plainAnswer:
      "Nei. Alle pakker er løpende med tre måneders oppsigelse. Vi vil at dere blir fordi det virker, ikke fordi kontrakten sier det.",
  },
  {
    question: "Hva inneholder den gratis synlighetsanalysen?",
    answer: (
      <p>
        Vi sjekker hvordan dere ligger an i Google-søk, lokale søk og
        AI-svar og sender en kort rapport med de tre viktigste grepene. Helt
        uforpliktende.
      </p>
    ),
    plainAnswer:
      "Vi sjekker hvordan dere ligger an i Google-søk, lokale søk og AI-svar, og sender en kort rapport med de tre viktigste grepene. Helt uforpliktende.",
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

export default function SeoOgAiSvarPage() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <RevealObserver />
      <GuideLines />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Tjenester", href: "/tjenester" }, { label: "SEO og AI-søk" }]} />

      {/* Hero: one left-aligned stack */}
      <section className="home-wrap pb-16 pt-10 lg:pb-28 lg:pt-16">
        <span
          style={delay(0)}
          className="hero-fade inline-flex items-center rounded-full bg-secondary px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground"
        >
          Synlighet &amp; søk
        </span>
        <h1 className="hero-words mt-6 font-heading text-[clamp(38px,8vw,56px)] font-normal leading-[1.02] tracking-[-0.02em] text-foreground lg:mt-7 lg:text-[clamp(52px,3.9vw,68px)]">
          <Words text="SEO og AI-søk" />
        </h1>
        <p
          style={delay(350)}
          className="hero-fade mt-5 max-w-[640px] text-pretty text-[19px] leading-[1.55] text-foreground/70 lg:mt-6 lg:text-xl lg:leading-[1.55]"
        >
          God rangering på Google er ikke lenger nok. Vi sørger for at dere
          også dukker opp når folk spør ChatGPT, Claude og Gemini.
        </p>
        <div style={delay(500)} className="hero-fade mt-8">
          <a
            href="/gratis-analyse/"
            className="inline-flex items-center rounded-full bg-brand px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
          >
            Få gratis synlighetsanalyse
          </a>
        </div>
      </section>

      <div className="relative z-10">
        {/* Why: full-width dark band, phone photo then the pitch */}
        <div className="home-band bg-ink pb-7 text-ink-foreground max-lg:overflow-hidden lg:pb-10">
          <section className="home-wrap py-16 lg:py-24">
            <div
              data-reveal
              className="band-bleed relative aspect-[4/3] overflow-hidden rounded-[22px] max-lg:-mt-16 sm:aspect-[16/9] lg:aspect-[21/9] lg:rounded-[28px]"
            >
              <Image
                src="/seo-ai-telefon.webp"
                alt="Mobiltelefon på et trefat der Gemini anbefaler Ved På Døra til en som spør hvem som leverer ved hjem i Oslo. Foto: Anita Austvika / Unsplash"
                fill
                priority
                className="scroll-zoom object-cover object-[50%_12%]"
                sizes="(max-width: 1440px) 100vw, 1360px"
              />
            </div>
            <p
              data-reveal
              className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-foreground/60 sm:mt-5 sm:text-xs sm:tracking-[0.14em]"
            >
              Kunden vår{" "}
              <span className="font-medium text-ink-foreground">Ved På Døra</span>,
              anbefalt av KI
            </p>

            <div className="mt-12 grid gap-x-10 gap-y-8 lg:mt-16 lg:grid-cols-12">
              <h2
                data-reveal="words"
                className="text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] lg:col-span-5 lg:text-[clamp(34px,2.5vw,44px)]"
              >
                <Words text="Bli funnet der kundene faktisk leter" />
              </h2>
              <div data-reveal style={delay(150)} className="lg:col-span-6 lg:col-start-7">
                <p className="text-[17px] leading-[1.7] text-ink-foreground/80">
                  Søk er i endring. Kundene dine googler fortsatt, men stadig
                  flere spør ChatGPT, Claude eller Gemini rett ut hvem de bør
                  velge.
                </p>
                <p className="mt-4 text-[17px] leading-[1.7] text-ink-foreground/80">
                  Vi jobber med begge deler samtidig: teknisk SEO og innhold
                  som løfter dere på Google, og GEO (generativ
                  søkeoptimalisering) som gjør at AI-modellene forstår og
                  anbefaler bedriften din.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-y-10 lg:mt-20 lg:grid-cols-3 lg:gap-x-10">
              {whyAiPoints.map((point, i) => (
                <div
                  key={point.title}
                  data-reveal
                  style={delay(i * 100)}
                  className="border-t border-ink-foreground/20 pt-7"
                >
                  <span className="font-mono text-xs tracking-[0.1em] text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 font-heading text-[24px] font-normal leading-[1.18] tracking-[-0.01em]">
                    {point.title}
                  </p>
                  <p className="mt-2.5 max-w-[42ch] text-[15.5px] leading-[1.6] text-ink-foreground/75">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Services: sand band, photo beside the numbered list */}
        <div className="home-band bg-card pb-7 max-lg:overflow-hidden lg:pb-10">
          <section className="home-wrap py-16 max-lg:flex max-lg:flex-col lg:py-24">
            <div className="max-lg:mt-12">
              <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
                Spesialister på synlighet
              </span>
              <h2
                data-reveal="words"
                className="mt-4 text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground lg:text-[clamp(34px,2.5vw,44px)]"
              >
                <Words text="SEO- og GEO-tjenester fra Reboot" />
              </h2>
            </div>

            <div className="mt-12 grid gap-x-10 max-lg:contents lg:mt-16 lg:grid-cols-12 lg:items-start">
              <div
                data-reveal
                className="band-bleed relative aspect-[4/3] overflow-hidden rounded-[22px] max-lg:order-first max-lg:-mt-16 sm:max-lg:aspect-[16/9] lg:sticky lg:top-28 lg:col-span-5 lg:aspect-[4/5] lg:rounded-[28px]"
              >
                <Image
                  src="/team-whiteboard.jpg"
                  alt="Planlegging ved en tavle"
                  fill
                  className="scroll-zoom object-cover max-lg:object-[50%_22%]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <ol className="divide-y divide-foreground/15 border-y border-foreground/15 max-lg:mt-10 lg:col-span-6 lg:col-start-7">
                {services.map((service, i) => (
                  <li
                    key={service.title}
                    data-reveal
                    style={delay(i * 80)}
                    className="flex gap-6 py-7 sm:gap-10 lg:py-9"
                  >
                    <span className="font-mono text-xs leading-[2.2] tracking-[0.1em] text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-heading text-[22px] font-normal leading-[1.2] text-foreground lg:text-[26px]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 max-w-[52ch] text-[15.5px] leading-[1.65] text-foreground/70">
                        {service.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>

        {/* Pricing */}
        <div className="home-band bg-background pb-7 lg:pb-10">
          <section id="priser" className="home-wrap scroll-mt-24 py-16 lg:py-24">
            <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
                  Synlighet &amp; vekst
                </span>
                <h2
                  data-reveal
                  style={delay(80)}
                  className="mt-4 text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground lg:text-[clamp(34px,2.5vw,44px)]"
                >
                  Velg SEO-pakken som passer dere
                </h2>
              </div>
              <p
                data-reveal
                style={delay(160)}
                className="text-[17px] leading-[1.6] text-foreground/70 lg:col-span-5 lg:pb-1"
              >
                Vi tar oss av synlighet i både Google og AI-svar. Valg av pakke avgjør hvor raskt dere ser resultater og hvor godt posisjonene sitter over tid.
              </p>
            </div>

            <div className="mt-12 lg:mt-16">
              <PricingCarousel
                initialIndex={Math.max(
                  packages.findIndex((p) => p.highlighted),
                  0,
                )}
                cards={packages.map((pkg) => ({
                  key: pkg.name,
                  node: <SeoPackageCard pkg={pkg} borderColor="border-brand" />,
                }))}
              />
              <div className="hidden gap-6 sm:grid sm:grid-cols-3">
                {packages.map((pkg, i) => (
                  <div key={pkg.name} data-reveal style={delay(i * 100)}>
                    <SeoPackageCard pkg={pkg} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Referanse: full-width dark band */}
        <div className="home-band bg-ink pb-7 text-ink-foreground max-lg:overflow-hidden lg:pb-10">
          <section className="home-wrap grid items-center gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
            <div
              data-reveal
              className="band-bleed relative aspect-[4/3] overflow-hidden rounded-[22px] max-lg:-mt-16 sm:max-lg:aspect-[16/9] lg:col-span-6 lg:rounded-[28px]"
            >
              <Image
                src="/posts/synlighet-i-ai-svar/1.webp"
                alt="Mobil med en mappe av AI-apper som ChatGPT, Gemini og Claude"
                fill
                className="scroll-zoom object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div data-reveal style={delay(120)} className="lg:col-span-5 lg:col-start-8">
              <blockquote className="text-balance font-heading text-[26px] font-light leading-[1.3] tracking-[-0.01em] lg:text-[clamp(26px,2.1vw,34px)]">
                «Vi dukker opp der vi skal nå og flere nye kunder har sagt at de fant oss via ChatGPT.»
              </blockquote>
              <p className="mt-7 text-sm font-medium text-ink-foreground/85">Arild Ramberg</p>
              <p className="mt-0.5 text-[13px] text-ink-foreground/55">Ability Media</p>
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
          </section>
        </div>

        {/* FAQ: heading left, list right */}
        <div className="home-band bg-background pb-7 lg:pb-10">
          <section className="home-wrap grid gap-x-10 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
            <h2
              data-reveal
              className="text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground lg:sticky lg:top-28 lg:col-span-4 lg:self-start lg:text-[clamp(34px,2.5vw,44px)]"
            >
              Ofte stilte spørsmål om SEO og AI-svar
            </h2>
            <div data-reveal style={delay(120)} className="lg:col-span-7 lg:col-start-6">
              <FaqList
                items={faqItems.map(({ question, answer }) => ({ question, answer }))}
              />
              <p className="mt-8 text-[15.5px] leading-[1.65] text-foreground/70">
                Les også:{" "}
                <Link href="/sporsmal/synlig-i-chatgpt-og-ai-sok" className="text-brand underline-offset-4 hover:underline">
                  Hvorfor vises ikke bedriften min når folk spør ChatGPT?
                </Link>{" "}
                og{" "}
                <Link href="/sporsmal/hjelp-til-synlighet-i-chatgpt-oslo" className="text-brand underline-offset-4 hover:underline">
                  Hvem kan hjelpe en liten bedrift i Oslo med å bli synlig i ChatGPT?
                </Link>
              </p>
            </div>
          </section>
        </div>

        <TjenesterCta
          title="Klar for å bli mer synlig?"
          buttonLabel="Få gratis synlighetsanalyse"
          buttonHref="/gratis-analyse/"
        />
        <div className="home-band overflow-hidden bg-ink">
          <SiteFooter />
        </div>
      </div>
    </main>
  )
}
