import { ArrowUpRight, Star } from "lucide-react"
import { TestimonialsSlider } from "@/components/testimonials-slider"

export const testimonials = [
  {
    quote:
      "Vi er veldig fornøyde med vår nye nettside og partner for drift og vedlikehold. Profesjonaliteten og oppfølgingen anbefales på det varmeste!",
    name: "Kristine Jørstad Bock",
    role: "OBOS",
  },
  {
    quote:
      "Takk for utmerket arbeid. Reboot har vært gjennomgående positive og løsningsorienterte!",
    name: "Per Øystein Feet",
    role: "Global Operations & Infrastructure, Höegh Evi",
  },
  {
    quote:
      "Det er supert å samarbeide med Reboot – de er løsningsorienterte og utrolig kjapt på ballen.",
    name: "Sara Skarabot Pedersen",
    role: "Ansvarlig redaktør, Runner's World",
  },
  {
    quote:
      "Vi er utrolig fornøyd med Reboot! Flere av hjemmesidene våre, blant annet Nannestad idrettslag og Romerikes Råeste, har fått et skikkelig oppløft. Kjempe fint og bra samarbeid!",
    name: "Ninette Olsen",
    role: "Nannestad IL",
  },
  {
    quote:
      "Reboot har vore ansvarleg for våre nettsider sidan starten, og det samarbeidet kjem absolutt til å halde fram. Profesjonell gjeng som leverer raskt, samt er ein trygg og hyggeleg samarbeidspartnar.",
    name: "Stig Bruksås",
    role: "Magasin Romsdal",
  },
  {
    quote:
      "De redesignet både nettbutikk og blogg og migrerte alt til ny CMS-løsning. Vi følte vi fikk veldig mye igjen for investeringen. Kan anbefales!",
    name: "Julian Opedal",
    role: "SMRT AS",
  },
]

export function Testimonials() {
  return (
    <section id="omtaler" className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="relative mx-auto max-w-[1280px]">
        <span
          aria-hidden
          className="absolute -top-7 right-[6%] hidden text-[30px] font-bold leading-none text-brand/20 md:block"
        >
          ✺
        </span>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl text-balance font-heading text-4xl font-normal leading-[1.1] text-foreground md:text-5xl">
            Dette sier kundene våre
          </h2>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-brand text-brand" />
              ))}
            </div>
            <a
              href="https://www.google.com/maps/place/Reboot/@59.9518411,10.764818,17z/data=!4m16!1m9!3m8!1s0x46416fc89415ba1d:0xecc903e104a3ec0c!2sReboot!8m2!3d59.9518411!4d10.7673929!9m1!1b1!16s%2Fg%2F11tfnf4p8w!3m5!1s0x46416fc89415ba1d:0xecc903e104a3ec0c!8m2!3d59.9518411!4d10.7673929!16s%2Fg%2F11tfnf4p8w?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              5,0 på Google
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>

        <TestimonialsSlider testimonials={testimonials} />

        <div className="hidden sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-[var(--radius)] border border-border bg-card p-7"
            >
              <div className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-brand text-brand" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
