import Image from "next/image"
import { ArrowRight, Star } from "lucide-react"

/** Full-width office photo with a customer quote aligned to the container. */
export function TjenesterPhoto() {
  return (
    <div className="home-band h-[clamp(300px,60vw,460px)] overflow-hidden bg-ink lg:h-[clamp(480px,40vw,640px)]">
      <Image
        src="/Felles5.webp"
        alt="Lyst kontorbygg med trapp og sittegrupper"
        fill
        sizes="100vw"
        className="scroll-zoom object-cover"
      />

      <div className="home-wrap absolute inset-x-0 bottom-16 hidden md:block lg:bottom-20">
        <div className="ml-auto max-w-[460px] rounded-[20px] bg-background p-7">
          <div className="mb-4 flex gap-[3px]" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-[18px] fill-brand text-brand" />
            ))}
          </div>
          <blockquote className="mb-[18px] font-heading text-[18px] font-medium leading-[1.4] text-foreground">
            «Vi er utrolig fornøyd med Reboot! Flere av hjemmesidene våre, blant annet
            Nannestad idrettslag og Romerikes Råeste, har fått et skikkelig oppløft.
            Kjempe fint og bra samarbeid!»
          </blockquote>
          <div className="flex items-center justify-between gap-4 border-t border-border pt-[18px]">
            <div>
              <p className="text-[14.5px] font-bold text-foreground">Ninette Olsen</p>
              <p className="mt-0.5 text-[13px] text-foreground/70">Nannestad IL</p>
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
  )
}
