"use client"

import { useEffect } from "react"

/** Mount once per page. Reveals every [data-reveal] element the first time it
    scrolls into view. Anything already on screen at load is left visible, and
    nothing is hidden for reduced-motion users or without JS. */
export function RevealObserver() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return
    }

    const root = document.documentElement
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const pending: HTMLElement[] = []
    for (const el of elements) {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add("is-in")
      else if (!el.classList.contains("is-in")) pending.push(el)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add("is-in")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    )
    root.classList.add("reveal-on")
    pending.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      root.classList.remove("reveal-on")
    }
  }, [])

  return null
}
