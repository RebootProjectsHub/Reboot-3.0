import { ClientLogo, clients } from "@/components/client-logos"

/** Client logos drifting slowly across the full window width; pauses on hover
    and stands still for reduced-motion visitors. */
export function HomeLogos() {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-16 pr-16 lg:gap-24 lg:pr-24">
      {clients.map((client) => (
        <ClientLogo
          key={client.name}
          client={client}
          sizeClassName={client.name === "NAF" ? "h-8" : "h-5"}
        />
      ))}
    </div>
  )
  return (
    <div className="py-10 lg:py-12">
      <p className="mb-7 text-center font-mono text-xs uppercase tracking-[0.12em] text-foreground/70 lg:mb-8">
        Noen av våre kunder
      </p>
      <div className="logo-marquee overflow-hidden opacity-70">
        <div className="flex w-max">
          {row(false)}
          {row(true)}
          {row(true)}
          {row(true)}
        </div>
      </div>
    </div>
  )
}
