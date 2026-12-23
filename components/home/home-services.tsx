import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"
import { HomeLogos } from "@/components/home/home-logos"

const services = [
  {
    number: "01",
    title: "Ny nettside / redesign",
    label: "Hjemmeside & webdesign",
    href: "/tjenester/skreddersydd-nettside",
    image: "/meny/ny-nettside.webp",
  },
  {
    number: "02",
    title: "SEO og AI-søk",
    label: "Synlighet & vekst",
    href: "/tjenester/seo-og-ai-svar",
    image: "/meny/seo-geo.webp",
  },
  {
    number: "03",
    title: "AI-rådgivning",
    label: "AI-hjelp",
    href: "/tjenester/ai-radgivning",
    image: "/meny/ai-radgivning.webp",
  },
]

/** First band after the hero photo (it slides up over the photo): the logo
    marquee, then a twelve-column section: label in the left quarter, statement and the three
    services in the remaining three quarters. Each row is a full-width link
    with large type; on hover a small photo appears in the empty left quarter. */
export function HomeServices() {
  return (
    <>
    <div className="home-band bg-background">
      <HomeLogos />
    </div>
    <div className="relative border-t border-foreground/10 bg-background pb-7 lg:pb-10">
    <section id="tjenester" className="home-wrap py-16 lg:py-24">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12">
        <p
          data-reveal
          className="font-heading text-sm font-medium uppercase tracking-[0.18em] text-brand lg:col-span-3 lg:pt-3"
        >
          Vår ekspertise
        </p>
        <div className="lg:col-span-9">
          <h2
            data-reveal="words"
            className="max-w-[20ch] text-balance font-heading text-4xl font-normal leading-[1.04] tracking-[-0.02em] text-foreground md:text-5xl lg:text-[clamp(34px,2.5vw,44px)]"
          >
            <Words text="Vi leverer moderne nettsider for bedrifter" />
          </h2>
          <p
            data-reveal
            style={delay(200)}
            className="mt-6 max-w-[620px] text-pretty text-lg leading-relaxed text-foreground/80 lg:mt-9 2xl:text-xl 2xl:leading-relaxed"
          >
            Vi designer og utvikler nettsider og webbaserte løsninger, spesialisert på WordPress, Shopify og skreddersydd kode, for bedrifter i alle størrelser.
          </p>
        </div>
      </div>

      <div className="relative mt-12 flex flex-col lg:mt-20">
        {services.map((item, i) => (
          <Link
            key={item.number}
            href={item.href}
            className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-5 sm:gap-x-8 sm:py-8 lg:grid-cols-12 lg:gap-x-10 lg:py-7"
          >
            <span
              aria-hidden
              data-reveal="line"
              style={delay(i * 120)}
              className="absolute inset-x-0 top-0 h-px origin-left bg-border"
            />

            <span className="font-mono text-xs font-bold text-brand sm:text-sm lg:col-span-3">
              {item.number}
            </span>

            {/* Hover photo in the otherwise empty left quarter (desktop). */}
            <span
              aria-hidden
              className="pointer-events-none absolute left-[4.5rem] top-1/2 z-10 hidden aspect-[512/300] w-[clamp(160px,12vw,230px)] -translate-y-1/2 scale-95 overflow-hidden rounded-[14px] opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 lg:block"
            >
              <Image src={item.image} alt="" width={512} height={300} className="size-full object-cover" />
            </span>

            <span
              data-reveal
              style={delay(i * 120 + 100)}
              className="font-heading text-lg font-normal leading-[1.1] tracking-[-0.015em] text-foreground sm:text-[34px] lg:col-span-6 lg:text-[clamp(26px,1.9vw,32px)]"
            >
              <span className="inline-block transition-[color,transform] duration-300 group-hover:text-brand lg:group-hover:translate-x-3">
                {item.title}
              </span>
            </span>

            <span className="hidden font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground lg:col-span-2 lg:block">
              {item.label}
            </span>

            <span className="flex justify-end lg:col-span-1">
              <span className="flex size-6 items-center justify-center text-brand transition-colors duration-300 sm:size-10 sm:rounded-full sm:bg-secondary sm:text-foreground sm:group-hover:bg-brand sm:group-hover:text-brand-foreground lg:size-12">
                <ArrowUpRight className="size-full stroke-1 transition-transform duration-300 group-hover:rotate-45 sm:size-[18px] sm:stroke-2 lg:size-5" />
              </span>
            </span>
          </Link>
        ))}
        <span
          aria-hidden
          data-reveal="line"
          style={delay(360)}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-border"
        />
      </div>
    </section>
    </div>
    </>
  )
}
