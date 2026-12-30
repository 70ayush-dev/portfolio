import { BitsText, AnimatedSection } from "../components/reactbits/experience";
import { identity } from "../data/portfolio";
import { Navigation, Footer } from "../components/platform-layout";

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main" className="case-study section">
        <BitsText as="h1">{title}<span className="accent">.</span></BitsText>
        {children}
      </main>
      <Footer />
    </>
  );
}

export function PrivacyEn() {
  return (
    <Shell title="Privacy Policy">
      <AnimatedSection className="case-section">
        <BitsText as="h2">Who is responsible</BitsText>
        <BitsText as="p">
          Ayush Singh, freelance TYPO3 &amp; PHP developer, Bhavnagar, Gujarat,
          India — {identity.email}. This is a personal freelance portfolio
          website. I do not publish a postal address; please contact me by
          email.
        </BitsText>
        <BitsText as="h2">Cookies &amp; analytics</BitsText>
        <BitsText as="p">
          Google Analytics (measurement ID G-X4N7T1QCHE) and Microsoft Clarity
          are loaded only after you click “Accept” in the consent banner. If
          you reject, no analytics script is loaded and no analytics cookies
          are set. Google Analytics data is processed by Google; IP
          anonymisation is enabled. Microsoft Clarity helps me understand how
          visitors use the site through heatmaps and session replay (recordings
          of page interactions); it sets the cookies _clck and _clsk and data
          is processed by Microsoft — see the{" "}
          <a href="https://privacy.microsoft.com/en-us/privacystatement">
            Microsoft Privacy Statement
          </a>
          . You can change or withdraw your choice any time via “Cookie
          settings” in the footer; withdrawal stops further analytics loading.
        </BitsText>
        <BitsText as="h2">Essential local storage</BitsText>
        <BitsText as="p">
          Your theme preference (light/dark) and your cookie choice are stored
          in your browser’s local storage. The mascot chat stores a short-lived
          rate-limit counter in session storage. These are necessary for the
          features you use and are not used for tracking or advertising.
        </BitsText>
        <BitsText as="h2">Fonts &amp; third parties</BitsText>
        <BitsText as="p">
          Fonts are self-hosted; no Google Fonts requests are made. External
          links (GitHub, LinkedIn, YouTube) load only when you click them. The
          mascot chat sends the messages you type to this site’s chat API to
          generate a reply; do not enter sensitive personal data there.
        </BitsText>
        <BitsText as="h2">Hosting &amp; server logs</BitsText>
        <BitsText as="p">
          The site is hosted on GitHub Pages behind Cloudflare. Those providers
          process technical request data (IP address, time, requested page) to
          deliver and secure the site, under their own privacy policies.
        </BitsText>
        <BitsText as="h2">Your rights</BitsText>
        <BitsText as="p">
          You may request access to, correction or deletion of personal data
          concerning you, and withdraw consent at any time with effect for the
          future, by emailing {identity.email}. EU/EEA visitors also have the
          right to complain to a supervisory authority.
        </BitsText>
      </AnimatedSection>
    </Shell>
  );
}

export function DatenschutzDe() {
  return (
    <Shell title="Datenschutzerklärung">
      <AnimatedSection className="case-section">
        <BitsText as="h2">Verantwortlicher</BitsText>
        <BitsText as="p">
          Ayush Singh, freiberuflicher TYPO3- &amp; PHP-Entwickler, Bhavnagar,
          Gujarat, Indien — {identity.email}. Dies ist eine persönliche
          Portfolio-Website. Eine Postanschrift wird nicht veröffentlicht;
          bitte kontaktieren Sie mich per E-Mail.
        </BitsText>
        <BitsText as="h2">Cookies &amp; Analyse</BitsText>
        <BitsText as="p">
          Google Analytics (Mess-ID G-X4N7T1QCHE) und Microsoft Clarity werden
          nur geladen, wenn Sie im Einwilligungsbanner auf „Akzeptieren“
          klicken (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TTDSG). Bei
          Ablehnung wird kein Analyse-Skript geladen und keine Analyse-Cookies
          gesetzt. Die IP-Anonymisierung ist bei Google Analytics aktiviert;
          die Verarbeitung erfolgt durch Google. Microsoft Clarity hilft mir,
          über Heatmaps und Sitzungsaufzeichnungen (Aufzeichnungen von
          Seiteninteraktionen) zu verstehen, wie Besucher die Website nutzen;
          dabei werden die Cookies _clck und _clsk gesetzt und Daten durch
          Microsoft verarbeitet — siehe die{" "}
          <a href="https://privacy.microsoft.com/de-de/privacystatement">
            Microsoft-Datenschutzerklärung
          </a>
          . Ihre Auswahl können Sie jederzeit über „Cookie-Einstellungen“ im
          Footer ändern oder widerrufen; der Widerruf stoppt weiteres Laden
          der Analyse-Tools.
        </BitsText>
        <BitsText as="h2">Notwendige lokale Speicherung</BitsText>
        <BitsText as="p">
          Theme-Einstellung (hell/dunkel) und Ihre Cookie-Auswahl werden im
          lokalen Speicher Ihres Browsers abgelegt. Der Maskottchen-Chat speichert
          einen kurzlebigen Rate-Limit-Zähler im Session Storage. Diese
          Speicherung ist für die genutzten Funktionen notwendig und dient
          keinem Tracking und keiner Werbung.
        </BitsText>
        <BitsText as="h2">Schriften &amp; Dritte</BitsText>
        <BitsText as="p">
          Schriften werden selbst gehostet; es erfolgen keine Anfragen an Google
          Fonts. Externe Links (GitHub, LinkedIn, YouTube) werden nur beim
          Anklicken geladen. Nachrichten an den Maskottchen-Chat werden zur
          Antwortgenerierung an die Chat-API dieser Website gesendet — bitte
          keine sensiblen personenbezogenen Daten eingeben.
        </BitsText>
        <BitsText as="h2">Hosting &amp; Server-Logs</BitsText>
        <BitsText as="p">
          Die Website wird auf GitHub Pages hinter Cloudflare gehostet. Diese
          Anbieter verarbeiten technische Anfragedaten (IP-Adresse, Zeitpunkt,
          aufgerufene Seite) zur Auslieferung und Absicherung der Website nach
          ihren eigenen Datenschutzerklärungen.
        </BitsText>
        <BitsText as="h2">Ihre Rechte</BitsText>
        <BitsText as="p">
          Sie haben Rechte auf Auskunft, Berichtigung, Löschung,
          Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch
          sowie das Recht, eine Einwilligung jederzeit mit Wirkung für die
          Zukunft zu widerrufen. Kontakt: {identity.email}. Außerdem besteht
          ein Beschwerderecht bei einer Aufsichtsbehörde.
        </BitsText>
      </AnimatedSection>
    </Shell>
  );
}

export function Impressum() {
  return (
    <Shell title="Impressum">
      <AnimatedSection className="case-section">
        <BitsText as="h2">Angaben gemäß § 5 DDG</BitsText>
        <BitsText as="p">
          Ayush Singh
          <br />
          Freiberuflicher TYPO3- &amp; PHP-Entwickler (Einzelperson)
          <br />
          Bhavnagar, Gujarat, Indien
        </BitsText>
        <BitsText as="p">
          Es wird keine Postanschrift veröffentlicht. Keine USt-IdNr. und
          keine GSTIN vorhanden.
        </BitsText>
        <BitsText as="h2">Kontakt</BitsText>
        <BitsText as="p">E-Mail: {identity.email}</BitsText>
        <BitsText as="h2">Verantwortlich für den Inhalt</BitsText>
        <BitsText as="p">
          Ayush Singh, Bhavnagar, Gujarat, Indien — Kontakt per E-Mail wie
          oben.
        </BitsText>
      </AnimatedSection>
    </Shell>
  );
}
