import { ArrowUpRight, Star } from "lucide-react"
import { testimonials } from "@/components/testimonials"
import { TestimonialsSlider } from "@/components/testimonials-slider"
import { Words, delay } from "@/components/reveal-text"
import { GOOGLE_REVIEWS_URL } from "@/components/home/links"

const FEATURED_NAME = "Stig Bruksås"
const FEATURED_DATE = "Januar 2027"

/** The newest quote runs large beside the heading with its date; the others
    sit in one row of small columns below, as open text between hairlines. */
export function HomeTestimonials() {
  const featured = testimonials.find((t) => t.name === FEATURED_NAME) ?? testimonials[0]
  const rest = testimonials.filter((t) => t !== featured)

  return (
    <div className="home-band bg-card pb-7 lg:pb-10">
    <section id="omtaler" className="home-wrap py-16 lg:py-28">
      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2
            data-reveal="words"
            className="max-w-[12ch] text-balance font-heading text-4xl font-normal leading-[1.04] tracking-[-0.02em] text-foreground md:text-5xl lg:text-[clamp(34px,2.5vw,44px)]"
          >
            <Words text="Dette sier kundene våre" />
          </h2>
          <div data-reveal style={delay(200)} className="mt-6 flex items-center gap-2 lg:mt-9">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-brand text-brand" />
              ))}
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              5,0 på Google
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>

        <figure
          data-reveal
          style={delay(120)}
          className="min-w-0 border-t border-foreground/15 pt-8 lg:col-span-8 lg:border-0 lg:pt-0"
        >
          <div className="flex items-center gap-4">
            {/* Stacked under the Google rating these would be a second row of stars. */}
            <div className="hidden lg:flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-brand text-brand" />
              ))}
            </div>
            <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-muted-foreground">
              {FEATURED_DATE}
            </p>
          </div>
          <blockquote className="mt-6 text-pretty font-heading text-[22px] font-light leading-[1.3] tracking-[-0.01em] text-foreground sm:text-[28px] lg:mt-7 lg:text-[clamp(23px,1.8vw,28px)]">
            “{featured.quote}”
          </blockquote>
          <figcaption className="mt-6 lg:mt-7">
            <p className="text-[17px] font-medium text-foreground">{featured.name}</p>
            <p className="mt-0.5 text-[15px] text-muted-foreground">{featured.role}</p>
          </figcaption>
        </figure>
      </div>

      <TestimonialsSlider testimonials={rest} cardBorderClassName="border-foreground/25" />

      <div className="hidden gap-x-8 sm:mt-14 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:mt-[88px] lg:grid-cols-5">
        {rest.map((t, i) => (
          <figure
            key={t.name}
            data-reveal
            style={delay(i * 80)}
            className="flex flex-col border-t border-foreground/15 pb-10 pt-6 lg:pb-0"
          >
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className="size-3.5 fill-brand text-brand" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-pretty font-heading text-[15px] font-light leading-[1.55] text-foreground">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6">
              <p className="text-sm font-medium text-foreground/80">{t.name}</p>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
    </div>
  )
}
