import Image from "next/image"
import { Words, delay } from "@/components/reveal-text"

/** Full-width dark band pointing on to the SEO prices. */
export function PriserVisibility() {
  return (
    <div className="home-band bg-ink pb-7 text-ink-foreground max-lg:overflow-hidden lg:pb-10">
      <section className="home-wrap grid items-center gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
            SEO / AI-svar
          </span>
          <h2
            data-reveal="words"
            className="mt-4 text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] lg:text-[clamp(34px,2.5vw,44px)]"
          >
            <Words text="Synlighet og vekst" />
          </h2>
          <p
            data-reveal
            style={delay(150)}
            className="mt-5 max-w-[52ch] text-pretty text-lg leading-[1.6] text-ink-foreground/75"
          >
            Kundene deres søker ikke bare på Google lenger. Vi hjelper dere å bli
            synlige der de faktisk leter, enten det er i søkeresultatene eller i
            svar fra ChatGPT, Claude og Gemini.
          </p>
          <a
            data-reveal
            style={delay(250)}
            href="/tjenester/seo-og-ai-svar#priser"
            className="mt-8 inline-flex items-center rounded-full bg-brand px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
          >
            Se SEO-priser
          </a>
        </div>

        <div
          data-reveal
          style={delay(120)}
          className="band-bleed relative aspect-[16/11] overflow-hidden rounded-[22px] max-lg:order-first max-lg:-mt-16 lg:col-span-5 lg:col-start-8 lg:rounded-[28px]"
        >
          <Image
            src="/meny/seo-geo.webp"
            alt=""
            fill
            className="scroll-zoom object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      </section>
    </div>
  )
}
