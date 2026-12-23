import { ArrowUpRight, Star } from "lucide-react"
import { testimonials } from "@/components/testimonials"
import { TestimonialsSlider } from "@/components/testimonials-slider"
import { Words, delay } from "@/components/reveal-text"
import { GOOGLE_REVIEWS_URL } from "@/components/home/links"

/** Heading stays pinned in the left third while the quotes scroll past in two
    columns, set as open text between hairlines instead of boxed cards. */
export function HomeTestimonials() {
  return (
    <div className="home-band bg-card pb-7 lg:pb-10">
    <section id="omtaler" className="home-wrap py-16 lg:py-28">
      <div className="grid gap-x-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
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
        </div>

        <div className="min-w-0 lg:col-span-8">
          <TestimonialsSlider testimonials={testimonials} />

          <div className="hidden gap-x-10 sm:mt-10 sm:grid sm:grid-cols-2 lg:mt-0 xl:gap-x-16">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                data-reveal
                style={delay((i % 2) * 120)}
                className="flex flex-col border-t border-foreground/15 pb-12 pt-7 lg:pb-14 lg:pt-8"
              >
                <div className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="size-4 fill-brand text-brand" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-pretty font-heading text-base font-light leading-[1.5] text-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7">
                  <p className="text-sm font-medium text-foreground/80">{t.name}</p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}
