import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { delay } from "@/components/reveal-text"

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Reboot+Norge+AS%2C+Sandakerveien+138%2C+0484+Oslo"

/** Full-width cream band with two equal halves: the contact form, and the
    photo of the office building with the address on a small card. From
    desktop up the photo fills its half and the card lies in its lower left
    corner; below that the address follows under the photo. */
export function KontaktFormBand() {
  return (
    <div className="home-band bg-card pb-7 lg:pb-10">
      <section
        id="kontakt"
        className="home-wrap grid scroll-mt-28 gap-5 py-10 lg:grid-cols-2 lg:gap-6 lg:py-20"
      >
        <div data-reveal className="[&>form]:h-full [&>form]:bg-background">
          <ContactForm />
        </div>

        <div
          data-reveal
          style={delay(120)}
          className="relative overflow-hidden rounded-[var(--radius)] bg-background"
        >
          <div className="relative aspect-[4/3] lg:absolute lg:inset-0 lg:aspect-auto">
            <Image
              src="/Felles5.webp"
              alt="Lyst kontorbygg med trapp og sittegrupper"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="relative p-7 text-foreground lg:absolute lg:bottom-5 lg:left-5 lg:rounded-[20px] lg:bg-background lg:px-7 lg:py-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">Adresse</p>
            <address className="mt-3 text-[17px] not-italic leading-[1.55] text-foreground">
              Reboot Norge AS <br />
              <i>Business Village Nydalen</i> <br />
              Sandakerveien 138 <br />
              0484 Oslo
            </address>
            <p className="mt-2 text-sm text-foreground/60">Org.nr. 929 57 8139</p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 whitespace-nowrap text-[15px] font-medium text-brand transition-[gap] duration-200 hover:gap-3.5"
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
