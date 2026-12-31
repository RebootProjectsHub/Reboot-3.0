import { ArrowUpRight } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"

const linkClass =
  "group inline-flex items-center gap-2.5 font-heading text-[22px] leading-tight tracking-[-0.01em] text-foreground transition-colors duration-200 hover:text-brand lg:text-[clamp(22px,1.7vw,26px)]"
const arrowClass =
  "size-5 text-brand transition-transform duration-300 group-hover:rotate-45"

/** Label, heading and intro on the left like the other pages; the two direct
    ways to reach us sit in the right corner, level with the intro. */
export function KontaktHero() {
  return (
    <section className="home-wrap grid gap-y-9 pb-16 pt-10 lg:grid-cols-12 lg:items-end lg:gap-x-10 lg:pb-28 lg:pt-16">
      <div className="lg:col-span-8">
        <span
          style={delay(0)}
          className="hero-fade inline-flex items-center rounded-full bg-secondary px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground"
        >
          Kontakt oss
        </span>
        <h1 className="hero-words mt-6 font-heading text-[clamp(40px,8vw,56px)] font-normal leading-[1.02] tracking-[-0.02em] text-foreground lg:mt-7 lg:text-[clamp(52px,3.9vw,68px)]">
          <Words text="Vi hører gjerne fra deg" />
        </h1>
        <p
          style={delay(350)}
          className="hero-fade mt-5 max-w-[640px] text-pretty text-[19px] leading-[1.55] text-foreground/70 lg:mt-6 lg:text-xl lg:leading-[1.55]"
        >
          Enten du har et konkret prosjekt eller bare en idé, send oss en melding så
          svarer vi i løpet av dagen. Uforpliktende, selvfølgelig.
        </p>
      </div>

      <div
        style={delay(500)}
        className="hero-fade flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:pb-1.5"
      >
        <a href="mailto:hallo@reboot.no" className={linkClass}>
          hallo@reboot.no
          <ArrowUpRight className={arrowClass} aria-hidden />
        </a>
        <a href="tel:+4797675848" className={linkClass}>
          97 67 58 48
          <ArrowUpRight className={arrowClass} aria-hidden />
        </a>
      </div>
    </section>
  )
}
