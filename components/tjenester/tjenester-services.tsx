import { delay } from "@/components/reveal-text"
import { TjenesterServiceList, type TjenesterService } from "@/components/tjenester/tjenester-service-list"
import { techPages } from "@/lib/tech-links"

const services: TjenesterService[] = [
  {
    id: "skreddersydd-nettside",
    number: "01",
    kicker: "Ny nettside & redesign",
    title: "Skreddersydd nettside",
    href: "/tjenester/skreddersydd-nettside",
    image: "/meny/ny-nettside.webp",
    description:
      "Raske, moderne nettsider og nettbutikker som gjør besøkende til kunder. Ny side fra bunnen eller nytt liv til den du har.",
    largeImage: "/skreddersydd-nettside-laptop.webp",
  },
  {
    id: "seo-og-ai-svar",
    number: "02",
    kicker: "Synlighet & søk",
    title: "SEO og AI-svar",
    href: "/tjenester/seo-og-ai-svar",
    image: "/meny/seo-geo.webp",
    description:
      "God rangering på Google er ikke lenger nok. Vi sørger for at dere også dukker opp når folk spør ChatGPT, Claude og Gemini.",
    largeImage: "/seo-ai-telefon.webp",
  },
  {
    id: "ai-radgivning",
    number: "03",
    kicker: "AI-hjelp",
    title: "AI-rådgivning",
    href: "/tjenester/ai-radgivning",
    image: "/team-meeting.webp",
    description:
      "Bruker dere AI, men uten en felles plan? Vi hjelper små og mellomstore bedrifter å finne ut hvor AI faktisk gir verdi.",
    largeImage: "/team-meeting.webp",
  },
]

const digitalTech = [
  "Shopify",
  "WordPress",
  "Woocommerce",
  "Integrasjoner",
  "Github",
  "Vipps",
  "BankID",
  "API-løsninger",
]

const chipClass =
  "inline-flex rounded-full border px-5 py-2.5 text-[15px] font-medium text-foreground/85"

/** Full-width dark band: the three services with one large photo. */
export function TjenesterServices() {
  return (
    <div className="home-band bg-ink pb-7 text-ink-foreground lg:pb-10">
      <section className="home-wrap py-10 lg:py-20">
        <TjenesterServiceList services={services} />
      </section>
    </div>
  )
}

/** Light band: "Digitale tjenester" text on the left, technology chips on the
    right. */
export function TjenesterDigital() {
  return (
    <div className="home-band bg-background pb-7 lg:pb-10">
      <section
        id="digitale-tjenester"
        className="home-wrap grid scroll-mt-24 gap-x-10 gap-y-8 py-20 lg:grid-cols-12 lg:py-40"
      >
        <div className="lg:col-span-5">
          <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
            Skreddersydd utvikling
          </span>
          <h3
            data-reveal
            style={delay(80)}
            className="mt-4 font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground lg:text-[clamp(34px,2.5vw,44px)]"
          >
            Digitale tjenester
          </h3>
          <p
            data-reveal
            style={delay(160)}
            className="mt-5 max-w-[420px] text-lg leading-relaxed text-foreground/70"
          >
            Bred erfaring med integrasjoner og tekniske løsninger.
          </p>
        </div>

        <ul className="flex flex-wrap content-center gap-3 lg:col-span-6 lg:col-start-7">
          {digitalTech.map((tech, i) => {
            const href = techPages[tech]
            return (
              <li key={tech} data-reveal style={delay(i * 50)}>
                {href ? (
                  <a
                    href={href}
                    className={`${chipClass} border-foreground/25 transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white`}
                  >
                    {tech}
                  </a>
                ) : (
                  <span className={`${chipClass} border-transparent bg-foreground/5`}>{tech}</span>
                )}
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
