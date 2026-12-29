"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"

type NavChild = { number: string; label: string; href: string; image: string; alt: string }
type NavLink = { label: string; href: string; children?: NavChild[] }

const navLinks: NavLink[] = [
  {
    label: "Våre tjenester",
    href: "/tjenester",
    // Short labels per the header submenu; hrefs match components/services.tsx.
    // Images are 512x300 webp crops in public/meny, shown at 256x150 on desktop.
    children: [
      {
        number: "01",
        label: "Ny nettside",
        href: "/tjenester/skreddersydd-nettside",
        image: "/meny/ny-nettside.webp",
        alt: "Laptop på en benk i et lyst rom",
      },
      {
        number: "02",
        label: "SEO & GEO",
        href: "/tjenester/seo-og-ai-svar",
        image: "/meny/seo-geo.webp",
        alt: "Mobil som viser Googles søkeside",
      },
      {
        number: "03",
        label: "AI-rådgivning",
        href: "/tjenester/ai-radgivning",
        image: "/meny/ai-radgivning.webp",
        alt: "Kontorlokale med glassvegger og trapp",
      },
    ],
  },
  { label: "Priser", href: "/nettside-priser" },
  { label: "Kundecaser", href: "/referanser" },
  { label: "Om oss", href: "/om-oss" },
]

/** `invertOverHero`: the bar is dark with cream text until the element marked
    `data-header-light` reaches it, then it turns light like on other pages. */
export function SiteHeader({ invertOverHero = false }: { invertOverHero?: boolean }) {
  const [open, setOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(true)
  const [hidden, setHidden] = useState(false)
  const [inverted, setInverted] = useState(invertOverHero)
  const [atTop, setAtTop] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    let raf = 0
    const updateInverted = () => {
      if (!invertOverHero) return
      const light = document.querySelector("[data-header-light]")
      setInverted(light ? light.getBoundingClientRect().top > 80 : false)
    }
    updateInverted()
    const handleScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const currentY = window.scrollY
        setHidden(currentY > 80 && currentY > lastScrollY.current)
        lastScrollY.current = currentY
        setAtTop(currentY < 4)
        updateInverted()
      })
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(raf)
    }
  }, [invertOverHero])

  // The open mobile menu covers the screen: stop the page behind it from
  // scrolling, and close it if the window grows to the desktop layout.
  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia("(min-width: 1024px)")
    const onChange = () => desktop.matches && setOpen(false)
    desktop.addEventListener("change", onChange)
    document.body.style.overflow = "hidden"
    return () => {
      desktop.removeEventListener("change", onChange)
      document.body.style.overflow = ""
    }
  }, [open])

  // Submenu text colours: cream on the dark bar, ink on the light one.
  const subText = inverted ? "text-ink-foreground" : "text-foreground"
  const subMuted = inverted ? "text-ink-foreground/65" : "text-muted-foreground"

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transform-gpu transition-[transform,background-color] duration-300 ease-in-out lg:translate-y-0 ${
          inverted ? "bg-ink" : open ? "bg-ink lg:bg-background" : "bg-background"
        } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        {/* The hero photo casts a shadow up onto the dark bar. The box
            sits where the photo's rounded top is; only its shadow shows. Below
            lg the photo scrolls away, so there it shows at the page top only. */}
        {invertOverHero && (
          // The wrapper fades in with the photo (same animation and delay as
          // in home-hero); the inner box handles showing and hiding after that.
          <div
            aria-hidden
            style={{ "--d": "700ms" } as React.CSSProperties}
            className="hero-fade-in pointer-events-none absolute inset-x-0 top-full h-10 [clip-path:inset(-80px_0_20px_0)]"
          >
            <div
              className={`size-full rounded-t-[28px] shadow-[0_-10px_30px_rgba(18,4,9,0.38)] transition-opacity duration-300 lg:rounded-t-[40px] ${
                !inverted || open ? "opacity-0" : atTop ? "opacity-100" : "opacity-0 lg:opacity-100"
              }`}
            />
          </div>
        )}
        <div className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <a href="/" className="flex items-center" aria-label="Reboot forside">
            <Image
              src="/Reboot3.svg"
              alt="Reboot"
              width={200}
              height={52}
              className={`h-8 w-auto ${inverted ? "hidden" : open ? "max-lg:hidden" : ""}`}
              priority
            />
            {(open || inverted) && (
              <Image
                src="/Reboot-cream.svg"
                alt="Reboot"
                width={200}
                height={52}
                className={`h-8 w-auto ${inverted ? "" : "lg:hidden"}`}
              />
            )}
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Hovedmeny">
            {navLinks.map((link) =>
              link.children ? (
                // Opens on hover and on keyboard focus (focus-within), so it
                // works for mouse, touch-after-tap and keyboard alike. The
                // parent link still navigates to the /tjenester overview.
                // The wrapper is full header height so the pointer never
                // leaves the group on its way down to the panel.
                <div key={link.label} className="group flex h-20 items-center">
                  <a
                    href={link.href}
                    className={`inline-flex items-center gap-1 text-[0.95rem] font-medium transition-colors hover:text-brand group-hover:text-brand group-focus-within:text-brand ${
                      inverted ? "text-ink-foreground/85" : "text-foreground/80"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      aria-hidden
                      className="size-4 transition-transform duration-200 group-hover:-rotate-180 group-focus-within:-rotate-180"
                    />
                  </a>

                  {/* Positioned against the header container (relative), not
                      the menu item, so the panel spans the container width and
                      lines up with the logo's left edge and the button's right
                      edge. It stays a descendant of the item wrapper so
                      group-hover keeps it open while the pointer is on it. */}
                  <div className="invisible absolute inset-x-10 top-full z-50 translate-y-1 opacity-0 transition-[opacity,transform] duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {/* Flat per brand guide: hairline border, no shadow, small
                        (--radius-xs) corners. Intro column plus three image
                        cards; the intro is narrower below xl so the cards keep
                        a usable width at 1024px. */}
                    <div
                      className={`grid grid-cols-[240px_repeat(3,minmax(0,1fr))] gap-2 rounded-xs border p-2 xl:grid-cols-[300px_repeat(3,minmax(0,1fr))] ${
                        inverted ? "border-ink-foreground/15 bg-ink" : "border-border bg-[#fcf2ec]"
                      }`}
                    >
                      <div
                        className={`mr-2 flex flex-col justify-between border-r py-3 pl-4 pr-6 xl:pr-8 ${
                          inverted ? "border-ink-foreground/15" : "border-border"
                        }`}
                      >
                        <div>
                          <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${subMuted}`}>
                            Reboot
                          </span>
                          <p className={`mb-2.5 mt-3 font-heading text-[26px] font-medium leading-[1.1] tracking-[-0.01em] xl:text-[28px] ${subText}`}>
                            Våre tjenester
                          </p>
                          <p className={`max-w-[250px] text-[15px] leading-[1.5] ${subMuted}`}>
                            Nettside, synlighet i Google og AI-svar, alt fra ett team.
                          </p>
                        </div>
                        <a
                          href={link.href}
                          className={`w-fit text-[15px] font-medium transition-colors hover:text-brand ${subText}`}
                        >
                          Se alle tjenester
                        </a>
                      </div>
                      {link.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          className={`group/item flex flex-col gap-3 rounded-[8px] p-2 transition-colors ${
                            inverted ? "hover:bg-ink-foreground/10" : "hover:bg-secondary"
                          }`}
                        >
                          <Image
                            src={child.image}
                            alt={child.alt}
                            width={512}
                            height={300}
                            className="h-[150px] w-full rounded-[6px] object-cover xl:h-[180px]"
                          />
                          <span className="flex items-center justify-between gap-2 px-1 pb-1.5">
                            <span className="inline-flex items-baseline gap-2.5">
                              <span className={`shrink-0 font-mono text-[0.72rem] font-bold ${subMuted}`}>
                                {child.number}
                              </span>
                              <span className={`whitespace-nowrap text-[1.125rem] font-medium transition-colors group-hover/item:text-brand ${subText}`}>
                                {child.label}
                              </span>
                            </span>
                            <ArrowUpRight
                              aria-hidden
                              className={`size-4 shrink-0 transition-colors group-hover/item:text-brand ${subText}`}
                            />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-[0.95rem] font-medium transition-colors hover:text-brand ${
                    inverted ? "text-ink-foreground/85" : "text-foreground/80"
                  }`}
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>

          <div className="hidden items-center lg:flex">
            <a
              href="/kontakt"
              className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-normal transition-[opacity,background-color,color] duration-300 hover:opacity-85 ${
                inverted ? "bg-ink-foreground text-ink" : "bg-ink text-ink-foreground"
              }`}
            >
              <span aria-hidden="true" className="doodle-sparkle text-brand">
                <span className="doodle-star">✦︎</span>
                <span className="doodle-dot doodle-dot-1" />
                <span className="doodle-dot doodle-dot-2" />
              </span>
              Kontakt oss
            </a>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="/kontakt"
className={`w-fit items-center gap-1.5 rounded-full border px-5 py-2.5 text-sm font-normal transition-colors ${
                inverted
                  ? "border-ink-foreground/25 text-ink-foreground"
                  : "border-foreground/20 text-foreground hover:bg-secondary"
              } ${
                open ? "hidden" : "inline-flex"
              }`}
            >
              Kontakt oss
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full border ${
                open || inverted ? "border-ink-foreground/25 text-ink-foreground" : "border-border text-foreground"
              }`}
              aria-label={open ? "Lukk meny" : "Åpne meny"}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          // Full-screen dark panel under the header bar. Absolute, not fixed:
          // the header's transform makes it the containing block either way.
          <div className="absolute inset-x-0 top-full flex h-[calc(100dvh-5rem)] flex-col overflow-y-auto bg-ink text-ink-foreground lg:hidden">
            <nav className="flex flex-col px-4 pt-4 sm:px-6" aria-label="Mobilmeny">
              {navLinks.map((link, i) => (
                <div
                  key={link.label}
                  style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
                  className="hero-fade border-b border-ink-foreground/15"
                >
                  <div className="flex items-center">
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex-1 py-5 font-heading text-[26px] font-normal leading-none tracking-[-0.01em] text-ink-foreground"
                    >
                      {link.label}
                    </a>
                    {link.children && (
                      <button
                        type="button"
                        onClick={() => setSubOpen((v) => !v)}
                        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ink-foreground/20 text-ink-foreground/80"
                        aria-label={subOpen ? "Skjul undermeny" : "Vis undermeny"}
                        aria-expanded={subOpen}
                      >
                        <ChevronDown
                          aria-hidden
                          className={`size-5 transition-transform duration-200 ${subOpen ? "-rotate-180" : ""}`}
                        />
                      </button>
                    )}
                  </div>

                  {link.children && subOpen && (
                    <div className="flex flex-col pb-4">
                      {link.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-4 py-2.5"
                        >
                          <span className="w-6 shrink-0 font-mono text-[0.72rem] tracking-[0.08em] text-brand">
                            {child.number}
                          </span>
                          <span className="text-[17px] text-ink-foreground/80">
                            {child.label}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Bare phone number: keep it out of search snippets. */}
            <div
              data-nosnippet
              style={{ "--d": `${navLinks.length * 60 + 60}ms` } as React.CSSProperties}
              className="hero-fade mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 px-4 pb-8 pt-10 sm:px-6"
            >
              <a
                href="/kontakt"
                onClick={() => setOpen(false)}
                className="inline-flex items-center rounded-full bg-brand px-7 py-3.5 text-base font-light text-white"
              >
                Kontakt oss
              </a>
              <a
                href="tel:+4797675848"
                className="inline-flex items-center gap-2 text-base font-medium text-ink-foreground/85"
              >
                97 67 58 48
                <ArrowUpRight className="size-4 text-brand" aria-hidden />
              </a>
            </div>
          </div>
        )}
      </header>
      {/* Reserves the header's space in normal flow, since the header
          itself is fixed (not sticky) and out of document flow. */}
      <div className="h-20" aria-hidden />
    </>
  )
}
