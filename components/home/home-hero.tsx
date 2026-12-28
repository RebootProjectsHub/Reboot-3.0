import Image from "next/image"
import { ArrowRight, Star } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"
import { GOOGLE_REVIEWS_URL } from "@/components/home/links"

/** Thin vertical lines just outside the content container, running the whole
    page across every band and photo. They are what ties the full-width
    backgrounds to the narrower content column. Desktop only. */
export function GuideLines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-[min(calc(100%-2rem),1408px)] -translate-x-1/2 border-x border-[#8f7373]/10 lg:block"
    />
  )
}

/** Text in the container, then the team photo as a full-width stage. On
    desktop the photo pins under the header and the next band slides up over
    it. */
export function HomeHero() {
  return (
    <>
      <section id="top" className="home-wrap pb-14 pt-12 lg:pb-24 lg:pt-[88px]">
        <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span
              style={delay(0)}
              className="hero-fade inline-flex items-center rounded-full bg-secondary px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-foreground"
            >
              Nydalen, Oslo
            </span>
            <h1 className="hero-words mt-6 text-balance font-heading text-[clamp(36px,6vw,52px)] font-normal leading-[1.03] tracking-[-0.02em] text-foreground lg:mt-8 lg:text-[clamp(52px,3.9vw,68px)]">
              <span className="lg:block">
                <Words text="Én partner for alt" />
              </span>
              <span className="lg:block">
                <Words text="innen nettsider" start={4} />
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p
              style={delay(500)}
              className="hero-fade max-w-[420px] text-pretty text-[19px] leading-[1.55] text-foreground/70"
            >
              Moderne nettsider med fokus på synlighet på Google og AI-svar.
            </p>
            <div style={delay(650)} className="hero-fade mt-7 flex items-center gap-4 sm:gap-[26px]">
              <a
                href="/tjenester"
                className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-brand px-[22px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A] sm:px-[30px]"
              >
                Se våre tjenester
              </a>
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="5,0 av 5 stjerner på Google – se anmeldelsene"
                className="group inline-flex min-w-0 items-center gap-3.5 text-left"
              >
                <span className="flex flex-col items-start gap-[3px]">
                  <span aria-hidden className="flex items-center gap-1.5 text-[20px] leading-none text-brand">
                    5.0
                    <span className="relative flex gap-[2px]">
                      <span className="flex gap-[2px]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="size-[16px] fill-brand text-brand" />
                        ))}
                      </span>
                      <span className="star-sweep-overlay absolute inset-0 flex gap-[2px]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="size-[16px] fill-white text-white" />
                        ))}
                      </span>
                    </span>
                  </span>
                  <span className="text-[12px] font-medium leading-[1.2] text-foreground/70 sm:text-[13px]">
                    Se anmeldelsene på Google
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width photo stage. */}
      <div
        style={delay(700)}
        className="hero-fade-in relative overflow-hidden rounded-t-[28px] lg:sticky lg:top-20 lg:h-[min(66vh,660px)] lg:rounded-t-[40px]"
      >
        <Image
          src="/team-band.webp"
          alt="Tre kollegaer i et møte på et kontor"
          width={1966}
          height={1002}
          priority
          className="scroll-zoom aspect-[4/3] size-full object-cover object-[50%_22%] sm:aspect-[16/9] lg:aspect-auto"
        />

        {/* Soft dark wash, strongest at the bottom, so the review box stands out. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_top,rgba(42,12,20,0.5),rgba(42,12,20,0.14)_55%,rgba(42,12,20,0.04))] md:block"
        />

        <div className="home-wrap absolute inset-x-0 bottom-16 hidden md:block lg:bottom-20">
          <div className="hero-float max-w-[420px] rounded-[20px] bg-card p-6">
            <div className="mb-[18px] flex items-center justify-between gap-4">
              <div className="flex gap-[3px]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-[18px] fill-brand text-brand" />
                ))}
              </div>
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[13px] font-medium text-foreground hover:text-brand"
              >
                5.0
              </a>
            </div>
            <blockquote className="mb-[18px] font-heading text-[18px] font-medium leading-[1.35] text-foreground">
              «Vi er veldig fornøyde med vår nye nettside, anbefales på det varmeste!»
            </blockquote>
            <div className="flex items-center justify-between gap-4 border-t border-border pt-[18px]">
              <div>
                <p className="text-[14.5px] font-bold text-foreground">Kristine Jørstad Bock</p>
                <p className="mt-0.5 text-[13px] text-foreground/70">OBOS</p>
              </div>
              <a
                href="/referanser"
                className="inline-flex items-center gap-2 whitespace-nowrap text-[14.5px] font-medium text-brand transition-[gap] duration-200 hover:gap-3.5"
              >
                Se referanser
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
