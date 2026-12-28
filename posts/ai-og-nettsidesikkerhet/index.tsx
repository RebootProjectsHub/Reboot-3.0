import type { Post } from "@/posts/types"
import { PostImage } from "@/components/post-image"
import { PostCta } from "@/components/post-cta"

const IMG = "/posts/ai-og-nettsidesikkerhet"

export const post: Post = {
  slug: "ai-og-nettsidesikkerhet",
  title: "Nettsidesikkerhet for små bedrifter",
  metaTitle: "AI og nettsidesikkerhet",
  category: "Kunstig intelligens",
  date: "28. desember 2026",
  dateISO: "2026-12-28",
  excerpt: "AI har ikke skapt nye typer angrep på vanlige nettsider, men de kjente går raskere. Se hva tallene sier og fem ting en liten bedrift bør ha på plass.",
  image: `${IMG}/featured.webp`,
  thumbnail: `${IMG}/thumb.webp`,
  imageAlt: "Rødt og hvitt fyrtårn med hvite hus på et skjær i havet, med fjell i bakgrunnen. Foto: Vidar Nordli-Mathisen / Unsplash",
  content: (
    <>
      <p>
        AI har ikke skapt nye typer angrep på vanlige bedriftsnettsider. Det har gjort
        de kjente angrepene raskere og billigere. Tiden fra et sikkerhetshull blir kjent
        til noen utnytter det krymper og derfor betyr faste rutiner mer enn før.
      </p>

      <h2>Hullene blir funnet og utnyttet raskere</h2>
      <p>
        Angrep på små nettsider er sjelden personlige. Roboter går gjennom store mengder
        nettsider og leter etter programvare med kjente hull. Finner de et hull prøver de
        det, enten nettsiden tilhører en frisør eller et konsern.
      </p>
      <p>
        Det er mange hull å lete etter. Sikkerhetsselskapet{" "}
        <a href="https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/" target="_blank" rel="noopener noreferrer">
          Patchstack
        </a>{" "}
        registrerte 11&nbsp;334 nye sårbarheter rundt WordPress i 2025. Det er 42% flere
        enn{" "}
        <a href="https://patchstack.com/whitepaper/state-of-wordpress-security-in-2025/" target="_blank" rel="noopener noreferrer">
          året før
        </a>{" "}
        da tallet var 7&nbsp;966. Hele 91% lå i utvidelser, også kalt plugins. Bare 6 lå i
        selve WordPress. For 46% av hullene fantes det ingen oppdatering da de ble
        offentlig kjent.
      </p>
      <p>
        Farten er det som bør få deg til å følge med. Ifølge Patchstack blir omtrent
        halvparten av de alvorligste sårbarhetene utnyttet innen 24 timer. Analyseselskapet{" "}
        <a href="https://www.vulncheck.com/blog/state-of-exploitation-1h-2026" target="_blank" rel="noopener noreferrer">
          VulnCheck
        </a>{" "}
        ser på all slags programvare og finner samme retning. Mediantiden fra en sårbarhet
        blir publisert til den er kjent utnyttet falt fra 120 dager i 2025 til 80 dager i
        første halvår 2026. En tredel av de utnyttede sårbarhetene lå i publiseringssystemer
        som WordPress.
      </p>
      <p>
        AI hjelper også dem som forsvarer nettsidene med å finne og tette hull. Og tallene
        gir ingen grunn til panikk: Av 1&nbsp;061 sårbarheter funnet med hjelp av AI kunne
        VulnCheck bekrefte at 14 var utnyttet i virkelige angrep.
      </p>

      <PostImage src={`${IMG}/1.webp`} alt="Gamle nøkler som henger tett i tett på en hvit vegg" />

      <h2>Norske myndigheter har hevet risikonivået</h2>
      <p>
        27. oktober 2026 hevet Nasjonal sikkerhetsmyndighet{" "}
        <a href="https://nsm.no/aktuelt/nsm-hever-det-nasjonale-cyberrisikonivaet-til-hoyt" target="_blank" rel="noopener noreferrer">
          det nasjonale cyberrisikonivået til høyt
        </a>
        . Det er nest øverst på en skala med fem trinn. NSM viser til en kraftig økning i
        vellykkede angrep mot norske bedrifter og{" "}
        <a href="https://www.regjeringen.no/no/aktuelt/regjeringen-styrker-digital-sikkerhet-i-naringslivet/id3194200/" target="_blank" rel="noopener noreferrer">
          advarer om at AI kan øke tempoet og omfanget
        </a>
        .
      </p>
      <p>
        NSM skrev samtidig at slik bruk av AI ennå ikke var dokumentert i Norge. Vurderingen
        gjelder norske virksomheter generelt og ikke små nettsider spesielt. Men lærdommen
        er den samme for alle: Kjente hull må tettes raskt.
      </p>

      <h2>Nettsider og apper laget med AI-verktøy har egne svakheter</h2>
      <p>
        Verktøy som Lovable og v0 er fine for å komme i gang. Du kan teste en idé på en
        ettermiddag og vise den til kunder samme uke. Men verktøyet lager det du ber om og
        få ber om tilgangskontroll.
      </p>
      <p>
        I 2025 undersøkte en sikkerhetsforsker{" "}
        <a href="https://mattpalmer.io/posts/statement-on-CVE-2025-48757/" target="_blank" rel="noopener noreferrer">
          1&nbsp;645 prosjekter laget med Lovable
        </a>
        . I 170 av dem var databasen ikke godt nok sikret.{" "}
        <a href="https://www.semafor.com/article/05/29/2025/the-hottest-new-vibe-coding-startup-lovable-is-a-sitting-duck-for-hackers" target="_blank" rel="noopener noreferrer">
          Uvedkommende kunne hente ut opplysninger
        </a>{" "}
        som navn og e-postadresser. Slike feil synes ikke på skjermen. Siden ser ferdig ut
        og virker som den skal.
      </p>
      <p>
        En enkel presentasjonsside uten innlogging har lite å lekke. Lagrer løsningen
        kundedata bør noen som kan sikkerhet se over den før den åpnes for andre.
      </p>

      <h2>Hva betyr dette for en liten bedrift?</h2>
      <p>Du trenger ikke avansert utstyr. Disse fem tingene dekker det meste:</p>
      <ol>
        <li>
          <strong>Oppdater hver måned.</strong> Kommer det varsel om en kjent sårbarhet i
          noe du bruker bør det skje med en gang.
        </li>
        <li>
          <strong>Bruk færre utvidelser.</strong> Det er der de fleste hullene er. Slett dem
          du ikke bruker.
        </li>
        <li>
          <strong>Ta backup hver dag.</strong> Test også at den kan legges tilbake.
        </li>
        <li>
          <strong>Slå på tofaktor og ha få administratorer.</strong> Fjern brukerne til folk
          som har sluttet.
        </li>
        <li>
          <strong>Gi én navngitt person ansvaret.</strong> Når alle tror at noen andre følger
          med er det ingen som gjør det.
        </li>
      </ol>
      <p>
        Får du varsler du ikke forstår kan du lese{" "}
        <a href="/sporsmal/wordpress-oppdateringer-og-sarbarheter/">
          hvilke WordPress-varsler som er farlige
        </a>
        .
      </p>

      <PostImage src={`${IMG}/2.webp`} alt="Kvinne med målebånd rundt halsen som jobber på en bærbar PC i et syatelier" />

      <h2>Hva gjør du hvis du ikke vil følge med på dette selv?</h2>
      <p>
        Da setter du det bort til noen som gjør det fast. Vi har samlet hva som må være på
        plass og hva du bør spørre en leverandør om på siden om{" "}
        <a href="/sporsmal/hjelp-med-sikkerhet-wordpress-oslo/">
          hjelp med sikkerheten på WordPress-nettsiden
        </a>
        . Er du usikker på om det er verdt pengene kan du lese{" "}
        <a href="/sporsmal/trenger-jeg-driftsavtale/">
          når du trenger en driftsavtale og når du klarer deg uten
        </a>
        .
      </p>

      <h2>Vanlige spørsmål</h2>
      <h3>Er WordPress utrygt?</h3>
      <p>
        Nei. Selve WordPress er sjelden problemet. I 2025 ble det funnet 6 sårbarheter i
        kjernen og Patchstack vurderte dem som lite alvorlige. Risikoen ligger i utvidelser
        som ikke blir oppdatert.
      </p>
      <h3>Er en nettside laget med AI utrygg?</h3>
      <p>
        Ikke nødvendigvis. En enkel side uten innlogging og kundedata har lav risiko. Har den
        database, brukere eller betaling bør noen sjekke sikkerheten før den publiseres.
      </p>
      <h3>Er små bedrifter egentlig interessante for hackere?</h3>
      <p>
        Ja, fordi angrepene er automatiske. Robotene ser etter kjente hull og bryr seg ikke
        om hvor stor bedriften er.
      </p>
      <PostCta
        eyebrow="Drift og vedlikehold"
        title="La noen andre følge med på oppdateringene"
        text="Driftsavtalene våre inkluderer månedlige oppdateringer, daglig backup, hosting og overvåking av oppetid døgnet rundt."
        primary={{ href: "/tjenester/#vedlikehold-og-support", label: "Se driftsavtalene" }}
        secondary={{ href: "/kontakt/", label: "Kontakt oss" }}
      />
    </>
  ),
}
