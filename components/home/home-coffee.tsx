import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"

/** Full-width photo of the office with the invitation centred on top of it. */
export function HomeCoffee() {
  return (
    <section
      id="eventer"
      className="home-band flex min-h-[460px] items-center overflow-hidden bg-ink pb-7 text-ink-foreground lg:min-h-[min(600px,70vh)] lg:pb-10"
    >
      <Image
        src="/Felles5.webp"
        alt="Lyst kontorbygg med trapp og sittegrupper"
        fill
        sizes="100vw"
        className="scroll-zoom object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-ink/50" />

      <div className="home-wrap relative flex flex-col items-center py-20 text-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 40 44"
          className="h-11 w-10 text-brand"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g className="steam">
            <path d="M15 11 C12 8, 18 6, 15 3" strokeWidth="1.75" />
            <path d="M23 11 C20 8, 26 6, 23 3" strokeWidth="1.75" />
          </g>
          <path
            d="M9 19 H29 V20 C29 22, 24 23, 19 23 C14 23, 9 22, 9 20 Z"
            fill="currentColor"
            fillOpacity="0.25"
            stroke="none"
          />
          <path d="M9 20 C9 22, 14 23, 19 23 C24 23, 29 22, 29 20" strokeWidth="1.5" />
          <path d="M7 17 H31 V27 C31 32, 27 35, 22 35 H16 C11 35, 7 32, 7 27 Z" />
          <path d="M31 20 H34 C37 20, 37 27, 34 27 H31" />
          <path d="M5 40 H33" />
        </svg>
        <h2
          data-reveal="words"
          className="mt-6 text-balance font-heading text-4xl font-normal leading-[1.06] tracking-[-0.02em] md:text-5xl lg:text-[clamp(36px,2.8vw,48px)]"
        >
          <Words text="Sving innom for en kaffe" />
        </h2>
        <p
          data-reveal
          style={delay(200)}
          className="mt-6 max-w-[500px] text-pretty text-lg leading-relaxed text-ink-foreground/85"
        >
          Kom gjerne innom våre lokaler i Nydalen for en uforpliktende prat, uansett om du har et konkret prosjekt eller bare en idé.
        </p>
        {/* Same bare phone number as the other CTAs: keep it out of snippets. */}
        <div
          data-nosnippet
          data-reveal
          style={delay(300)}
          className="mt-9 flex flex-wrap items-center justify-center gap-6"
        >
          <a
            href="#kontakt"
            className="inline-flex items-center rounded-full bg-brand px-7 py-3.5 text-base font-normal text-white transition-opacity hover:opacity-85"
          >
            Send melding
          </a>
          <a
            href="tel:+4797675848"
            className="inline-flex items-center gap-2 text-base font-medium text-ink-foreground transition-[gap] duration-200 hover:gap-3.5"
          >
            97 67 58 48
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
