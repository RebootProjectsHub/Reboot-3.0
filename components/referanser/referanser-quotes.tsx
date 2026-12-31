"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Star } from "lucide-react"
import { cases } from "@/cases"

const reviews = cases
  .filter((c) => c.quote)
  .map((c) => ({
    slug: c.slug,
    name: c.name,
    text: c.quote!.text,
    author: c.quote!.author,
  }))

const pad = (n: number) => String(n).padStart(2, "0")

const buttonClass =
  "inline-flex size-12 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white"

/** Cream band: one customer quote at a time in large type on the left, the
    counter and the two arrows in the right corner. */
export function ReferanserQuotes() {
  const [index, setIndex] = useState(0)

  if (reviews.length === 0) return null

  const review = reviews[index]
  const step = (by: number) => setIndex((i) => (i + by + reviews.length) % reviews.length)

  return (
    <div className="home-band bg-card pb-7 lg:pb-10">
      <section className="home-wrap grid gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-28">
        <figure data-reveal className="lg:col-span-9">
          <div className="flex gap-[3px]" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-brand text-brand" />
            ))}
          </div>

          <div key={review.slug} className="hero-fade" aria-live="polite">
            <blockquote className="mt-7 text-pretty font-heading text-[clamp(22px,5.4vw,28px)] font-light leading-[1.32] tracking-[-0.01em] text-foreground lg:mt-9 lg:min-h-[4.2em] lg:text-[clamp(28px,2.3vw,38px)] lg:leading-[1.28]">
              “{review.text}”
            </blockquote>

            <figcaption className="mt-8 lg:mt-10">
              <p className="text-base font-medium text-foreground">{review.author}</p>
              <Link
                href={`/ny-nettside/${review.slug}`}
                className="mt-1.5 inline-flex items-center gap-2 text-[15px] font-medium text-brand transition-[gap] duration-200 hover:gap-3.5"
              >
                Se kundecase: {review.name}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </figcaption>
          </div>
        </figure>

        {reviews.length > 1 && (
          <div className="flex items-center gap-5 lg:col-span-3 lg:items-end lg:justify-end">
            <p className="font-mono text-sm tracking-[0.08em] text-foreground/70" aria-hidden>
              {pad(index + 1)} / {pad(reviews.length)}
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Forrige omtale"
                className={buttonClass}
              >
                <ArrowLeft className="size-[18px]" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Neste omtale"
                className={buttonClass}
              >
                <ArrowRight className="size-[18px]" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
