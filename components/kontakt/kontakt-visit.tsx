import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Reboot+Norge+AS%2C+Sandakerveien+138%2C+0484+Oslo"

/** Cream band: photo of the office building on the left, the invitation to
    drop by and the address on the right. */
export function KontaktVisit() {
  return (
    <div className="home-band overflow-hidden bg-card pb-7 lg:pb-10">
      <section className="home-wrap grid items-center gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-28">
        <div data-reveal className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] lg:aspect-[16/10] lg:rounded-[24px]">
            <Image
              src="/Felles5.webp"
              alt="Lyst kontorbygg med trapp og sittegrupper"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="scroll-drift object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <h2
            data-reveal="words"
            className="text-balance font-heading text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-foreground lg:text-[clamp(34px,2.5vw,44px)]"
          >
            <Words text="Sving innom for en kaffe" />
          </h2>
          <p
            data-reveal
            style={delay(150)}
            className="mt-5 text-pretty text-lg leading-relaxed text-foreground/70"
          >
            Kom gjerne innom våre lokaler i Nydalen for en uforpliktende prat, uansett om
            du har et konkret prosjekt eller bare en idé.
          </p>

          <div data-reveal style={delay(250)} className="mt-8 border-t border-foreground/15 pt-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">Adresse</p>
            <address className="mt-3 text-lg not-italic leading-[1.55] text-foreground">
              Reboot Norge AS <br />
              <i>Business Village Nydalen</i> <br />
              Sandakerveien 138 <br />
              0484 Oslo
            </address>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-base font-medium text-brand transition-[gap] duration-200 hover:gap-3.5"
            >
              Vis i Google Maps
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
