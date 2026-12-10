import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FaqList } from "@/components/faq-list"
import { ReferenceCard } from "@/components/references-grid"
import { references } from "@/cases/references"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Nettside for nyetablerte bedrifter fra 990 kr/mnd",
  description:
    "Ferdig nettside for nye bedrifter på to uker. 990 kr per måned, ingen oppstartskostnad. Vi skriver tekstene, setter opp domene og e-post og tar oss av driften.",
  path: "/startpakke",
})

/**
 * "Dette får dere": each item points at its part of the drawn site.
 * top/x are the dot's position in px inside the 640px-wide browser window
 * (desktop only); line is the connector length out to the label. Below xl
 * the labels drop under the window as a plain list.
 */
const included: { text: string; side: "left" | "right"; top: number; x: number; line: number }[] = [
  { text: "Domene og e-post koblet opp", side: "left", top: 17, x: 168, line: 208 },
  { text: "Design tilpasset logo, farger og bilder", side: "left", top: 92, x: 46, line: 90 },
  { text: "Tekster vi skriver for dere etter en kort prat", side: "left", top: 172, x: 40, line: 80 },
  { text: "Hosting, backup, oppdateringer og sikkerhet", side: "left", top: 490, x: 40, line: 80 },
  {
    text: "Grunnleggende SEO, så dere kan bli funnet på Google og i AI-søk",
    side: "right",
    top: 17,
    x: 590,
    line: 90,
  },
  {
    text: "Nettside på inntil 5 sider, for eksempel forside, tjenester, om oss og kontakt",
    side: "right",
    top: 92,
    x: 624,
    line: 56,
  },
  { text: "Google Bedriftsprofil opprettet", side: "right", top: 405, x: 596, line: 84 },
]

const steps = [
  "Vi tar en prat på 20 minutter om bedriften og hva siden skal gjøre for dere.",
  "Vi bygger siden og sender dere en forhåndsvisning. Dere får én runde med endringer.",
  "Siden lanseres innen to uker etter praten.",
]

const faqItems = [
  {
    question: "Hva koster en nettside for en nyetablert bedrift?",
    answer:
      "Hos Reboot koster startpakken 990 kr per måned eks. mva uten oppstartskostnad. Prisen dekker både selve nettsiden og løpende drift.",
  },
  {
    question: "Hvor lang tid tar det å få nettsiden klar?",
    answer: "To uker fra vi har hatt den første praten.",
  },
  {
    question: "Hva om vi ikke har domene eller e-post ennå?",
    answer:
      "Da hjelper vi dere å velge og registrere domene og setter opp e-post. Selve domenet og e-postkontoene betaler dere direkte til leverandøren.",
  },
  {
    question: "Hvem eier nettsiden?",
    answer: "Dere eier domenet og alt innholdet.",
  },
  {
    question: "Er det bindingstid?",
    answer:
      "Avtalen gjelder for ett år om gangen og faktureres på forskudd. Dere kan si opp før neste år starter.",
  },
  {
    question: "Kan vi utvide siden senere?",
    answer:
      "Ja. Flere sider, booking, nettbutikk og hjelp med synlighet kan legges til når dere trenger det.",
  },
  {
    question: "Passer startpakken for enkeltpersonforetak?",
    answer: "Ja. Startpakken er laget for alle nye bedrifter, uansett selskapsform.",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
}

// Chosen by Henrik; the entries and their cards come from /referanser.
const examples = [
  references.find((r) => r.caseSlug === "mad-goats"),
  references.find((r) => r.caseSlug === "oslo-city-legesenter"),
  references.find((r) => r.name === "Vitalis Apotek"),
].filter((r) => r !== undefined)

const h2 =
  "text-balance font-heading text-4xl font-normal leading-[1.05] tracking-[-0.02em] text-foreground md:text-[52px]"
const ctaButton =
  "inline-flex items-center rounded-full bg-brand px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"

function Bar({ className }: { className: string }) {
  return <span className={`block rounded-full ${className}`} />
}

/** The drawn site the "Dette får dere" labels point at. Decorative. */
function SiteDrawing() {
  return (
    <div aria-hidden className="overflow-hidden rounded-[12px] bg-ink">
      <div className="flex h-[34px] items-center gap-3 px-3.5">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-ink-foreground/35" />
          <span className="size-2 rounded-full bg-ink-foreground/35" />
          <span className="size-2 rounded-full bg-ink-foreground/35" />
        </span>
        <span className="font-mono text-[11px] tracking-[0.06em] text-ink-foreground/85">
          dinbedrift.no
        </span>
      </div>
      <div className="flex h-[436px] flex-col bg-background px-5 sm:px-7">
        <div className="flex h-[116px] items-center justify-between gap-4">
          <span className="flex items-center gap-2">
            <span className="size-[18px] rounded-full bg-brand" />
            <Bar className="h-3 w-16 bg-ink" />
          </span>
          <span className="hidden gap-3.5 font-mono text-[10px] text-foreground/70 sm:flex">
            <span>Forside</span>
            <span>Tjenester</span>
            <span>Om oss</span>
            <span>Kontakt</span>
          </span>
        </div>
        <div className="flex h-[190px] gap-7">
          <div className="flex flex-1 flex-col gap-3 pt-3">
            <Bar className="h-5 w-[96%] bg-ink" />
            <Bar className="h-5 w-[70%] bg-ink" />
            <Bar className="mt-3 h-2 w-[88%] bg-foreground/15" />
            <Bar className="h-2 w-[74%] bg-foreground/15" />
            <Bar className="mt-2.5 h-8 w-[108px] bg-brand" />
          </div>
          <div className="relative hidden flex-1 overflow-hidden rounded-2xl border border-border bg-card sm:block">
            <svg
              viewBox="0 0 200 140"
              preserveAspectRatio="none"
              className="absolute inset-x-0 bottom-0 h-[60%] w-full"
            >
              <path d="M0 140 L0 90 L50 50 L90 85 L130 40 L200 95 L200 140 Z" fill="#e3d2bf" />
              <circle cx="150" cy="30" r="12" fill="#f0604d" opacity=".55" />
            </svg>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <div className="flex w-full items-center gap-3 rounded-[14px] border border-border bg-white px-3.5 py-3 sm:w-[46%]">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 text-ink"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="flex flex-1 flex-col gap-[7px]">
              <Bar className="h-2 w-[70%] bg-ink" />
              <span className="text-xs leading-none tracking-[2px] text-brand">★★★★★</span>
            </span>
          </div>
        </div>
      </div>
      <div className="flex h-10 items-center gap-2.5 px-7">
        <span className="size-[7px] rounded-full bg-brand" />
        <Bar className="h-[7px] w-[90px] bg-ink-foreground/30" />
      </div>
    </div>
  )
}

export default function StartpakkePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />

      {/* Hero */}
      <section className="px-4 pb-12 pt-12 sm:px-6 lg:px-10 lg:pt-14">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-end gap-x-16 gap-y-8">
          <h1 className="min-w-0 flex-[999_1_560px] text-balance font-heading text-[clamp(40px,5.4vw,76px)] font-normal leading-none tracking-[-0.02em] text-foreground">
            Nettside for nyetablerte bedrifter:{" "}
            <span className="text-brand">990 kr per måned</span>
          </h1>
          <div className="flex max-w-[420px] flex-[1_1_340px] flex-col items-start gap-7 pb-2">
            <p className="text-pretty text-[19px] leading-[1.55] text-foreground/75">
              Ingen oppstartskostnad. Vi bygger siden, skriver tekstene og tar oss av driften.
              Klar på to uker.
            </p>
            <a href="/kontakt" className={ctaButton}>
              Book en uforpliktende prat
            </a>
          </div>
        </div>
      </section>

      {/* Dette får dere: the site itself, annotated */}
      <section className="px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1280px] rounded-[var(--radius)] bg-[#e3d2bf] px-5 pb-12 pt-10 sm:px-10 lg:pb-[72px] lg:pt-16">
          <h2 className={`${h2} text-center`}>Dette får dere</h2>

          <div className="relative mx-auto mt-10 w-full max-w-[640px] lg:mt-16">
            <SiteDrawing />
            <ul className="mt-7 grid gap-3.5 xl:absolute xl:inset-0 xl:mt-0 xl:block">
              {included.map((item) => {
                const left = item.side === "left"
                return (
                  <li
                    key={item.text}
                    className={`flex items-center gap-3 text-base leading-[1.35] text-foreground xl:absolute xl:top-[var(--top)] xl:-translate-y-1/2 xl:gap-0 ${
                      left
                        ? "xl:right-[calc(100%-var(--x)-5.5px)] xl:flex-row-reverse"
                        : "xl:left-[calc(var(--x)-5.5px)]"
                    }`}
                    style={
                      {
                        "--top": `${item.top}px`,
                        "--x": `${item.x}px`,
                        "--line": `${item.line}px`,
                      } as React.CSSProperties
                    }
                  >
                    {/* Positioning is set via the custom properties above, so
                        the same markup works as a plain list below xl. */}
                    <span className="size-[11px] shrink-0 rounded-full border-2 border-background bg-brand" />
                    <span aria-hidden className="hidden h-px w-[var(--line)] shrink-0 bg-brand xl:block" />
                    <span
                      className={`xl:w-[220px] ${left ? "xl:mr-3 xl:text-right" : "xl:ml-3"}`}
                    >
                      {item.text}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Slik fungerer det: two weeks on one line */}
      <section className="mt-16 rounded-t-[48px] bg-ink px-4 py-16 text-ink-foreground sm:px-6 lg:mt-28 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <h2 className={`${h2} text-ink-foreground`}>Slik fungerer det</h2>

          {/* Fourteen days, one tick each; dots at the chat, the preview and launch */}
          <div aria-hidden className="relative mt-[72px] hidden h-6 lg:block">
            <div className="absolute inset-x-0 top-[11px] h-px bg-ink-foreground/30" />
            <div className="absolute inset-x-0 top-1.5 flex justify-between">
              {Array.from({ length: 15 }, (_, i) => (
                <span key={i} className="h-[11px] w-px bg-ink-foreground/30" />
              ))}
            </div>
            <span className="absolute left-0 top-[3px] size-[18px] rounded-full bg-brand" />
            <span className="absolute left-1/2 top-[3px] -ml-[9px] size-[18px] rounded-full bg-brand" />
            <span className="absolute -top-[3px] right-0 size-[30px] rounded-full border-[6px] border-[#6b2b39] bg-brand" />
          </div>

          <ol className="mt-10 grid gap-7 lg:mt-8 lg:grid-cols-3 lg:gap-10">
            {steps.map((step, i) => (
              <li
                key={step}
                className={`max-w-[340px] border-l border-ink-foreground/25 pl-5 text-[22px] leading-[1.35] lg:border-0 lg:pl-0 ${
                  i === 1 ? "lg:mx-auto lg:text-center" : i === 2 ? "lg:ml-auto lg:text-right" : ""
                }`}
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pris og vilkår + Dette er ikke inkludert */}
      <section className="px-4 pt-16 sm:px-6 lg:px-10 lg:pt-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-start gap-x-20 gap-y-6">
            <h2 className={`${h2} flex-[1_1_260px] lg:pt-[18px]`}>Pris og vilkår</h2>
            <div className="min-w-0 flex-[999_1_560px]">
              <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="font-heading text-[clamp(80px,11vw,160px)] leading-[.9] tracking-[-0.045em]">
                  990 kr
                </span>
                <span className="text-[clamp(22px,2.2vw,30px)] text-foreground/75">
                  per måned eks. mva
                </span>
              </p>
              <div className="mt-9 flex flex-wrap gap-x-10 gap-y-3 border-t border-border pt-6 text-[19px] leading-[1.45]">
                <p className="flex gap-2.5">
                  <span aria-hidden className="text-brand">
                    ✳︎
                  </span>
                  Ingen oppstartskostnad
                </p>
                <p className="flex gap-2.5">
                  <span aria-hidden className="text-brand">
                    ✳︎
                  </span>
                  Faktureres årlig på forskudd, 11 880 kr eks. mva per år
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-baseline gap-x-12 gap-y-3 rounded-[var(--radius)] border-[1.5px] border-dashed border-foreground/25 px-6 py-6 sm:px-12 sm:py-9 lg:mt-20">
            <h2 className="flex-[1_1_260px] font-heading text-[clamp(24px,2.4vw,30px)] font-normal leading-[1.15] tracking-[-0.01em] text-foreground">
              Dette er ikke inkludert
            </h2>
            <p className="min-w-0 flex-[999_1_480px] text-lg leading-[1.6] text-foreground/75">
              Booking, nettbutikk, integrasjoner og flere enn 5 sider er ikke med i startpakken.
              Trenger dere dette, gir vi en fast pris før vi starter.
            </p>
          </div>
        </div>
      </section>

      {/* Eksempler */}
      <section className="px-4 pb-14 pt-16 sm:px-6 lg:px-10 lg:pb-20 lg:pt-28">
        <div className="mx-auto max-w-[1280px]">
          <h2 className={h2}>Eksempler på sider vi har laget</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((ref) => (
              <ReferenceCard key={ref.name} reference={ref} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>

      {/* Vanlige spørsmål */}
      <section className="px-6 pb-16 pt-6">
        <div className="mx-auto max-w-[700px]">
          <h2 className="text-center font-heading text-[clamp(26px,3vw,36px)] font-normal leading-[1.15] tracking-[-0.02em] text-foreground">
            Vanlige spørsmål
          </h2>
          <div className="mt-8">
            <FaqList items={faqItems} />
          </div>
        </div>
      </section>

      {/* Skal vi ta en prat? */}
      <section className="px-4 pb-[80px] pt-16 sm:px-6 lg:px-10 lg:pb-[100px]">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[var(--radius)] border-[1.5px] border-border bg-[#fcf2ec] px-6 py-16 text-center sm:px-12">
          <span
            aria-hidden
            className="absolute left-[8%] top-10 hidden text-[38px] leading-none text-brand/40 lg:block"
          >
            ✳︎
          </span>
          <span
            aria-hidden
            className="absolute bottom-8 right-[8%] hidden text-[30px] leading-none text-foreground/35 lg:block"
          >
            ✦︎
          </span>
          <h2 className="mx-auto max-w-[620px] text-balance font-heading text-[clamp(30px,3.8vw,46px)] font-normal leading-[1.08] tracking-[-0.02em] text-foreground">
            Skal vi ta en prat?
          </h2>
          <div className="mt-9">
            <a href="/kontakt" className={ctaButton}>
              Book en uforpliktende prat
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
