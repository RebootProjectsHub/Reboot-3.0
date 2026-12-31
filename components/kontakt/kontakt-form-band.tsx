import { ContactForm } from "@/components/contact-form"
import { delay } from "@/components/reveal-text"

const labelClass = "font-mono text-xs uppercase tracking-[0.14em] text-ink-foreground/70"
const valueClass =
  "mt-2 block font-heading text-[26px] font-normal leading-[1.15] tracking-[-0.01em] lg:mt-3 lg:text-[clamp(28px,2.3vw,38px)]"
const rowClass = "border-t border-ink-foreground/15 py-6 lg:py-8"

/** Full-width dark band: e-mail and phone as large open text on the left with
    the org. number as a small line under them, the contact form on the right. */
export function KontaktFormBand() {
  return (
    <div className="home-band bg-ink pb-7 text-ink-foreground lg:pb-10">
      <section
        id="kontakt"
        className="home-wrap grid scroll-mt-28 gap-x-10 gap-y-12 py-14 lg:grid-cols-12 lg:py-24"
      >
        <dl className="border-b border-ink-foreground/15 lg:col-span-5 lg:self-start">
          <div data-reveal className={rowClass}>
            <dt className={labelClass}>E-post</dt>
            <dd>
              <a
                href="mailto:hallo@reboot.no"
                className={`${valueClass} transition-colors duration-200 hover:text-brand`}
              >
                hallo@reboot.no
              </a>
            </dd>
          </div>
          <div data-reveal style={delay(100)} className={rowClass}>
            <dt className={labelClass}>Telefon</dt>
            <dd>
              <a
                href="tel:+4797675848"
                className={`${valueClass} transition-colors duration-200 hover:text-brand`}
              >
                97 67 58 48
              </a>
            </dd>
          </div>
          <div data-reveal style={delay(200)} className="border-t border-ink-foreground/15 py-5 lg:py-6">
            <dt className={labelClass}>Org.nr.</dt>
            <dd className="mt-1.5 text-lg text-ink-foreground/85">929 57 8139</dd>
          </div>
        </dl>

        <div data-reveal style={delay(150)} className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </section>
    </div>
  )
}
