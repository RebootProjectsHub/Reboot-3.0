import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"

type Project = {
  kicker: string
  title: string
  image: string
  href: string
  logo?: string
  external?: boolean
  /** Column span on desktop; rows alternate 5/7 and 7/5. */
  span: string
  position?: string
}

const projects: Project[] = [
  {
    kicker: "OBOS",
    title: "Bookingportal og Vipps-betaling for OBOS",
    image: "/work-obos.webp",
    href: "/ny-nettside/obos",
    span: "lg:col-span-5",
  },
  {
    kicker: "Ditt Apotek",
    title: "Shopify nettbutikk med Vipps og BankID for Ditt Apotek",
    image: "/ny-nettside/ditt-apotek-opera/skjerm-1.webp",
    href: "/ny-nettside/ditt-apotek-opera",
    span: "lg:col-span-7",
    position: "object-top",
  },
  {
    kicker: "Höegh EVI",
    title: "Hosting, drift og nettside for Höegh Evi",
    image: "/work-hoegh.webp",
    href: "/ny-nettside/hoegh-evi",
    span: "lg:col-span-7",
    position: "object-top",
  },
  {
    kicker: "NAF",
    title: "Nettside med karriereportal for NAF",
    image: "/NAF-hero.webp",
    logo: "/NAF-logo.jpeg",
    href: "https://jobb.naf.no",
    external: true,
    span: "lg:col-span-5",
  },
]

/** Full-width dark band; "who we are" and the cases sit in the container. */
export function HomeDarkBand() {
  return (
    <div className="home-band bg-ink pb-7 text-ink-foreground lg:pb-10">
      <div>
        <div className="home-wrap">
          {/* Who we are */}
          <section id="om-oss" className="relative grid items-center gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
            <span
              aria-hidden
              className="doodle-wave absolute right-0 top-10 hidden text-[36px] leading-none text-brand/70 md:block lg:top-14"
            >
              〜
            </span>

            <div data-reveal className="order-2 lg:order-1 lg:col-span-4">
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[18px] sm:aspect-[16/10] lg:aspect-[4/5] lg:rounded-[24px]">
                <Image
                  src="/sable-flow-o-6GhmpELnw-unsplash.webp"
                  alt="Idémyldring ved en tavle med merkevareelementer"
                  fill
                  className="scroll-drift object-cover"
                  style={{ objectPosition: "center 25%" }}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
              <p
                data-reveal
                className="font-mono text-xs uppercase tracking-[0.18em] text-ink-foreground/70"
              >
                Hvem er vi i Reboot?
              </p>
              <h2
                data-reveal="words"
                style={delay(100)}
                className="mt-6 text-balance font-heading text-4xl font-light leading-[1.08] tracking-[-0.015em] md:text-5xl lg:mt-7 lg:max-w-[24ch] lg:text-[clamp(36px,2.8vw,50px)] lg:leading-[1.12]"
              >
                <Words text="Et lite team med stor lidenskap for å lage nettsider som faktisk skaper resultater." />
              </h2>
              <div data-reveal style={delay(500)} className="mt-9 lg:mt-10">
                <a
                  href="#kontakt"
                  className="inline-flex items-center rounded-full border border-ink-foreground/30 px-7 py-3.5 text-base font-normal text-ink-foreground transition-colors hover:border-ink-foreground/60"
                >
                  Kontakt oss
                </a>
              </div>
            </div>
          </section>

          {/* Cases */}
          <section id="kundecaser" className="relative pb-14 pt-12 lg:pb-28 lg:pt-20">
            <span
              aria-hidden
              data-reveal="line"
              className="absolute inset-x-0 top-0 h-px origin-left bg-ink-foreground/15"
            />
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <h2
                data-reveal="words"
                className="text-balance font-heading text-4xl font-normal leading-[1.06] tracking-[-0.015em] md:text-5xl lg:text-[clamp(34px,2.5vw,44px)]"
              >
                <Words text="Noen av våre leveranser" />
              </h2>
              <a
                href="/referanser"
                className="group inline-flex w-fit items-center gap-1.5 rounded-full border border-ink-foreground/30 px-5 py-2.5 text-sm font-normal text-ink-foreground transition-colors hover:border-ink-foreground/60"
              >
                Se flere prosjekter
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </div>

            <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
              {projects.map((project, i) => {
                const content = (
                  <>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-ink-foreground/10 lg:aspect-auto lg:h-[clamp(260px,22vw,350px)] lg:rounded-[24px]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${project.position ?? ""}`}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 58vw"
                      />
                      {project.logo && (
                        <div className="absolute bottom-3 left-3 flex size-10 items-center justify-center overflow-hidden bg-card">
                          <Image
                            src={project.logo}
                            alt={`${project.kicker} logo`}
                            width={28}
                            height={28}
                            className="size-10 object-contain"
                          />
                        </div>
                      )}
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-6 lg:mt-6">
                      <div>
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
                          {project.kicker}
                        </span>
                        <h3 className="mt-2.5 max-w-[30ch] font-heading text-xl font-normal leading-snug text-ink-foreground lg:text-[clamp(20px,1.25vw,24px)]">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="mt-1 size-6 shrink-0 text-ink-foreground/60 transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-brand" />
                    </div>
                  </>
                )
                const className = `group block ${project.span}`
                return project.external ? (
                  <a
                    key={project.title}
                    data-reveal
                    style={delay((i % 2) * 120)}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={project.title}
                    data-reveal
                    style={delay((i % 2) * 120)}
                    href={project.href}
                    className={className}
                  >
                    {content}
                  </Link>
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
