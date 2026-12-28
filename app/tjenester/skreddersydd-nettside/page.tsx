import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { TjenesterCta } from "@/components/tjenester/tjenester-cta"
import { RevealObserver } from "@/components/reveal"
import { Words, delay } from "@/components/reveal-text"
import { GuideLines } from "@/components/home/home-hero"
import { FaqList } from "@/components/faq-list"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Skreddersydd nettside i Oslo",
  description:
    "Reboot designer og bygger skreddersydde nettsider for norske bedrifter i Nydalen, Oslo. Raske, moderne sider bygget for å konvertere, med fastpris og norsk support.",
  path: "/tjenester/skreddersydd-nettside",
})

const faqItems = [
  {
    question: "Hva koster en ny nettside?",
    answer: (
      <p>
        Det avhenger av omfang, antall sider og funksjonaliteten dere trenger.
        Vi jobber alltid med fastpris, så du vet nøyaktig hva det koster før vi
        starter. De skreddersydde nettsidene våre har en fastpris fra 29 900.
        Ta <a href="/kontakt">kontakt</a> for et konkret tilbud, eller se{" "}
        <a href="/nettside-priser">prisene våre</a> for en pekepinn. Er dere en
        nyetablert bedrift som trenger en mindre side, se{" "}
        <a href="/startpakke/">startpakken</a>.
      </p>
    ),
    plainAnswer:
      "Det avhenger av omfang, antall sider og funksjonaliteten dere trenger. Vi jobber alltid med fastpris, så du vet nøyaktig hva det koster før vi starter. De skreddersydde nettsidene våre har en fastpris fra 29 900. Ta kontakt for et konkret tilbud, eller se prisene våre for en pekepinn. Er dere en nyetablert bedrift som trenger en mindre side, se startpakken.",
  },
  {
    question: "Hvor lang tid tar det å lage en nettside?",
    answer: (
      <p>
        De fleste prosjektene er ferdige i løpet av noen uker, avhengig av
        omfang og hvor raskt vi får innhold og tilbakemeldinger fra dere. Vi
        avtaler en tidsplan før vi starter, så du vet hva du kan forvente.
      </p>
    ),
    plainAnswer:
      "De fleste prosjektene er ferdige i løpet av noen uker, avhengig av omfang og hvor raskt vi får innhold og tilbakemeldinger fra dere. Vi avtaler en tidsplan før vi starter, så du vet hva du kan forvente.",
  },
  {
    question: "Kan dere redesigne den eksisterende siden i stedet for å bygge ny?",
    answer: (
      <p>
        Ja. Har du en side som funker, men ser datert ut eller er tung å
        drifte, fornyer vi den fra kildekoden i bunn til det visuelle på
        toppen. Ofte beholder vi det som fungerer og bygger om resten, så du
        slipper å starte helt på nytt.
      </p>
    ),
    plainAnswer:
      "Ja. Har du en side som funker, men ser datert ut eller er tung å drifte, fornyer vi den fra kildekoden i bunn til det visuelle på toppen. Ofte beholder vi det som fungerer og bygger om resten, så du slipper å starte helt på nytt.",
  },
  {
    question: "Hvilke plattformer bygger dere på?",
    answer: (
      <p>
        Vi bygger skreddersydde nettsider i moderne kode, og jobber også med{" "}
        <Link href="/tjenester/wordpress">WordPress</Link> og{" "}
        <Link href="/tjenester/shopify">Shopify</Link> når det passer bedre
        for behovet deres. Vi hjelper dere å velge riktig plattform før vi
        starter.
      </p>
    ),
    plainAnswer:
      "Vi bygger skreddersydde nettsider i moderne kode, og jobber også med WordPress og Shopify når det passer bedre for behovet deres. Vi hjelper dere å velge riktig plattform før vi starter.",
  },
  {
    question: "Lager dere nettbutikker også?",
    answer: (
      <p>
        Ja. Reboot bygger nettbutikker på{" "}
        <Link href="/tjenester/shopify">Shopify</Link> og{" "}
        <Link href="/tjenester/woocommerce">WooCommerce</Link>, med Vipps og
        kortbetaling i samme kasse. WooCommerce passer godt når butikken skal
        ha medlemskap, abonnement eller booking på en WordPress-side. Shopify
        passer når dere vil ha en ren nettbutikk med lite vedlikehold. Vi
        hjelper dere å velge før vi starter.
      </p>
    ),
    plainAnswer:
      "Ja. Reboot bygger nettbutikker på Shopify og WooCommerce, med Vipps og kortbetaling i samme kasse. WooCommerce passer godt når butikken skal ha medlemskap, abonnement eller booking på en WordPress-side. Shopify passer når dere vil ha en ren nettbutikk med lite vedlikehold. Vi hjelper dere å velge før vi starter.",
  },
  {
    question: "Kan jeg oppdatere innholdet selv etterpå?",
    answer: (
      <p>
        Ja. Du får redigeringstilgang og kan endre tekst, bilder og nyheter
        selv, uten å gå via oss for hver lille justering. Vil du heller at vi
        tar oss av det, ordner vi det gjennom en støtteavtale.
      </p>
    ),
    plainAnswer:
      "Ja. Du får redigeringstilgang og kan endre tekst, bilder og nyheter selv, uten å gå via oss for hver lille justering. Vil du heller at vi tar oss av det, ordner vi det gjennom en støtteavtale.",
  },
  {
    question: "Hjelper dere med drift etter lansering?",
    answer: (
      <p>
        Ja, de fleste kundene våre fortsetter med en{" "}
        <a href="/tjenester#vedlikehold-og-support">støtteavtale</a> fra 990
        per måned. Da tar vi oss av oppdateringer, backup, overvåking og
        småjusteringer, og du havner først i køen når du trenger hjelp.
      </p>
    ),
    plainAnswer:
      "Ja, de fleste kundene våre fortsetter med en støtteavtale fra 990 per måned. Da tar vi oss av oppdateringer, backup, overvåking og småjusteringer, og du havner først i køen når du trenger hjelp.",
  },
  {
    question: "Blir siden synlig på Google og i AI-søk?",
    answer: (
      <p>
        Ja. Vi bygger siden SEO-optimalisert fra bunnen, med teknisk struktur
        og tekster som gjør at dere blir funnet både på Google og i AI-søk som
        ChatGPT, Claude og Gemini. Vil dere satse tyngre på synlighet, hjelper
        vi med det som{" "}
        <a href="/tjenester#seo-og-ai-svar">en egen tjeneste</a>.
      </p>
    ),
    plainAnswer:
      "Ja. Vi bygger siden SEO-optimalisert fra bunnen, med teknisk struktur og tekster som gjør at dere blir funnet både på Google og i AI-søk som ChatGPT, Claude og Gemini. Vil dere satse tyngre på synlighet, hjelper vi med det som en egen tjeneste.",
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

const benefits = [
  {
    kicker: "Ny hjemmeside & redesign",
    title: "Ny side eller redesign",
    text: "Fra bunnen av eller redesign av eksisterende side, leverer vi moderne, raske og skreddersydde nettsider og nettbutikker.",
  },
  {
    kicker: "SEO og AI-søk",
    title: "Synlig fra dag én",
    text: "Vi bygger inn synlighet fra start, så dere blir funnet både hos Google og når folk spør ChatGPT eller Gemini.",
  },
  {
    kicker: "Rask og sikker",
    title: "Bygget for å konvertere",
    text: "Struktur og tekst som leder besøkende dit du vil ha dem, på en side du oppdaterer selv.",
  },
]

export default function SkreddersyddNettsidePage() {
  return (
    <main className="page-wide relative min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <RevealObserver />
      <GuideLines />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Tjenester", href: "/tjenester" }, { label: "Ny nettside" }]} />

      {/* Hero: one left-aligned stack */}
      <section className="home-wrap pb-16 pt-10 lg:pb-28 lg:pt-16">
        <span
          style={delay(0)}
          className="hero-fade inline-flex items-center rounded-full bg-secondary px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground"
        >
          Ny nettside &amp; redesign
        </span>
        <h1 className="hero-words mt-6 font-heading text-[clamp(38px,8vw,56px)] font-normal leading-[1.02] tracking-[-0.02em] text-foreground lg:mt-7 lg:text-[clamp(52px,3.9vw,68px)]">
          <Words text="Skreddersydde nettsider" />
        </h1>
        <p
          style={delay(350)}
          className="hero-fade mt-5 max-w-[640px] text-pretty text-[19px] leading-[1.55] text-foreground/70 lg:mt-6 lg:text-xl lg:leading-[1.55]"
        >
          Raske, moderne nettsider og nettbutikker som gjør besøkende til
          kunder. Ny side fra bunnen eller nytt liv til den du har.
        </p>
        <div style={delay(500)} className="hero-fade mt-8 flex flex-wrap items-center gap-6">
          <a
            href="/kontakt"
            className="inline-flex items-center rounded-full bg-brand px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
          >
            Få et tilbud
          </a>
          <Link
            href="/nettside-priser"
            className="inline-flex items-center text-base font-medium text-foreground/70 underline-offset-4 transition-colors duration-200 hover:text-foreground hover:underline"
          >
            Se priser
          </Link>
        </div>
      </section>

      <div className="relative z-10">
        {/* What you get: full-width dark band, photo then three columns */}
        <div className="home-band bg-ink pb-7 text-ink-foreground max-lg:overflow-hidden lg:pb-10">
          <section className="home-wrap py-16 lg:py-24">
            <div
              data-reveal
              className="band-bleed relative aspect-[4/3] overflow-hidden rounded-[22px] max-lg:-mt-16 sm:aspect-[16/9] lg:aspect-[21/9] lg:rounded-[28px]"
            >
              <Image
                src="/skreddersydd-nettside-laptop.webp"
                alt="Sølvfarget bærbar PC på en beige puff foran lyse gardiner. Foto: Karolina Grabowska / Unsplash"
                fill
                priority
                className="scroll-zoom object-cover object-[50%_58%]"
                sizes="(max-width: 1440px) 100vw, 1360px"
              />
            </div>

            <div className="mt-12 grid gap-y-10 lg:mt-16 lg:grid-cols-3 lg:gap-x-10">
              {benefits.map((item, i) => (
                <div
                  key={item.title}
                  data-reveal
                  style={delay(i * 100)}
                  className={`border-t border-ink-foreground/20 pt-7 ${i === 0 ? "max-lg:border-t-0 max-lg:pt-0" : ""}`}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-brand">
                    {item.kicker}
                  </span>
                  <h3 className="mt-3 font-heading text-[30px] font-normal leading-[1.14] tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-[42ch] text-[16px] leading-[1.6] text-ink-foreground/80">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <a
              data-reveal
              href="/kontakt"
              className="mt-12 inline-flex items-center justify-center rounded-full bg-[#ffffff21] px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
            >
              Kontakt oss
            </a>
          </section>
        </div>

        {/* FAQ: heading left, list right */}
        <div className="home-band bg-background pb-7 lg:pb-10">
          <section className="home-wrap grid gap-x-10 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
            <h2
              data-reveal
              className="font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground lg:sticky lg:top-28 lg:col-span-4 lg:self-start lg:text-[clamp(34px,2.5vw,44px)]"
            >
              Vanlige spørsmål
            </h2>
            <div data-reveal style={delay(120)} className="lg:col-span-7 lg:col-start-6">
              <FaqList
                items={faqItems.map(({ question, answer }) => ({ question, answer }))}
              />
            </div>
          </section>
        </div>

        {/* Case band: Höegh Evi */}
        <div className="home-band bg-ink pb-7 text-ink-foreground max-lg:overflow-hidden lg:pb-10">
          <section className="home-wrap grid items-center gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
            <div
              data-reveal
              className="band-bleed relative aspect-[16/10] overflow-hidden rounded-[22px] max-lg:-mt-16 lg:col-span-7 lg:rounded-[28px]"
            >
              <Image
                src="/ny-nettside/hoegh-evi/hero.webp"
                alt="Nettsiden til Höegh Evi på ulike enheter"
                fill
                className="scroll-zoom object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>

            <div data-reveal style={delay(120)} className="min-w-0 lg:col-span-5 lg:pl-4">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-brand">
                Kundecase · Skreddersydd nettside
              </span>
              <h2 className="mt-5 text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] lg:text-[clamp(34px,2.5vw,44px)]">
                Nettside for Höegh Evi
              </h2>
              <blockquote className="mt-6 text-[17px] italic leading-[1.6] text-ink-foreground/70">
                «Takk for utmerket arbeid. Reboot har vært gjennomgående
                positive og løsningsorienterte!»
                <footer className="mt-2 not-italic text-[13.5px] text-ink-foreground/55">
                  Per Øystein Feet, Global Operations &amp; Infrastructure,
                  Höegh Evi
                </footer>
              </blockquote>
              <ul className="mt-6 flex flex-wrap gap-2">
                {["WordPress", "Webdesign", "Hosting & drift"].map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full bg-ink-foreground/10 px-3.5 py-1.5 text-[13.5px] text-ink-foreground/85"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/ny-nettside/hoegh-evi"
                  className="inline-flex items-center gap-2 text-base font-medium text-brand transition-[gap] duration-200 hover:gap-3.5"
                >
                  Les hele caset
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </section>
        </div>

        <TjenesterCta />
        <div className="home-band overflow-hidden bg-ink">
          <SiteFooter />
        </div>
      </div>
    </main>
  )
}
