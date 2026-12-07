"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { CaseStudy } from "@/cases/types"

type GalleryItem = NonNullable<CaseStudy["gallery"]>[number]

function BrowserShot({ shot, domain }: { shot: GalleryItem; domain?: string }) {
  return (
    <div className="overflow-hidden rounded-[12px] bg-ink">
      <div className="flex h-7 items-center gap-2.5 px-3">
        <span aria-hidden className="flex shrink-0 gap-[5px]">
          <span className="size-[7px] rounded-full bg-ink-foreground/35" />
          <span className="size-[7px] rounded-full bg-ink-foreground/35" />
          <span className="size-[7px] rounded-full bg-ink-foreground/35" />
        </span>
        {domain && (
          <span className="truncate font-mono text-[10px] tracking-[0.06em] text-ink-foreground/85">
            {domain}
          </span>
        )}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shot.src} alt={shot.alt} loading="lazy" className="block w-full" />
    </div>
  )
}

/** Screenshots that slide horizontally under the main browser shot, with
 *  arrows and the same progress-bar indicators as the portrait slider. */
function BrowserSlider({ items, domain }: { items: GalleryItem[]; domain?: string }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const update = () => {
      const start = track.scrollLeft <= 4
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
      setAtStart(start)
      setAtEnd(end)
      if (end) {
        setActive(items.length - 1)
        return
      }
      const first = slideRefs.current[0]
      let closest = 0
      let closestDist = Infinity
      slideRefs.current.forEach((slide, i) => {
        if (!slide || !first) return
        const dist = Math.abs(slide.offsetLeft - first.offsetLeft - track.scrollLeft)
        if (dist < closestDist) {
          closestDist = dist
          closest = i
        }
      })
      setActive(closest)
    }
    update()
    track.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      track.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [items.length])

  function goTo(i: number) {
    const track = trackRef.current
    const first = slideRefs.current[0]
    const slide = slideRefs.current[Math.max(0, Math.min(items.length - 1, i))]
    if (!track || !first || !slide) return
    track.scrollTo({ left: slide.offsetLeft - first.offsetLeft, behavior: "smooth" })
  }

  // Arrows move one slide from where the track actually is, so they still
  // work when several slides are visible and the last ones can't snap to start.
  function step(direction: 1 | -1) {
    const track = trackRef.current
    const [a, b] = slideRefs.current
    if (!track || !a) return
    const width = b ? b.offsetLeft - a.offsetLeft : a.offsetWidth
    const max = track.scrollWidth - track.clientWidth
    const current = Math.round(track.scrollLeft / width)
    const target = Math.max(0, Math.min(max, (current + direction) * width))
    track.scrollTo({ left: target, behavior: "smooth" })
  }

  const arrowClass =
    "inline-flex size-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-30"

  return (
    <div>
      <div
        ref={trackRef}
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((shot, i) => (
          <div
            key={shot.src}
            ref={(el) => {
              slideRefs.current[i] = el
            }}
            className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)]"
          >
            <BrowserShot shot={shot} domain={domain} />
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Forrige skjermbilde"
            className={arrowClass}
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <div className="flex items-center gap-[3px]">
            {items.map((shot, i) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Vis skjermbilde ${i + 1}`}
                aria-current={i === active}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${
                  i === active ? "w-8 bg-brand" : "w-4 bg-brand/25"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Neste skjermbilde"
            className={arrowClass}
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}

/** Desktop screenshots in browser windows on a tinted stage, so cream
 *  screenshots don't run into the page background or into each other.
 *  The first one is shown large, the rest in a slider under it. */
function BrowserStage({ items, domain }: { items: GalleryItem[]; domain?: string }) {
  const [main, ...rest] = items
  return (
    <div className="rounded-[26px] bg-[#e3d2bf] p-4 sm:p-8 lg:p-12">
      <BrowserShot shot={main} domain={domain} />
      {rest.length > 0 && (
        <div className="mt-4 sm:mt-6 lg:mt-8">
          <BrowserSlider items={rest} domain={domain} />
        </div>
      )}
    </div>
  )
}

export function CaseGallery({ gallery: allItems, url }: { gallery: GalleryItem[]; url?: string }) {
  const domain = url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "")
  const browserItems = allItems.filter((shot) => shot.browser)
  const gallery = allItems.filter((shot) => !shot.browser)
  const scrollRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const [centerIndex, setCenterIndex] = useState(0)

  // Landscape shots and videos don't fit the slider's fixed-height portrait
  // cards without stretching, so on mobile they're pulled out and shown as
  // normal full-width media above/below it instead.
  const sliderItems = gallery.filter((shot) => shot.portrait)
  const videoItems = gallery.filter((shot) => shot.video)
  const landscapeItems = gallery.filter((shot) => !shot.video && !shot.portrait)

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    let raf = 0
    const handleScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const containerCenter = container.scrollLeft + container.clientWidth / 2
        let closest = 0
        let closestDist = Infinity
        itemRefs.current.forEach((item, i) => {
          if (!item) return
          const itemCenter = item.offsetLeft + item.offsetWidth / 2
          const dist = Math.abs(itemCenter - containerCenter)
          if (dist < closestDist) {
            closestDist = dist
            closest = i
          }
        })
        setCenterIndex(closest)
      })
    }
    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      container.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  function scrollToIndex(i: number) {
    const container = scrollRef.current
    const item = itemRefs.current[i]
    if (!container || !item) return
    container.scrollTo({
      left: item.offsetLeft - (container.clientWidth - item.offsetWidth) / 2,
      behavior: "smooth",
    })
  }

  return (
    <>
      {browserItems.length > 0 && (
        <div className={gallery.length > 0 ? "mb-5 sm:mb-12" : ""}>
          <BrowserStage items={browserItems} domain={domain} />
        </div>
      )}

      {/* Mobile: edge-to-edge scroll-snap slider for portrait shots only.
          Videos are shown above it and landscape shots below it, as normal
          full-width media, instead of being squeezed into the slider. */}
      <div className="sm:hidden">
        {videoItems.length > 0 && (
          <div className="mb-5 flex flex-col gap-5">
            {videoItems.map((shot) => (
              <video
                key={shot.src}
                src={shot.src}
                autoPlay
                loop
                muted
                playsInline
                aria-label={shot.alt}
                className="w-full rounded-[26px] border border-border"
              />
            ))}
          </div>
        )}

        {sliderItems.length > 0 && (
          <>
            <div
              ref={scrollRef}
              className="-mx-4 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {sliderItems.map((shot, i) => (
                <div
                  key={shot.src}
                  ref={(el) => {
                    itemRefs.current[i] = el
                  }}
                  className="shrink-0 snap-center"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="h-[380px] w-auto rounded-[26px] border border-border object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Progress-bar indicators (same motif as the pricing slider, echoing
                the logo's underline). */}
            {sliderItems.length > 1 && (
              <div className="mt-5 flex items-center justify-center gap-[3px]">
                {sliderItems.map((shot, i) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => scrollToIndex(i)}
                    aria-label={`Vis bilde ${i + 1}`}
                    aria-current={i === centerIndex}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${
                      i === centerIndex ? "w-8 bg-brand" : "w-4 bg-brand/25"
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {landscapeItems.length > 0 && (
          <div className={`flex flex-col gap-5 ${sliderItems.length > 0 ? "mt-5" : ""}`}>
            {landscapeItems.map((shot) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="w-full rounded-[26px] border border-border"
              />
            ))}
          </div>
        )}
      </div>

      {/* Desktop/tablet: original wrapped layout, after the browser stage. */}
      <div className="hidden items-stretch justify-center gap-x-5 gap-y-12 sm:flex sm:flex-wrap">
        {gallery.map((shot) =>
          shot.video ? (
            <video
              key={shot.src}
              src={shot.src}
              autoPlay
              loop
              muted
              playsInline
              aria-label={shot.alt}
              className="w-full self-start rounded-[26px] border border-border"
            />
          ) : shot.portrait ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              className="h-[540px] w-auto rounded-[26px] border border-border object-cover"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              className="w-full self-start rounded-[26px] border border-border"
            />
          ),
        )}
      </div>
    </>
  )
}
