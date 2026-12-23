import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { posts } from "@/posts"
import { Words, delay } from "@/components/reveal-text"

const solidVariants = [
  {
    card: "bg-ink text-ink-foreground",
    kicker: "text-ink-foreground/70",
    arrow: "text-ink-foreground/70 group-hover:text-ink-foreground",
  },
  {
    card: "bg-brand/25 text-foreground",
    kicker: "text-foreground/70",
    arrow: "text-foreground/70 group-hover:text-foreground",
  },
  {
    card: "bg-brand text-brand-foreground",
    kicker: "text-brand-foreground/80",
    arrow: "text-brand-foreground/80 group-hover:text-brand-foreground",
  },
]

const months = ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"]

function parts(dateISO: string) {
  const [y, m, d] = dateISO.split("-").map(Number)
  return { y, m, d }
}

function timelineDate(dateISO: string) {
  const { m, d } = parts(dateISO)
  return `${d}. ${months[m - 1]}`
}

function shortDate(dateISO: string) {
  const { y, m, d } = parts(dateISO)
  return `${d}.${m}.${String(y).slice(2)}`
}

export function Articles() {
  const latest = posts.slice(0, 4)
  const [featured, ...rest] = latest

  return (
    <section id="aktuelt" className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16 wide:lg:py-28">
      <div className="mx-auto max-w-[1280px] wide:max-w-[1360px]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 data-reveal="words" className="max-w-2xl text-balance font-heading text-4xl font-normal leading-[1.1] text-foreground md:text-5xl wide:lg:text-[clamp(34px,2.5vw,44px)] wide:lg:leading-[1.04] wide:lg:tracking-[-0.02em]">
            <Words text="Aktuelt fra Reboot" />
          </h2>
          <a
            href="/trender"
            className="hidden w-fit items-center gap-1.5 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-normal text-foreground transition-colors hover:bg-secondary md:inline-flex"
          >
            Se flere artikler
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mt-10 hidden lg:block" aria-hidden="true">
          <div className="grid grid-cols-4 gap-5">
            {latest.map((post, i) => (
              <span
                key={post.slug}
                className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${i === 0 ? "text-brand" : "text-foreground/60"}`}
              >
                {timelineDate(post.dateISO)}
                {i === 0 && " · Nyeste artikkel"}
              </span>
            ))}
          </div>
          <div className="relative mt-3 grid grid-cols-4 items-center gap-5">
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2">
              <div data-reveal="line" className="size-full origin-left bg-foreground/20" />
            </div>
            {latest.map((post, i) => (
              <span
                key={post.slug}
                data-reveal="pop"
                style={delay(i * 250)}
                className={`relative block rounded-full ${i === 0 ? "size-3 bg-brand" : "size-2.5 border border-foreground bg-background"}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-5 lg:grid-cols-4">
          {featured && (
            <Link
              href={`/trender/${featured.slug}`}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-[var(--radius)] border border-border bg-card transition-colors hover:border-brand"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={featured.thumbnail ?? featured.image}
                  alt={featured.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    {featured.category}
                  </span>
                  <time dateTime={featured.dateISO} className="font-mono text-[11px] text-foreground/50">
                    {shortDate(featured.dateISO)}
                  </time>
                </div>
                <h3 className="mt-3 font-heading text-lg font-normal leading-snug text-foreground">
                  {featured.title}
                </h3>
              </div>
            </Link>
          )}

          {rest.map((post, i) => {
            const variant = solidVariants[i % solidVariants.length]
            return (
              <Link
                key={post.slug}
                href={`/trender/${post.slug}`}
                data-reveal
                style={delay((i + 1) * 90)}
                className={`group flex flex-col justify-between rounded-[var(--radius)] p-7 transition-opacity hover:opacity-90 ${variant.card}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${variant.kicker}`}
                  >
                    {post.category}
                  </span>
                  <time dateTime={post.dateISO} className={`font-mono text-[11px] ${variant.kicker}`}>
                    {shortDate(post.dateISO)}
                  </time>
                </div>
                <h3 className="mt-10 font-heading text-2xl font-normal leading-snug">
                  {post.title}
                </h3>
                <ArrowUpRight
                  className={`mt-6 size-6 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${variant.arrow}`}
                />
              </Link>
            )
          })}
        </div>

        <div className="mt-8 flex justify-center md:hidden">
          <a
            href="/trender"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-normal text-foreground transition-colors hover:bg-secondary"
          >
            Se flere artikler
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
