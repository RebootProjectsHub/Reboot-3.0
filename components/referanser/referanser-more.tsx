"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { references } from "@/cases/references"
import { Words } from "@/components/reveal-text"

/** References without a case page: they link out to the client's own site. */
const projects = references
  .filter((ref) => !ref.caseSlug && ref.url)
  .map((ref) => ({
    name: ref.name,
    url: ref.url!,
    domain: ref.urlLabel ?? new URL(ref.url!).hostname.replace(/^www\./, ""),
    image: ref.poster ?? ref.image ?? "/placeholder.jpg",
  }))

/** The row holds the projects three times over. The page shows the middle
    copy; the two others are only there so the row can loop. */
const COPIES = [0, 1, 2]

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

const buttonClass =
  "inline-flex size-12 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white"

/** One row of large screenshots running across the whole window, scrolled
    sideways by swipe, trackpad or the two arrows. The row loops: the first
    project lines up with the heading, with the last one showing to its left
    where the window is wider than the content. */
export function ReferanserMore() {
  const rail = useRef<HTMLUListElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  /** Width of one full copy of the projects. */
  function copyWidth(el: HTMLUListElement) {
    const items = el.children
    return (
      (items[projects.length] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft
    )
  }

  // Start on the middle copy, with its first card under the heading.
  useIsomorphicLayoutEffect(() => {
    const el = rail.current
    if (!el || !heading.current) return
    const inset = heading.current.getBoundingClientRect().left - el.getBoundingClientRect().left
    el.scrollLeft = copyWidth(el) - inset
  }, [])

  // Once scrolling has come to rest outside the middle copy, jump one copy
  // width back or forward. Every copy looks the same, so nothing moves on
  // screen and the row never runs out in either direction.
  useEffect(() => {
    const el = rail.current
    if (!el) return
    let timer: number | undefined
    function settle() {
      if (!el) return
      const width = copyWidth(el)
      if (el.scrollLeft < width * 0.5) el.scrollLeft += width
      else if (el.scrollLeft >= width * 1.5) el.scrollLeft -= width
    }
    function onScroll() {
      window.clearTimeout(timer)
      timer = window.setTimeout(settle, 140)
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      el.removeEventListener("scroll", onScroll)
    }
  }, [])

  function step(direction: number) {
    const el = rail.current
    if (!el) return
    const first = el.children[0] as HTMLElement
    const second = el.children[1] as HTMLElement
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft) * 2,
      behavior: reduced ? "auto" : "smooth",
    })
  }

  return (
    <div className="home-band overflow-hidden bg-background pb-7 lg:pb-10">
      <section className="py-16 lg:py-28">
        <div className="home-wrap flex items-end justify-between gap-6">
          <h2
            ref={heading}
            data-reveal="words"
            className="text-balance font-heading text-[30px] font-normal leading-[1.1] tracking-[-0.015em] text-foreground sm:text-4xl sm:leading-[1.06] lg:text-[clamp(34px,2.5vw,44px)]"
          >
            <Words text="Flere nettsider vi har levert" />
          </h2>
          <div className="hidden gap-2.5 sm:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Forrige prosjekter"
              className={buttonClass}
            >
              <ArrowLeft className="size-[18px]" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Neste prosjekter"
              className={buttonClass}
            >
              <ArrowRight className="size-[18px]" aria-hidden />
            </button>
          </div>
        </div>

        {/* The scroll padding matches .home-wrap, so cards snap into line
            with the heading. */}
        <ul
          ref={rail}
          data-reveal
          className="relative mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto [scrollbar-width:none] sm:scroll-px-6 lg:mt-14 lg:scroll-px-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))] lg:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {COPIES.map((copy) =>
            projects.map((project) => {
              const real = copy === 1
              const Name = real ? "h3" : "span"
              return (
                <li
                  key={`${copy}-${project.url}`}
                  aria-hidden={real ? undefined : true}
                  className="w-[78vw] shrink-0 snap-start sm:w-[420px] lg:w-[clamp(440px,36vw,540px)]"
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={real ? undefined : -1}
                    className="group block"
                  >
                    <span className="relative block aspect-[5/3] overflow-hidden rounded-[16px] border border-border bg-card lg:rounded-[22px]">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 78vw, 540px"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="mt-5 flex items-start justify-between gap-4">
                      <span className="min-w-0">
                        <Name className="block font-heading text-[21px] font-normal leading-[1.2] tracking-[-0.01em] text-foreground lg:text-[clamp(22px,1.6vw,26px)]">
                          {project.name}
                        </Name>
                        <span className="mt-1.5 block truncate font-mono text-[11px] uppercase tracking-[0.1em] text-foreground/70">
                          {project.domain}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-1 size-6 shrink-0 text-foreground/40 transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-brand"
                      />
                    </span>
                  </a>
                </li>
              )
            }),
          )}
        </ul>
      </section>
    </div>
  )
}
