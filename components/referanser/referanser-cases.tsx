import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { references } from "@/cases/references"
import { getCase } from "@/cases"
import { Words, delay } from "@/components/reveal-text"

/** Desktop column spans, repeating every five cases: a row of two (7 + 5),
    a row of three, then a row of two the other way round (5 + 7), a row of
    three, and so on. `row` is the card's place in its row, for the reveal
    stagger. */
const layout = [
  { span: "lg:col-span-7", row: 0 },
  { span: "lg:col-span-5", row: 1 },
  { span: "lg:col-span-4", row: 0 },
  { span: "lg:col-span-4", row: 1 },
  { span: "lg:col-span-4", row: 2 },
  { span: "lg:col-span-5", row: 0 },
  { span: "lg:col-span-7", row: 1 },
  { span: "lg:col-span-4", row: 0 },
  { span: "lg:col-span-4", row: 1 },
  { span: "lg:col-span-4", row: 2 },
]

/** Full-width dark band with every reference that has its own case page:
    photo, client name and the case's one-line description. */
export function ReferanserCases() {
  const withCase = references.filter((ref) => ref.caseSlug)

  return (
    <div className="home-band bg-ink pb-7 text-ink-foreground lg:pb-10">
      <section className="home-wrap py-14 lg:py-24">
        <h2
          data-reveal="words"
          className="font-heading text-4xl font-normal leading-[1.06] tracking-[-0.015em] lg:text-[clamp(34px,2.5vw,44px)]"
        >
          <Words text="Kundecaser" />
        </h2>

        <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-16">
          {withCase.map((ref, i) => {
            const { span, row } = layout[i % layout.length]
            const tagline = getCase(ref.caseSlug!)?.tagline
            const mediaClass =
              "size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            return (
              <Link
                key={ref.name}
                href={`/ny-nettside/${ref.caseSlug}`}
                data-reveal
                style={delay(row * 120)}
                className={`group block ${span}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-ink-foreground/10 lg:aspect-auto lg:h-[clamp(250px,21vw,330px)] lg:rounded-[24px]">
                  {ref.video ? (
                    <video
                      src={ref.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className={mediaClass}
                    />
                  ) : (
                    <Image
                      src={ref.image ?? "/placeholder.jpg"}
                      alt=""
                      fill
                      className={mediaClass}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 58vw"
                    />
                  )}
                </div>
                <div className="mt-5 flex items-start justify-between gap-6 lg:mt-6">
                  <div>
                    <h3 className="font-heading text-[22px] font-normal leading-snug text-ink-foreground lg:text-[clamp(22px,1.5vw,26px)]">
                      {ref.name}
                    </h3>
                    {tagline && (
                      <p className="mt-1.5 max-w-[38ch] text-pretty text-[15.5px] leading-[1.5] text-ink-foreground/70">
                        {tagline}
                      </p>
                    )}
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-6 shrink-0 text-ink-foreground/60 transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-brand"
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
