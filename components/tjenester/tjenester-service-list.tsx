"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { delay } from "@/components/reveal-text"

export type TjenesterService = {
  id: string
  number: string
  kicker: string
  title: string
  description: string
  href: string
  image: string
  largeImage: string
}

/** From desktop up: one large photo on the left and the services as a list on
    the right. The service under the pointer (or with keyboard focus) opens
    with its text and the photo swaps to match. On smaller screens each
    service is a row with its own small photo. The ids are anchor targets from
    other pages. */
export function TjenesterServiceList({ services }: { services: TjenesterService[] }) {
  const [active, setActive] = useState(0)

  return (
    <div className="lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-x-10">
      <div
        data-reveal
        aria-hidden
        className="relative hidden min-h-[560px] overflow-hidden rounded-[28px] lg:col-span-6 lg:block"
      >
        {services.map((service, i) => (
          <Image
            key={service.id}
            src={service.largeImage}
            alt=""
            fill
            sizes="(max-width: 1440px) 50vw, 680px"
            className={`object-cover transition-opacity duration-500 ease-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
        {services.map((service, i) => {
          const open = i === active
          return (
            <div key={service.id}>
              {i > 0 && (
                <span
                  aria-hidden
                  data-reveal="line"
                  className="block h-px origin-left bg-ink-foreground/15"
                />
              )}
              <a
                id={service.id}
                href={service.href}
                data-reveal
                style={delay(i * 100)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid scroll-mt-28 grid-cols-[104px_1fr_auto] items-center gap-x-5 rounded-[22px] border-[1.5px] border-transparent py-6 sm:grid-cols-[180px_1fr_auto] sm:gap-x-8 lg:grid-cols-[1fr_auto] lg:gap-x-6 lg:py-8"
              >
                <span className="relative block aspect-[16/11] overflow-hidden rounded-[14px] lg:hidden">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </span>
                <span
                  className={`block transition-opacity duration-300 ${
                    open ? "lg:opacity-100" : "lg:opacity-70"
                  }`}
                >
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-brand sm:text-xs">
                    <span className="hidden lg:inline">{service.number} &nbsp;·&nbsp; </span>
                    {service.kicker}
                  </span>
                  <h3 className="mt-2 font-heading text-[22px] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[30px] lg:mt-3 lg:text-[clamp(32px,2.5vw,42px)]">
                    {service.title}
                  </h3>
                  <span
                    className={`hidden transition-[grid-template-rows,opacity] duration-500 ease-out lg:grid ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block max-w-[440px] pt-4 text-[17px] leading-[1.55] text-ink-foreground/80">
                        {service.description}
                      </span>
                    </span>
                  </span>
                </span>
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center justify-self-end rounded-full text-ink-foreground transition-[background-color,transform] duration-300 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white lg:size-12 ${
                    open ? "bg-ink-foreground/10 lg:bg-brand lg:text-white" : "bg-ink-foreground/10"
                  }`}
                >
                  <ArrowUpRight className="size-[18px] lg:size-5" aria-hidden />
                </span>
              </a>
            </div>
          )
        })}
      </div>
    </div>
  )
}
