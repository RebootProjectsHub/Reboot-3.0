import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { delay } from "@/components/reveal-text"
import { techPages } from "@/lib/tech-links"

const services = [
  {
    id: "skreddersydd-nettside",
    number: "01",
    kicker: "Ny nettside & redesign",
    title: "Skreddersydd nettside",
    href: "/tjenester/skreddersydd-nettside",
    image: "/meny/ny-nettside.webp",
  },
  {
    id: "seo-og-ai-svar",
    number: "02",
    kicker: "Synlighet & søk",
    title: "SEO og AI-svar",
    href: "/tjenester/seo-og-ai-svar",
    image: "/meny/seo-geo.webp",
  },
  {
    id: "ai-radgivning",
    number: "03",
    kicker: "AI-hjelp",
    title: "AI-rådgivning",
    href: "/tjenester/ai-radgivning",
    image: "/team-meeting.webp",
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

/** Full-width dark band: the three services as large rows, each with its
    photo, inside the container. The ids are anchor targets from other pages. */
export function TjenesterServices() {
  return (
    <div className="home-band bg-ink pb-7 text-ink-foreground lg:pb-10">
      <section className="home-wrap py-10 lg:py-16">
        {services.map((service, i) => (
          <div key={service.id}>
            {i > 0 && (
              <span
                aria-hidden
                data-reveal="line"
                className="block h-px origin-left bg-ink-foreground/15"
              />
            )}
            <a
              id={service.id}
              href={service.href}
              data-reveal
              style={delay(i * 100)}
              className="group grid scroll-mt-28 grid-cols-[104px_1fr_auto] items-center gap-x-5 rounded-[22px] border-[1.5px] border-transparent py-6 sm:grid-cols-[180px_1fr_auto] sm:gap-x-8 lg:grid-cols-12 lg:gap-x-10 lg:py-9"
            >
              <span
                aria-hidden
                className="hidden font-mono text-xs tracking-[0.12em] text-brand lg:col-span-1 lg:block"
              >
                {service.number}
              </span>
              <span className="relative block aspect-[16/11] overflow-hidden rounded-[14px] lg:col-span-3 lg:rounded-[18px]">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 180px, 25vw"
                  className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.05]"
                />
              </span>
              <span className="block transition-transform duration-300 ease-out lg:col-span-6 lg:col-start-6 lg:group-hover:translate-x-2">
                <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-brand sm:text-xs">
                  {service.kicker}
                </span>
                <h3 className="mt-2 font-heading text-[22px] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[30px] lg:mt-3 lg:text-[clamp(34px,2.6vw,46px)]">
                  {service.title}
                </h3>
              </span>
              <span className="inline-flex size-10 shrink-0 items-center justify-center justify-self-end rounded-full bg-ink-foreground/10 text-ink-foreground transition-[background-color,transform] duration-300 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white lg:col-span-1 lg:size-12">
                <ArrowUpRight className="size-[18px] lg:size-5" aria-hidden />
              </span>
            </a>
          </div>
        ))}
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
