import type { CaseStudy } from "@/cases/types"

const IMG = "/ny-nettside/magasin-romsdal"

export const caseStudy: CaseStudy = {
  slug: "magasin-romsdal",
  name: "Magasin Romsdal",
  tagline: "Nytt nettmagasin med betalingsmur, Vipps-abonnement og plass til de store bildene",
  metaTitle: "Magasin Romsdal – nettmagasin med Vipps-abonnement",
  metaDescription:
    "Nytt WordPress-magasin for Magasin Romsdal: eget blokktema, abonnement og innlogging med Vipps, ingen sporingscookies og alle 191 artikler flyttet over.",
  url: "https://marom.no",
  hideSiteLink: true,
  services: ["WordPress", "Blokktema", "WooCommerce", "Vipps-abonnement", "Personvern", "Hastighet"],
  image: `${IMG}/hero.webp`,
  imageAlt: "Solnedgang over Romsdalen sett fra Littlefjellet i Verma",
  quote: {
    text: "Høgst anbefalt! Reboot har vore ansvarleg for våre nettsider sidan starten, og det samarbeidet kjem absolutt til å halde fram. Profesjonell gjeng som leverer raskt, samt er ein trygg og hyggeleg samarbeidspartnar. Eg kan anbefale Reboot på det varmaste.",
    author: "Stig Bruksås, Magasin Romsdal",
  },
  gallery: [
    { src: `${IMG}/skjerm-1.webp`, browser: true, alt: "Forsiden til Magasin Romsdal med åpningssaken over hele skjermen" },
    { src: `${IMG}/skjerm-2.webp`, browser: true, alt: "Stor sak og karusell med flere saker på forsiden" },
    { src: `${IMG}/skjerm-3.webp`, browser: true, alt: "Rutenett med saker på forsiden" },
    { src: `${IMG}/skjerm-4.webp`, browser: true, alt: "Liste med flere saker nederst på forsiden" },
    { src: `${IMG}/skjerm-5.webp`, browser: true, alt: "Kategorisiden for Rauma" },
    { src: `${IMG}/andalsnes.webp`, alt: "Magasin Romsdal-logoen over fjorden og fjellene ved Åndalsnes" },
  ],
  content: (
    <>
      <p>
        Magasin Romsdal er et kulturmagasin på nynorsk om folk og kultur i
        Rauma og Romsdal. Vi har bygget nettsiden på nytt fra bunnen av, med
        eget tema og egen plugin. Redaktøren skal kunne skrive og publisere
        selv, abonnentene skal oppleve den som enkel og forutsigbar, og
        fotografiene skal få den plassen de fortjener.
      </p>

      <h2>Fra sidebygger til ett samlet tema</h2>
      <p>
        Den gamle siden var bygget med Elementor og flere tilleggsmoduler, så
        meny, bunntekst og uttrykk varierte fra side til side. Vi erstattet alt
        med ett skreddersydd blokktema. Nå ser hele magasinet likt ut, og
        redaktøren jobber i den vanlige WordPress-editoren.
      </p>

      <h2>Bilder fra kant til kant</h2>
      <p>
        Lange reportasjer får en egen mal med bilder over hele skjermen. Vi
        laget også en fotofortellingsblokk der bildene står stille og glir over
        i hverandre mens teksten ruller forbi. Forsiden styrer redaktøren selv,
        og samme sak dukker aldri opp to ganger.
      </p>

      <h2>Abonnement med Vipps</h2>
      <p>
        De fleste abonnentene har ikke passord, så både innlogging og kjøp går
        gjennom Vipps. Etter innlogging kommer leseren rett tilbake til
        artikkelen de var på.
      </p>
      <ul>
        <li>Kassen er bygget rundt Vipps, med første uke gratis</li>
        <li>Mislykkede fornyelser prøves på nytt automatisk, med e-post på nynorsk</li>
        <li>Abonnenter som betaler med kort får et enkelt tilbud om å bytte til Vipps</li>
      </ul>

      <h2>Personvern uten cookiebanner</h2>
      <p>
        Magasinet ville ha full kontroll på hva som samles inn. Siden setter
        ingen sporingscookies og henter ingenting fra andre domener, så det
        trengs ikke noe samtykkebanner. Visninger per artikkel telles på egen
        server, uten cookies og uten å lagre IP-adresser.
      </p>

      <h2>Alle artiklene ble med</h2>
      <p>
        Alle publiserte artikler ble flyttet over uten konvertering. Eldre
        artikler fra sidebyggeren får automatisk riktig avstand mellom bilder,
        titler og tekst, og vi kontrollerte hver eneste en på mobil og desktop.
      </p>
      <ul>
        <li>191 artikler flyttet over uten konvertering</li>
        <li>0 sporingscookies og 0 ressurser fra andre domener</li>
        <li>Ett tema i stedet for Elementor og fire tilleggsmoduler</li>
      </ul>

      <h2>Drift etter lansering</h2>
      <p>
        Vi drifter den nye siden videre.
        Betalinger og abonnement sjekkes daglig, og vi får varsel med en gang
        et abonnement og tilgangen til det ikke stemmer overens.
      </p>
    </>
  ),
}
