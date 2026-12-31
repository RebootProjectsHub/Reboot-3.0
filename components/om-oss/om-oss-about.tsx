import Image from "next/image"
import { Star } from "lucide-react"
import { Words, delay } from "@/components/reveal-text"

const stats: { value: string; star?: boolean; label: string; href?: string }[] = [
  {
    value: "5/5",
    star: true,
    label: "På Google",
    href: "https://www.google.com/maps/place/Reboot/@59.9518411,10.764818,17z/data=!4m16!1m9!3m8!1s0x46416fc89415ba1d:0xecc903e104a3ec0c!2sReboot!8m2!3d59.9518411!4d10.7673929!9m1!1b1!16s%2Fg%2F11tfnf4p8w!3m5!1s0x46416fc89415ba1d:0xecc903e104a3ec0c!8m2!3d59.9518411!4d10.7673929!16s%2Fg%2F11tfnf4p8w?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D",
  },
  { value: "80+", label: "Leverte prosjekter", href: "/referanser" },
  { value: "1:1", label: "Kundeoppfølging" },
]

/** Full-width dark band: who we are on the left with the three small figures
    under the text, the whiteboard photo on the right. */
export function OmOssAbout() {
  return (
    <div className="home-band bg-ink pb-7 text-ink-foreground lg:pb-10">
      <section className="home-wrap py-16 lg:py-28">
        <div className="grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              data-reveal
              className="font-mono text-xs uppercase tracking-[0.18em] text-ink-foreground/70"
            >
              Hvem er vi i Reboot?
            </p>
            <h2
              data-reveal="words"
              style={delay(100)}
              className="mt-5 text-balance font-heading text-4xl font-normal leading-[1.08] tracking-[-0.02em] lg:mt-6 lg:text-[clamp(36px,2.8vw,50px)]"
            >
              <Words text="Et lite team i Nydalen" />
            </h2>
            <p
              data-reveal
              style={delay(250)}
              className="mt-6 max-w-[520px] text-pretty text-lg leading-[1.6] text-ink-foreground/80 lg:mt-7"
            >
              Hos oss får du direkte kontakt med de som lager og drifter nettsiden din.
              Ingen mellomledd, ingen chatbot, ingen kø.
            </p>
            <p
              data-reveal
              style={delay(330)}
              className="mt-4 max-w-[520px] text-pretty text-lg leading-[1.6] text-ink-foreground/80"
            >
              Vi bruker moderne teknologi der det faktisk gir mening, men det personlige tar
              vi oss av selv. Vi holder til i Nydalen i Oslo og hjelper deg med alt fra
              webdesign til SEO.
            </p>

            <div data-reveal style={delay(420)} className="mt-9 flex flex-wrap gap-x-10 gap-y-5 lg:mt-10">
              {stats.map((stat) => {
                const content = (
                  <>
                    <span className="flex items-center gap-1.5 font-heading text-[26px] font-normal leading-none">
                      {stat.value}
                      {stat.star && <Star aria-hidden className="size-4 fill-brand text-brand" />}
                    </span>
                    <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-foreground/70">
                      {stat.label}
                    </span>
                  </>
                )
                return stat.href ? (
                  <a
                    key={stat.label}
                    href={stat.href}
                    {...(stat.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="block transition-colors duration-200 hover:text-brand"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={stat.label}>{content}</div>
                )
              })}
            </div>
          </div>

          <div data-reveal className="lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] lg:rounded-[24px]">
              <Image
                src="/sable-flow-o-6GhmpELnw-unsplash2.webp"
                alt="Idémyldring ved en tavle"
                fill
                className="scroll-drift object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

      </section>
    </div>
  )
}
