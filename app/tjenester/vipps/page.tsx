import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { SiteFooter } from "@/components/site-footer"
import { ServicesCta } from "@/components/services-cta"
import { FaqList } from "@/components/faq-list"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Vipps-integrasjon for nettside og nettbutikk",
  description:
    "Reboot i Nydalen, Oslo setter opp Vipps på nettsider og nettbutikker i WooCommerce, WordPress og Shopify: kasse, Hurtigkasse, abonnement og innlogging.",
  path: "/tjenester/vipps",
})

/* Every row is anchored in a project that has its own case page. */
const solutions = [
  {
    label: "Vipps Checkout",
    title: "Betaling i kassen",
    body: "Kunden betaler med Vipps i kassen og slipper å skrive inn kortnummer og adresse. For Kaffehuset går kassen gjennom Vipps Checkout, og kundene kan også betale med Vipps rett fra produktsiden og handlekurven.",
    cases: [{ label: "Kaffehuset", href: "/ny-nettside/kaffehuset" }],
  },
  {
    label: "Vipps Hurtigkasse",
    title: "Kjøp uten full kasseprosess",
    body: "Brukeren betaler uten å gå gjennom en full kasseprosess. Det passer når dere selger én tjeneste eller har fast pris. For OBOS bygde vi en bookingportal der beboere reserverer og betaler gjesteleiligheter med Vipps Hurtigkasse.",
    cases: [{ label: "OBOS", href: "/ny-nettside/obos" }],
  },
  {
    label: "Abonnement",
    title: "Faste betalinger",
    body: "Abonnement og medlemskap som fornyes automatisk. For Magasin Romsdal er kassen bygget rundt Vipps, med første uke gratis og mislykkede fornyelser som prøves på nytt automatisk.",
    cases: [{ label: "Magasin Romsdal", href: "/ny-nettside/magasin-romsdal" }],
  },
  {
    label: "Innlogging",
    title: "Logg inn med Vipps",
    body: "Kundene registrerer seg og logger inn med Vipps i stedet for passord. De fleste abonnentene til Magasin Romsdal har ikke passord, så innloggingen går gjennom Vipps. I bookingportalen til OBOS registrerer beboerne seg med Vipps.",
    cases: [
      { label: "Magasin Romsdal", href: "/ny-nettside/magasin-romsdal" },
      { label: "OBOS", href: "/ny-nettside/obos" },
    ],
  },
]

const prerequisites = [
  {
    term: "Dere trenger",
    detail: "En aktiv Vipps-bedriftsavtale og et organisasjonsnummer.",
  },
  {
    term: "Tidsbruk",
    detail:
      "Selve integrasjonen tar vanligvis én til to dager, inkludert testing og tilpasning.",
  },
  {
    term: "Pris",
    detail: "Fastpris, avtalt før vi starter.",
  },
]

const platforms = [
  {
    name: "WooCommerce",
    body: "For WordPress-baserte nettbutikker bruker vi ofte WooCommerce med Vipps-utvidelsen. Vipps og kortbetaling kan ligge i samme kasse.",
    href: "/tjenester/woocommerce",
    linkLabel: "WooCommerce hos Reboot",
  },
  {
    name: "WordPress",
    body: "Påmeldinger, donasjoner, medlemskap og booking på en WordPress-side kan betales med Vipps, også når dere bare selger et par produkter.",
    href: "/tjenester/wordpress",
    linkLabel: "WordPress hos Reboot",
  },
  {
    name: "Shopify",
    body: "I Shopify setter vi opp Vipps gjennom Shopify-integrasjonen, slik vi gjorde for nettbutikken til Ditt Apotek.",
    href: "/tjenester/shopify",
    linkLabel: "Shopify hos Reboot",
  },
]

const faqItems = [
  {
    question: "Hva koster det å få Vipps på nettsiden?",
    answer: (
      <p>
        Vi setter opp Vipps til fastpris, avtalt før vi starter. Prisen
        avhenger av plattformen og om dere trenger vanlig kasse, Hurtigkasse,
        abonnement eller innlogging. I tillegg tar Vipps betalt per
        transaksjon. <a href="/kontakt">Ta kontakt</a> for et konkret tilbud,
        eller les{" "}
        <Link href="/sporsmal/hva-koster-en-nettside">
          hva en nettside koster
        </Link>
        .
      </p>
    ),
    plainAnswer:
      "Vi setter opp Vipps til fastpris, avtalt før vi starter. Prisen avhenger av plattformen og om dere trenger vanlig kasse, Hurtigkasse, abonnement eller innlogging. I tillegg tar Vipps betalt per transaksjon. Ta kontakt for et konkret tilbud, eller les hva en nettside koster.",
  },
  {
    question: "Hvor lang tid tar det å sette opp Vipps?",
    answer: (
      <p>
        Selve integrasjonen tar vanligvis én til to dager, inkludert testing og
        tilpasning. Skal Vipps inn i en helt ny nettside eller nettbutikk,
        følger oppsettet tidsplanen for resten av prosjektet. Les{" "}
        <Link href="/sporsmal/hvor-lang-tid-tar-det-a-lage-nettside">
          hvor lang tid det tar å lage en nettside
        </Link>
        .
      </p>
    ),
    plainAnswer:
      "Selve integrasjonen tar vanligvis én til to dager, inkludert testing og tilpasning. Skal Vipps inn i en helt ny nettside eller nettbutikk, følger oppsettet tidsplanen for resten av prosjektet. Les hvor lang tid det tar å lage en nettside.",
  },
  {
    question: "Hva må bedriften ha på plass før dere kan sette opp Vipps?",
    answer: (
      <p>
        Bedriften må ha en aktiv Vipps-bedriftsavtale og et
        organisasjonsnummer. Vi hjelper gjerne med hele prosessen, fra
        aktivering hos Vipps til ferdig integrasjon.
      </p>
    ),
    plainAnswer:
      "Bedriften må ha en aktiv Vipps-bedriftsavtale og et organisasjonsnummer. Vi hjelper gjerne med hele prosessen, fra aktivering hos Vipps til ferdig integrasjon.",
  },
  {
    question: "Fungerer Vipps med WooCommerce, WordPress og Shopify?",
    answer: (
      <p>
        Ja. På WordPress-baserte nettsider bruker vi ofte{" "}
        <Link href="/tjenester/woocommerce">WooCommerce</Link> med
        Vipps-utvidelsen, og i <Link href="/tjenester/shopify">Shopify</Link>{" "}
        setter vi opp Vipps gjennom Shopify-integrasjonen. Les mer i
        artikkelen vår om{" "}
        <Link href="/trender/nettside-med-vipps-betaling">
          Vipps-betaling på nettsiden
        </Link>
        .
      </p>
    ),
    plainAnswer:
      "Ja. På WordPress-baserte nettsider bruker vi ofte WooCommerce med Vipps-utvidelsen, og i Shopify setter vi opp Vipps gjennom Shopify-integrasjonen. Les mer i artikkelen vår om Vipps-betaling på nettsiden.",
  },
  {
    question: "Kan kundene abonnere og logge inn med Vipps?",
    answer: (
      <p>
        Ja. For{" "}
        <Link href="/ny-nettside/magasin-romsdal">Magasin Romsdal</Link> går
        både innlogging og kjøp av abonnement gjennom Vipps, så abonnentene
        trenger ikke passord. Abonnenter som betaler med kort får et enkelt
        tilbud om å bytte til Vipps.
      </p>
    ),
    plainAnswer:
      "Ja. For Magasin Romsdal går både innlogging og kjøp av abonnement gjennom Vipps, så abonnentene trenger ikke passord. Abonnenter som betaler med kort får et enkelt tilbud om å bytte til Vipps.",
  },
  {
    question: "Følger dere opp Vipps-løsningen etter lansering?",
    answer: (
      <p>
        Ja, de fleste kundene våre fortsetter med en support- og
        vedlikeholdsavtale fra 990,- per måned. Da holder vi nettsiden og
        utvidelsene oppdatert, også Vipps-utvidelsen, og du får rask hjelp når
        du trenger det. Les om du{" "}
        <Link href="/sporsmal/trenger-jeg-driftsavtale">
          trenger en driftsavtale
        </Link>
        .
      </p>
    ),
    plainAnswer:
      "Ja, de fleste kundene våre fortsetter med en support- og vedlikeholdsavtale fra 990,- per måned. Da holder vi nettsiden og utvidelsene oppdatert, også Vipps-utvidelsen, og du får rask hjelp når du trenger det. Les om du trenger en driftsavtale.",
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

export default function VippsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Tjenester", href: "/tjenester" }, { label: "Vipps" }]} />

      {/* Hero */}
      <section className="relative mx-auto max-w-[820px] px-6 pb-14 pt-16 text-center sm:pb-16 sm:pt-24">
        <span
          aria-hidden
          className="absolute left-[6%] top-10 hidden text-[26px] leading-none text-brand/45 md:block"
        >
          ✳︎
        </span>
        <span
          aria-hidden
          className="absolute right-[6%] top-14 hidden text-[20px] leading-none text-foreground/35 md:block"
        >
          ✦︎
        </span>

        <span className="inline-flex items-center rounded-full bg-secondary px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground">
          Betaling &amp; innlogging
        </span>

        <h1 className="mt-[18px] mb-[22px] text-balance font-heading text-[clamp(38px,5vw,60px)] font-normal leading-[1.05] tracking-[-0.02em] text-foreground">
          Vipps-integrasjon for nettside og nettbutikk
        </h1>

        <p className="mx-auto max-w-[620px] text-pretty text-[19px] leading-[1.6] text-foreground/70">
          Reboot er et webbyrå i Nydalen i Oslo som setter opp Vipps på
          nettsider og nettbutikker i WooCommerce, WordPress og Shopify:
          betaling i kassen, Hurtigkasse, abonnement og innlogging.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="/kontakt"
            className="inline-flex items-center rounded-full bg-brand px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
          >
            Få et uforpliktende tilbud
          </a>
        </div>
      </section>

      {/* Vipps solutions, one row per product */}
      <section id="losninger" className="scroll-mt-24 px-4 pt-7 pb-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
            <h2 className="text-balance font-heading text-4xl font-normal leading-[1.1] text-foreground md:text-5xl">
              Vipps-løsninger vi setter opp
            </h2>
            <p className="max-w-[520px] text-[17px] leading-[1.65] text-foreground/70 lg:justify-self-end">
              Vipps har flere løsninger. Vi velger den som passer det dere
              selger, og tilpasser den slik at betalingen henger sammen med
              resten av siden.
            </p>
          </div>

          <ul className="mt-10 divide-y divide-border border-y border-border">
            {solutions.map((solution) => (
              <li
                key={solution.label}
                className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr_220px] lg:py-9"
              >
                <span className="font-mono text-xs uppercase leading-[1.9] tracking-[0.13em] text-brand">
                  {solution.label}
                </span>
                <div className="max-w-[640px]">
                  <h3 className="font-heading text-[22px] font-normal leading-[1.25] text-foreground sm:text-[24px]">
                    {solution.title}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.65] text-foreground/70">
                    {solution.body}
                  </p>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 md:col-start-2 lg:col-start-3 lg:flex-col lg:items-end lg:pt-1">
                  {solution.cases.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="inline-flex w-fit items-center gap-2 text-[15px] font-medium text-brand transition-[gap] duration-200 hover:gap-3.5"
                    >
                      Se caset: {item.label}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before we start: prerequisites beside a real Vipps checkout */}
      <section className="px-4 py-6 sm:px-6 lg:px-10">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[var(--radius)] bg-ink text-ink-foreground">
          <div className="grid lg:grid-cols-[1.25fr_1fr]">
            <div className="px-8 pb-10 pt-12 sm:px-12 sm:pt-14 lg:py-20 lg:pl-16 lg:pr-10">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-brand">
                Før vi starter
              </span>
              <h2 className="mt-4 text-balance font-heading text-[clamp(28px,3.2vw,40px)] font-normal leading-[1.12] tracking-[-0.02em]">
                Hva må være på plass før oppsett?
              </h2>
              <p className="mt-5 max-w-[540px] text-[16.5px] leading-[1.65] text-ink-foreground/80">
                Vi hjelper gjerne med hele prosessen, fra aktivering hos Vipps
                til ferdig integrasjon. I noen prosjekter setter vi også opp et
                testmiljø, slik at dere kan prøve betalingen selv før
                lansering.
              </p>
              <dl className="mt-9 max-w-[560px] divide-y divide-ink-foreground/15 border-y border-ink-foreground/15">
                {prerequisites.map((item) => (
                  <div
                    key={item.term}
                    className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[140px_1fr]"
                  >
                    <dt className="font-mono text-[11px] uppercase leading-[2.1] tracking-[0.1em] text-ink-foreground/60">
                      {item.term}
                    </dt>
                    <dd className="text-[15.5px] leading-[1.6] text-ink-foreground/90">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* The phone screen runs off the bottom edge of the band. */}
            <figure className="flex flex-col items-center justify-end px-8 lg:pt-16">
              <figcaption className="mb-5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-foreground/60">
                Kassen i bookingportalen til OBOS
              </figcaption>
              <div className="h-[445px] w-[250px] overflow-hidden rounded-t-[26px] border-x-[6px] border-t-[6px] border-ink-foreground/15 sm:h-[495px] sm:w-[280px]">
                <Image
                  src="/ny-nettside/obos/skjerm-3.jpg"
                  alt="Kassen i bookingportalen til OBOS på mobil, med knappen Betal med Vipps"
                  width={712}
                  height={1542}
                  className="h-auto w-full"
                  sizes="280px"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Platforms: links to the sibling tech pages */}
      <section className="px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="max-w-2xl text-balance font-heading text-[clamp(28px,3.4vw,42px)] font-normal leading-[1.12] tracking-[-0.02em] text-foreground">
            Vipps i plattformen dere bruker
          </h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {platforms.map((platform) => (
              <Link
                key={platform.name}
                href={platform.href}
                className="group flex flex-col rounded-[var(--radius)] border border-border bg-card px-7 pb-7 pt-8 transition-colors hover:border-brand"
              >
                <h3 className="font-heading text-[24px] font-normal leading-[1.2] text-foreground">
                  {platform.name}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-foreground/70">
                  {platform.body}
                </p>
                <div className="min-h-6 flex-1" />
                <span className="inline-flex w-fit items-center gap-2 text-[15px] font-medium text-brand transition-[gap] duration-200 group-hover:gap-3.5">
                  {platform.linkLabel}
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pt-7 pb-16">
        <div className="mx-auto max-w-[700px]">
          <h2 className="text-center font-heading text-[clamp(26px,3vw,36px)] font-normal leading-[1.15] tracking-[-0.02em] text-foreground">
            Ofte stilte spørsmål om Vipps
          </h2>
          <div className="mt-8">
            <FaqList
              items={faqItems.map(({ question, answer }) => ({ question, answer }))}
            />
          </div>
        </div>
      </section>

      <ServicesCta />
      <SiteFooter />
    </main>
  )
}
