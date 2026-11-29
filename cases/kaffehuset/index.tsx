import type { CaseStudy } from "@/cases/types"

const IMG = "/ny-nettside/kaffehuset"

export const caseStudy: CaseStudy = {
  slug: "kaffehuset",
  name: "Kaffehuset",
  tagline: "Ny nettbutikk bygget for å selge mer, med Vipps Checkout",
  metaTitle: "Kaffehuset – nettbutikk i WooCommerce med Vipps",
  metaDescription:
    "Ny nettbutikk for Kaffehuset i Stavanger: flytting uten nedetid, eget design i WooCommerce og Vipps Checkout. Kaffehuset oppdaterer forsiden selv.",
  url: "https://kaffehusetas.no",
  services: ["WordPress", "WooCommerce", "Nettbutikk", "Vipps", "Webdesign", "Hosting"],
  image: `${IMG}/hero.webp`,
  imageAlt: "Forsiden til kaffehusetas.no med en kopp cappuccino",
  // TODO: PLASSHOLDER. Sitat fra Kaffehuset kommer. Fjern kommentarene og fyll inn
  // når det er klart; til da vises ingen sitatblokk på siden.
  // quote: {
  //   text: "",
  //   author: "Navn, Kaffehuset",
  // },
  gallery: [
    { src: `${IMG}/skjerm-1.webp`, alt: "Produktside på kaffehusetas.no" },
    { src: `${IMG}/skjerm-2.jpg`, alt: "Forsiden til kaffehusetas.no på mobil", portrait: true },
    { src: `${IMG}/skjerm-3.jpg`, alt: "Kategorisiden for kaffe på mobil", portrait: true },
    { src: `${IMG}/skjerm-4.jpg`, alt: "Produktside på mobil", portrait: true },
  ],
  content: (
    <>
      <p>
        Kaffehuset er en familiedrevet kafé og butikk i Østervåg, og har holdt til i
        Stavanger sentrum i over 50 år. De selger ferske kvalitetsbønner, te og
        kaffeutstyr, og nettbutikken med rundt 400 produkter sender varene til hele
        Norge. Vi har flyttet nettbutikken til ny hosting og bygget den om i
        WooCommerce, slik at det blir enklere for kundene å finne fram og fullføre
        kjøpet.
      </p>

      <h2>Flytting uten nedetid</h2>
      <p>
        Først flyttet vi hele nettbutikken til ny hosting, på samme domene og
        med databasen intakt. Overgangen skjedde i ett planlagt vindu, så butikken
        holdt åpent og ingen ordre eller kundekontoer gikk tapt. Før lanseringen gikk
        Kaffehuset gjennom det nye designet på en egen testkopi, så
        ingenting ble prøvd ut i den levende butikken.
      </p>

      <h2>Design og typografi</h2>
      <p>
        Det nye temaet er bygget på Blocksy og erstatter det gamle Flatsome-temaet.
        Forside, produktsider, kategorisider, handlekurv, kasse, Min konto og blogg er
        tegnet i Kaffehusets egen profil og typografi. Forsiden viser butikkens egne
        bilder og film i seksjonen Bli med inn, historien deres under Vår historie og
        et sesongpanel med utvalgte produkter.
      </p>

      <h2>Enkel handel med Vipps</h2>
      <p>
        Kassen går gjennom Vipps Checkout, og kundene kan også betale med Vipps rett
        fra produktsiden og handlekurven. Mobilvisningen er tegnet for seg, med
        produkter i to kolonner og en toppseksjon laget for telefonskjermen. Alle
        tekstene på forsiden kan Kaffehuset endre selv, så de oppdaterer innhold og
        åpningstider uten å gå via oss.
      </p>

      <p>
        Etter lanseringen ryddet vi bort betalingsløsninger, utvidelser og det gamle
        temaet som ikke lenger var i bruk. Nettbutikken er nå lettere og enklere å
        vedlikeholde.
      </p>
    </>
  ),
}
