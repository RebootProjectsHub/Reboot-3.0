import { Words, delay } from "@/components/reveal-text"

/** One left-aligned stack: label, heading, intro directly under it. */
export function KontaktHero() {
  return (
    <section className="home-wrap pb-16 pt-10 lg:pb-32 lg:pt-16">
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
    </section>
  )
}
