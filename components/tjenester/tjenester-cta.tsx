import { ArrowUpRight } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"

/** Closing band: question on the left, the two ways to reach us on the right.
    The heading, text and button can be swapped per page; the defaults are
    the general contact version. */
export function TjenesterCta({
  title = "Klar for å komme i gang?",
  text = "Send oss en melding, så svarer vi i løpet av dagen. Uforpliktende, selvfølgelig.",
  buttonLabel = "Send oss en melding",
  buttonHref = "/kontakt",
}: {
  title?: string
  text?: string
  buttonLabel?: string
  buttonHref?: string
}) {
  return (
    <div className="home-band bg-card pb-7 lg:pb-10">
      <section className="home-wrap grid items-end gap-x-10 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <h2
            data-reveal="words"
            className="text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-foreground lg:text-[clamp(34px,2.5vw,44px)]"
          >
            <Words text={title} />
          </h2>
          <p
            data-reveal
            style={delay(150)}
            className="mt-4 max-w-[460px] text-pretty text-lg leading-relaxed text-foreground/70"
          >
            {text}
          </p>
        </div>

        {/* Bare phone number: keep it out of search snippets. */}
        <div
          data-nosnippet
          data-reveal
          style={delay(250)}
          className="flex flex-wrap items-center gap-6 lg:col-span-5 lg:justify-end lg:pb-1"
        >
          <a
            href={buttonHref}
            className="inline-flex items-center rounded-full bg-brand px-[30px] py-4 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
          >
            {buttonLabel}
          </a>
          <a
            href="tel:+4797675848"
            className="inline-flex items-center gap-2 text-base font-medium text-brand transition-[gap] duration-200 hover:gap-3.5"
          >
            97 67 58 48
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </section>
    </div>
  )
}
