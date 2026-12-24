import Image from "next/image"
import { Check } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"

const features = [
  "Komplett nettside",
  "Webdesign & webutvikling",
  "Responsivt på alle enheter",
  "Redigeringstilgang",
  "Brandguide, fargepalett, typografi",
]

/** Full-width dark band for the new-site offer: the pitch on top, then the
    photo beside a light card that carries the price and what it includes. */
export function PriserNewSite() {
  return (
    <div className="home-band bg-ink pb-7 text-ink-foreground max-lg:overflow-hidden lg:pb-10">
      <section className="home-wrap py-16 max-lg:flex max-lg:flex-col lg:py-24">
        <div className="grid items-end gap-x-10 gap-y-6 max-lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
              Ny nettside
            </span>
            <h2
              data-reveal="words"
              className="mt-4 text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] lg:max-w-[20ch] lg:text-[clamp(34px,2.5vw,44px)]"
            >
              <Words text="Har du en hjemmeside som trenger nytt design?" />
            </h2>
          </div>
          <p
            data-reveal
            style={delay(150)}
            className="text-[16.5px] leading-[1.65] text-ink-foreground/75 lg:col-span-5 lg:pb-1"
          >
            Vi gir ditt nettsted et nytt liv ved å fornye den helt fra kildekoden i
            bunn til den visuelle presentasjonen på nettsiden. Ved å kombinere
            estetiske forbedringer og tekniske oppdateringer holder nettsiden din
            seg responsiv, moderne og profesjonell.
          </p>
        </div>

        <div className="mt-12 grid gap-5 max-lg:contents lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <div
            data-reveal
            className="band-bleed relative aspect-[4/3] overflow-hidden rounded-[22px] max-lg:order-first max-lg:-mt-16 sm:max-lg:aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[480px] lg:rounded-[28px]"
          >
            <Image
              src="/nettside-priser-laptop.webp"
              alt="Utvikler som jobber med kode på en bærbar datamaskin"
              fill
              className="scroll-zoom object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>

          <div
            data-reveal
            style={delay(120)}
            className="flex flex-col rounded-[22px] bg-background p-7 text-foreground max-lg:mt-10 sm:p-9 lg:col-span-5 lg:rounded-[28px] lg:p-11"
          >
            <p className="font-heading text-[52px] font-normal leading-none tracking-[-0.02em] lg:text-[clamp(52px,4vw,68px)]">
              29 900,-
            </p>

            <ul className="mt-8 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="size-[17px] shrink-0 text-brand" strokeWidth={2.5} />
                  <span className="text-[15.5px] text-foreground/85">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="/kontakt"
              className="mt-9 inline-flex items-center self-start rounded-full bg-brand px-7 py-3.5 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
            >
              Kontakt oss
            </a>

            {/* A separate, smaller offer: 990 here is the whole package (site
                and drift), not the Standard support plan further down. */}
            <p className="mt-9 border-t border-border pt-5 text-[14.5px] leading-[1.6] text-foreground/70 lg:mt-auto">
              Nystartet bedrift? Med{" "}
              <a href="/startpakke/" className="text-brand underline-offset-4 hover:underline">
                startpakken
              </a>{" "}
              får dere en mindre nettside på inntil 5 sider for 990&nbsp;kr per måned eks. mva,
              uten oppstartskostnad. Prisen dekker både nettsiden og driften.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
