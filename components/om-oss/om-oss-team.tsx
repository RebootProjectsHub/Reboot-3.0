import Image from "next/image"
import { Words, delay } from "@/components/reveal-text"

const team = [
  {
    name: "Henrik Moberg",
    role: "Daglig leder / Utvikler",
    email: "henrik@reboot.no",
    phone: "97 67 58 48",
    tel: "+4797675848",
    photo: "/henrik-dev4.jpg",
  },
  {
    name: "Maria Reinlie",
    role: "Rådgiver / koordinator",
    email: "maria@reboot.no",
    phone: "99 59 35 06",
    tel: "+4799593506",
    photo: "/Maria-3.webp",
  },
  {
    name: "Evgeniia Zhavoronkova",
    role: "Utvikler",
    email: "evgeniia@reboot.no",
    phone: "48 63 09 05",
    tel: "+4748630905",
    photo: "/Evgeniia-dev1.webp",
  },
  {
    name: "Silje Walmann",
    role: "Designer",
    email: "silje@reboot.no",
    phone: "46 95 06 27",
    tel: "+4746950627",
    photo: "/silje-design4.jpg",
  },
]

/** Light band: the four of us in columns under a hairline, each with a small
    round portrait, role, name and contact details as open text. */
export function OmOssTeam() {
  return (
    <div className="home-band bg-background pb-7 lg:pb-10">
      <section className="home-wrap py-16 lg:py-28">
        <span data-reveal className="block font-mono text-xs uppercase tracking-[0.12em] text-brand">
          Møt teamet
        </span>
        <h2
          data-reveal="words"
          style={delay(80)}
          className="mt-4 text-balance font-heading text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-foreground lg:text-[clamp(34px,2.5vw,44px)]"
        >
          <Words text="Menneskene bak nettsidene" />
        </h2>

        <ul className="mt-10 grid grid-cols-2 gap-x-5 lg:mt-16 lg:grid-cols-4 lg:gap-x-10">
          {team.map((member, i) => (
            <li
              key={member.email}
              data-reveal
              style={delay(i * 100)}
              className="border-t border-foreground/15 pb-10 pt-6 lg:pb-0 lg:pt-8"
            >
              <div className="relative size-20 overflow-hidden rounded-full bg-card lg:size-24">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                  sizes="96px"
                />
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-brand lg:mt-6 lg:text-xs">
                {member.role}
              </p>
              <h3 className="mt-2 font-heading text-[20px] font-normal leading-[1.2] tracking-[-0.01em] text-foreground lg:text-[clamp(21px,1.5vw,24px)]">
                {member.name}
              </h3>
              <p className="mt-3 flex flex-col items-start gap-0.5 text-[15px] lg:text-base">
                <a
                  href={`mailto:${member.email}`}
                  className="font-medium text-foreground transition-colors duration-200 hover:text-brand"
                >
                  {member.email}
                </a>
                <a
                  href={`tel:${member.tel}`}
                  className="text-foreground/70 transition-colors duration-200 hover:text-brand"
                >
                  {member.phone}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
