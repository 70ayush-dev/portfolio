import {
  BitsText,
  BitsControl,
  AnimatedSection,
} from "../components/reactbits/experience";
import { identity, projects } from "../data/portfolio";
import { Navigation, Footer, Tags, Arrow } from "../components/platform-layout";
import AnimatedMascot from "../components/animated-mascot";

export const hireFaqsDe: [string, string][] = [
  [
    "Kann ich Ayush Singh als TYPO3-Freelancer beauftragen?",
    "Persönliche Projektanfragen sind per E-Mail willkommen und werden im Einzelfall geprüft. Ayush Singh arbeitet aktuell als PHP- & TYPO3-Entwickler bei NET2TYPO Web Services und hat über 3 Jahre Erfahrung mit europäischen Kunden; persönliche Anfragen sind von seinem Arbeitgeber getrennt. Senden Sie einfach Umfang und Zeitrahmen Ihres Projekts, um die Verfügbarkeit zu prüfen.",
  ],
  [
    "Kann ein TYPO3-Freelancer CRM-, ERP- oder SAP-Schnittstellen bauen?",
    "Ja — Ayush entwickelt TYPO3-Schnittstellen zu CRM-, ERP-, DAM- und weiteren Fremdsystemen über REST-APIs und Webhooks, mit Warteschlange und Wiederholungen, damit keine Anfrage verloren geht. Die Anleitung zur TYPO3-CRM-Schnittstelle und die Fallstudie zum TYPO3-CRM-System auf dieser Website zeigen Muster und Praxisbeispiel.",
  ],
  [
    "Mit welchen TYPO3-Versionen arbeitet Ayush?",
    "Mit TYPO3 v11 bis v14 LTS — inklusive eigener Extensions, Content Blocks, Fluid-Templates, Composer-Setups, Backend-Modulen, Scheduler-Tasks, Site Packages, APIs und Upgrades zwischen Hauptversionen.",
  ],
  [
    "Wo sitzt Ayush Singh und arbeitet er remote für Europa?",
    "In Bhavnagar, Gujarat, Indien. Er arbeitet remote für Kunden und Teams in Deutschland, in ganz Europa, in Indien und weltweit — der Großteil seiner TYPO3-Projekte waren deutsche Websites.",
  ],
  [
    "Welche PHP-Entwicklung bietet Ayush an?",
    "PHP-Backend-Entwicklung für TYPO3 und andere CMS, REST-API-Anbindungen, Datenimport- und ETL-Pipelines, CRM-Backend-Module sowie KI-/RAG-Automatisierung rund um Website-Inhalte.",
  ],
  [
    "Was kostet ein TYPO3-Freelancer bei Ayush Singh?",
    "Persönliche Projektarbeit liegt bei 12–15 € pro Stunde, je nach Aufgabe verhandelbar. Der genaue Preis hängt von Umfang, TYPO3-Version und Zeitrahmen ab — senden Sie einfach eine kurze Projektbeschreibung für eine ehrliche Einschätzung.",
  ],
  [
    "Wie kontaktiere ich Ayush Singh für ein TYPO3- oder PHP-Projekt?",
    "Per E-Mail an hello@ayush404.in oder über LinkedIn (linkedin.com/in/ayush-singh-dev) — am besten mit kurzer Projektbeschreibung, TYPO3-Version, Zeitrahmen und gewünschtem Ergebnis.",
  ],
];

const leistungen = [
  ["TYPO3-Extension-Entwicklung", "Eigene TYPO3-Extensions, Backend-Module, Scheduler-Tasks und Site Packages — über 10 eigene Extensions in Produktionsprojekten für europäische Kunden.", ["TYPO3 v11–v14", "PHP", "Fluid"]],
  ["TYPO3-Upgrades & Migrationen", "Upgrade zwischen TYPO3-Hauptversionen (v11 bis v14) bei erhaltenen Inhalten, Extensions und Redaktions-Workflows, inklusive Composer-Abhängigkeiten und Upgrade-Wizards.", ["TYPO3-Upgrade", "Composer", "Migration"]],
  ["TYPO3-CRM- & System-Schnittstellen", "Anbindung von TYPO3 an CRM-, ERP- und externe Systeme über REST-APIs — wie im TYPO3-CRM-System mit Authentifizierung, eigenen Modulen und datenbankgestützten Dashboards.", ["TYPO3 CRM Schnittstelle", "REST-APIs"]],
  ["Content Blocks & Headless TYPO3", "Wiederverwendbare TYPO3 Content Blocks, über eine API-/Datenschicht an Nuxt- und Vue-Komponenten angebunden — pflegbares CMS für Redakteure, wiederverwendbare Interfaces für Frontend-Teams.", ["Content Blocks", "Nuxt", "Vue"]],
  ["PHP-Entwicklung & Datenpipelines", "PHP-Entwicklung über TYPO3 hinaus: Backend-Services, Datenimport-Pipelines mit über 300.000 verarbeiteten Datensätzen und Produktions-Debugging auf Datenbank-, Server- und Anwendungsebene.", ["PHP", "MySQL", "ETL"]],
  ["KI, RAG & Automatisierung", "RAG-basierte KI-Chatbots auf Basis von TYPO3-Inhalten, KI-gestützte E-Mail- und Anfrage-Automatisierung und Entwickler-Tools gegen repetitive manuelle Arbeit.", ["RAG", "LLM", "Automatisierung"]],
  ["Technisches SEO, AEO & GEO", "Suchmaschinenfreundliche Plattform-Architektur: Crawlbarkeit, Sitemaps, Canonicals, strukturierte Daten (Schema.org JSON-LD), fragebasierte Inhalte für Antwortmaschinen und llms.txt für KI-Systeme.", ["Technisches SEO", "AEO", "GEO"]],
] as const;

export function GermanHome() {
  return (
    <>
      <a className="skip-link" href="#main">Zum Inhalt springen</a>
      <Navigation />
      <main id="main" className="case-study section">
        <BitsText as="h1">TYPO3-Entwickler &amp; PHP-Entwickler<span className="accent">.</span></BitsText>
        <BitsText as="p" className="case-subtitle">
          Ayush Singh ist TYPO3-Entwickler und PHP-Entwickler in Bhavnagar,
          Gujarat, Indien, und arbeitet remote für Teams in Deutschland, in
          ganz Europa und weltweit. Über 3 Jahre Berufserfahrung als
          aktuell PHP- &amp; TYPO3-Entwickler bei NET2TYPO Web Services — spezialisiert auf TYPO3 v11–v14, eigene Extensions,
          Migrationen, CRM-Schnittstellen und KI-/RAG-Automatisierung.
          Persönliche Projektanfragen sind willkommen, werden einzeln
          geprüft und sind von seinem Arbeitgeber getrennt.
        </BitsText>
        <BitsControl as="a" className="button primary" href="/de/typo3-entwickler/">
          TYPO3-Entwickler beauftragen <Arrow />
        </BitsControl>{" "}
        <BitsControl as="a" className="text-link" href="/">
          English version <Arrow />
        </BitsControl>
        <AnimatedSection className="case-section">
          <BitsText as="h2">Leistungen</BitsText>
          {leistungen.map(([title, text, tags]) => (
            <article key={title}>
              <BitsText as="h3">{title}</BitsText>
              <BitsText as="p">{text}</BitsText>
              <Tags values={[...tags]} />
            </article>
          ))}
        </AnimatedSection>
        <AnimatedSection className="case-section">
          <BitsText as="h2">Ausgewählte TYPO3-Projekte</BitsText>
          {projects.filter((p) => p.technologies.some((t) => t.includes("TYPO3"))).map((project) => (
            <article key={project.slug}>
              <BitsText as="h3"><a href={`/work/${project.slug}/`}>{project.title}</a></BitsText>
              <BitsText as="p">{project.description}</BitsText>
            </article>
          ))}
          <BitsControl as="a" className="text-link" href="/work/">Alle Projekte ansehen (Englisch) <Arrow /></BitsControl>
        </AnimatedSection>
        <div className="case-next">
          <BitsText as="h2">TYPO3- oder PHP-Projekt geplant?</BitsText>
          <BitsControl as="a" className="button primary" href={`mailto:${identity.email}`}>
            {identity.email} <Arrow />
          </BitsControl>
        </div>
      </main>
      <Footer />
      <AnimatedMascot />
    </>
  );
}

export function GermanHire() {
  return (
    <>
      <a className="skip-link" href="#main">Zum Inhalt springen</a>
      <Navigation />
      <main id="main" className="case-study section">
        <BitsText as="h1">TYPO3-Freelancer beauftragen<span className="accent">.</span></BitsText>
        <BitsText as="p" className="case-subtitle">
          Ayush Singh ist TYPO3-Freelancer und PHP-Entwickler in Bhavnagar,
          Gujarat, Indien, remote für Deutschland und Europa tätig. Über 3
          Jahre Erfahrung mit europäischen Kunden, aktuell bei NET2TYPO Web
          Services. Persönliche Projektanfragen sind willkommen und werden
          im Einzelfall geprüft, getrennt von seinem Arbeitgeber — senden
          Sie einfach Umfang und Zeitrahmen Ihres
          Projekts. Persönliche Projektarbeit: 12–15 € pro Stunde, je nach
          Aufgabe verhandelbar.
        </BitsText>
        <BitsControl as="a" className="button primary" href={`mailto:${identity.email}`}>
          E-Mail: {identity.email} <Arrow />
        </BitsControl>{" "}
        <BitsControl as="a" className="text-link" href="/hire-typo3-developer/">
          English version <Arrow />
        </BitsControl>
        <AnimatedSection className="case-section">
          <BitsText as="h2">TYPO3- &amp; PHP-Leistungen</BitsText>
          {leistungen.map(([title, text, tags]) => (
            <article key={title}>
              <BitsText as="h3">{title}</BitsText>
              <BitsText as="p">{text}</BitsText>
              <Tags values={[...tags]} />
            </article>
          ))}
        </AnimatedSection>
        <AnimatedSection className="case-section">
          <BitsText as="h2">Standort &amp; Remote-Arbeit</BitsText>
          <BitsText as="p">
            Standort Bhavnagar, Gujarat, Indien — remote für europäische und
            deutsche Kunden, für Teams in Indien und weltweit. Wer einen
            TYPO3-Freelancer in Indien, einen PHP-Entwickler in Gujarat oder
            einen Remote-TYPO3-Entwickler für ein europäisches Team sucht,
            findet hier die direkte Übersicht zu Leistungen, Erfahrung und
            Kontakt.
          </BitsText>
        </AnimatedSection>
        <AnimatedSection className="case-section">
          <BitsText as="h2">Häufige Fragen</BitsText>
          {hireFaqsDe.map(([q, a]) => (
            <article key={q}>
              <BitsText as="h3">{q}</BitsText>
              <BitsText as="p">{a}</BitsText>
            </article>
          ))}
        </AnimatedSection>
        <div className="case-next">
          <BitsText as="h2">TYPO3- oder PHP-Projekt besprechen?</BitsText>
          <BitsControl as="a" className="button primary" href={`mailto:${identity.email}`}>
            Ayush Singh kontaktieren <Arrow />
          </BitsControl>{" "}
          <BitsControl as="a" className="text-link" href={identity.linkedin}>LinkedIn <Arrow /></BitsControl>
        </div>
      </main>
      <Footer />
      <AnimatedMascot />
    </>
  );
}
