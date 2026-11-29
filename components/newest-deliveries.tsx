"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

type Delivery = {
  name: string
  released: string
  url: string
  domain: string
  image: string
  /** Slug under /ny-nettside/ when the client has a case page; the laptop links there instead of to the site. */
  caseSlug?: string
}

// Newest first. Screenshots are the same 5:3 captures used on /referanser.
const deliveries: Delivery[] = [
  {
    name: "Mad Goats",
    released: "November 2026",
    url: "https://madgoats.no/",
    domain: "madgoats.no",
    image: "/referanser/madgoats.webp",
    caseSlug: "mad-goats",
  },
  {
    name: "Frysja 33",
    released: "November 2026",
    url: "https://frysja33.no/",
    domain: "frysja33.no",
    image: "/referanser/frysja-33.webp",
  },
  {
    name: "Kaffehuset",
    released: "Oktober 2026",
    url: "https://www.kaffehusetas.no/",
    domain: "kaffehusetas.no",
    image: "/referanser/kaffehuset.webp",
    caseSlug: "kaffehuset",
  },
]

export function NewestDeliveries() {
  const [active, setActive] = useState(0)
  const current = deliveries[active]
  const laptopHref = current.caseSlug ? `/ny-nettside/${current.caseSlug}/` : current.url

  return (
    <section id="nyeste-leveranser" className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 rounded-[var(--radius)] bg-ink px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14 lg:p-12">
          <div className="flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-foreground/70">
                Høst/vinter 2026
              </p>
              <h2 className="text-balance font-heading text-3xl font-light leading-[1.12] text-ink-foreground md:text-[34px]">
                Våre 3 nyeste
                <br />
                leveranser
              </h2>
            </div>

            <ul className="flex flex-col border-b border-ink-foreground/25">
              {deliveries.map((d, i) => {
                const isActive = i === active
                return (
                  <li key={d.name} className="border-t border-ink-foreground/25">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-pressed={isActive}
                      className={`flex w-full items-center gap-5 py-5 text-left transition-colors ${
                        isActive ? "text-ink-foreground" : "text-ink-foreground/70"
                      }`}
                    >
                      <span className="font-mono text-xs tracking-[0.14em] text-ink-foreground/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex flex-1 flex-col gap-1">
                        <span className="font-heading text-2xl leading-[1.15]">{d.name}</span>
                        <span className="text-[15px] leading-snug text-ink-foreground/70">
                          {d.released}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className={`size-3 shrink-0 rounded-full border border-ink-foreground transition-colors ${
                          isActive ? "bg-brand" : "bg-transparent"
                        }`}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            {/* Laptop drawn in CSS: outlined screen with the screenshot inside, base below. */}
            <a
              href={laptopHref}
              {...(current.caseSlug ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              aria-label={current.caseSlug ? `Se kundecase for ${current.name}` : `Besøk ${current.domain}`}
              className="group block px-[8%]"
            >
              <div className="rounded-t-[16px] border-[1.5px] border-ink-foreground/60 p-3 pb-3.5 transition-colors group-hover:border-ink-foreground">
                <div className="relative aspect-[5/3] overflow-hidden rounded-[8px_8px_2px_2px]">
                  {deliveries.map((d, i) => (
                    <Image
                      key={d.name}
                      src={d.image}
                      alt={`Forsiden til ${d.domain}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={`object-cover object-top transition-opacity duration-300 ${
                        i === active ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden={i !== active}
                    />
                  ))}
                </div>
              </div>
              <div
                aria-hidden
                className="relative -mx-[8%] h-4 rounded-b-[16px] rounded-t-[3px] border-[1.5px] border-ink-foreground/60"
              >
                <span className="absolute left-1/2 top-0 h-[5px] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-ink-foreground/60" />
              </div>
            </a>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-[15px] text-ink-foreground transition-colors hover:text-ink-foreground/70"
              >
                {current.domain}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a
                href={current.caseSlug ? `/ny-nettside/${current.caseSlug}/` : "/referanser"}
                className="inline-flex min-h-11 items-center text-[15px] text-ink-foreground transition-colors hover:text-ink-foreground/70"
              >
                {current.caseSlug ? "Les om prosjektet" : "Se flere referanser"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
