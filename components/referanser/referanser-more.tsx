"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { references } from "@/cases/references"
import { Words, delay } from "@/components/reveal-text"

/** References without a case page: they link out to the client's own site. */
const projects = references
  .filter((ref) => !ref.caseSlug && ref.url)
  .map((ref) => ({
    name: ref.name,
    url: ref.url!,
    domain: ref.urlLabel ?? new URL(ref.url!).hostname.replace(/^www\./, ""),
    image: ref.poster ?? ref.image ?? "/placeholder.jpg",
  }))

/** From desktop up: the projects as a plain list on the right and one large
    screenshot on the left that follows the page and swaps to the project
    under the pointer (or with keyboard focus). On smaller screens each row
    carries its own small screenshot. */
export function ReferanserMore() {
  const [active, setActive] = useState(0)
  // Screenshots are only fetched once their row has been pointed at.
  const [seen, setSeen] = useState<number[]>([0])

  function show(i: number) {
    setActive(i)
    setSeen((s) => (s.includes(i) ? s : [...s, i]))
  }

  return (
    <div className="home-band bg-background pb-7 lg:pb-10">
      <section className="home-wrap py-16 lg:py-28">
        <h2
          data-reveal="words"
          className="font-heading text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-foreground lg:text-[clamp(34px,2.5vw,44px)]"
        >
          <Words text="Flere prosjekter" />
        </h2>

        <div className="mt-8 lg:mt-14 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-10">
          <div aria-hidden className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
            <div
              data-reveal
              className="relative aspect-[5/3] overflow-hidden rounded-[24px] border border-border bg-card"
            >
              {projects.map(
                (project, i) =>
                  seen.includes(i) && (
                    <Image
                      key={project.url}
                      src={project.image}
                      alt=""
                      fill
                      loading="eager"
                      sizes="(max-width: 1440px) 58vw, 800px"
                      className={`object-cover object-top transition-opacity duration-500 ease-out ${
                        i === active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ),
              )}
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-foreground/70">
              {projects[active].domain}
            </p>
          </div>

          <ul className="border-b border-foreground/15 lg:col-span-5 lg:ml-6">
            {projects.map((project, i) => {
              const open = i === active
              return (
                <li key={project.url} className="border-t border-foreground/15">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-reveal
                    style={delay((i % 4) * 60)}
                    onMouseEnter={() => show(i)}
                    onFocus={() => show(i)}
                    className="group grid grid-cols-[96px_1fr_auto] items-center gap-x-4 py-4 sm:grid-cols-[160px_1fr_auto] sm:gap-x-7 sm:py-5 lg:grid-cols-[1fr_auto] lg:gap-x-6 lg:py-[22px]"
                  >
                    <span className="relative block aspect-[5/3] overflow-hidden rounded-[10px] border border-border bg-card lg:hidden">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="160px"
                        className="object-cover object-top"
                      />
                    </span>
                    <span
                      className={`block min-w-0 transition-opacity duration-300 ${
                        open ? "lg:opacity-100" : "lg:opacity-55"
                      }`}
                    >
                      <h3 className="font-heading text-[19px] font-normal leading-[1.15] tracking-[-0.01em] text-foreground sm:text-[26px] lg:text-[clamp(24px,1.9vw,30px)]">
                        {project.name}
                      </h3>
                      <span className="mt-1.5 block truncate font-mono text-[11px] uppercase tracking-[0.1em] text-foreground/70 lg:hidden">
                        {project.domain}
                      </span>
                    </span>
                    <span
                      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white lg:size-11 ${
                        open
                          ? "bg-foreground/5 text-foreground lg:bg-brand lg:text-white"
                          : "bg-foreground/5 text-foreground"
                      }`}
                    >
                      <ArrowUpRight className="size-4 lg:size-[18px]" aria-hidden />
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </div>
  )
}
