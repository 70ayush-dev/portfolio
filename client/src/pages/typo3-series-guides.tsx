import { useEffect, useState } from "react";
import { Navigation, Footer, Arrow } from "../components/platform-layout";
import { BitsText, BitsControl } from "../components/reactbits/experience";
import { Copy, Check, Link2, Share2, Sparkles, Layers, Zap, ShieldCheck } from "lucide-react";

type Section = { id: string; tag: string; title: string; body: string[]; code?: [string, string]; steps?: [string, string][]; callout?: string };
type Guide = { badge: string; title: string; lead: string; meta: string; url: string; shareTitle: string; prompt: string; sections: Section[]; faqs: [string,string][]; ctaTitle: string; cta: string; de?: boolean; updated?: string };
const CLUSTER_EN: [string,string][] = [["TYPO3 upgrade & migration","/lab/typo3-upgrade-migration/"],["TYPO3 schema JSON-LD","/lab/typo3-schema-json-ld/"],["TYPO3 SEO, AEO & GEO","/lab/typo3-seo-aeo-geo/"],["Search Console, Bing, Yandex & IndexNow","/lab/typo3-search-console-indexnow/"],["TYPO3 CRM integration","/lab/typo3-crm-integration/"],["TYPO3 performance & Core Web Vitals","/lab/typo3-performance-core-web-vitals/"],["TYPO3 security hardening","/lab/typo3-security-hardening-checklist/"],["TYPO3 forms spam & GDPR","/lab/typo3-forms-spam-protection-gdpr/"],["TYPO3 multilingual & hreflang","/lab/typo3-multilingual-hreflang-guide/"]];
const CLUSTER_DE: [string,string][] = [["TYPO3-Update & Migration","/de/typo3-update-migration/"],["TYPO3 Schema JSON-LD","/de/typo3-schema-json-ld/"],["TYPO3 SEO, AEO & GEO","/de/typo3-seo-aeo-geo/"],["Search Console, Bing, Yandex & IndexNow","/de/typo3-search-console-indexnow/"],["TYPO3-CRM-Schnittstelle","/de/typo3-crm-schnittstelle/"]];
function CodeBlock({ title, code }: { title: string; code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="code-block-card">
      <div className="code-block-header"><span>{title}</span>
        <button type="button" className="mascot-copy-btn" aria-label={copied ? "Copied" : `Copy ${title}`}
          onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
          {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
        </button></div>
      <pre className="code-block-content"><code>{code}</code></pre>
    </div>
  );
}
function ShareBar({ url, title, de }: { url: string; title: string; de?: boolean }) {
  const [copied, setCopied] = useState(false);
  const text = encodeURIComponent(title), u = encodeURIComponent(url);
  const links = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?text=${text}&url=${u}`, icon: "𝕏" },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: "in" },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${text}%20${u}`, icon: "✆" },
  ];
  return (
    <div className="blog-share" aria-label={de ? "Anleitung teilen" : "Share this guide"}>
      <span className="blog-share-label"><Share2 size={16} /> {de ? "Anleitung teilen" : "Share this guide"}</span>
      {links.map((l) => (<a key={l.label} className="blog-share-btn" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}><span aria-hidden="true">{l.icon}</span></a>))}
      <button type="button" className="blog-share-btn blog-share-copy" aria-label="Copy link"
        onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
        {copied ? <Check size={16} /> : <Link2 size={16} />} {copied ? (de ? "Kopiert" : "Copied") : (de ? "Link kopieren" : "Copy link")}
      </button>
    </div>
  );
}
function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => { const el = document.documentElement; const max = el.scrollHeight - el.clientHeight; setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="blog-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}


function FaqList({ faqs }: { faqs: [string,string][] }) {
  return (<div className="guide-steps-list">{faqs.map(([q,a]) => (
    <div className="guide-step-item" key={q}><span className="step-num">Q</span><div>
      <BitsText as="h3">{q}</BitsText><p>{a}</p></div></div>))}</div>);
}
function GuidePage({ g }: { g: Guide }) {
  const toc: [string,string][] = [["ai-prompt", g.de ? "Schnellweg: KI-Prompt" : "Fast way: AI prompt"], ...g.sections.map((s): [string,string] => [s.id, s.title]), ["faq","FAQ"]];
  const cluster = (g.de ? CLUSTER_DE : CLUSTER_EN).filter(([,u]) => !g.url.endsWith(u));
  return (<><Navigation /><main id="main" className="guide-page">
    <header className="guide-hero">
      <div className="guide-hero-badge"><span>{g.badge}</span><span>TYPO3 SERIES · EN + DEUTSCH</span></div>
      <BitsText as="h1" className="guide-title">{g.title}</BitsText>
      <p className="guide-lead">{g.lead}</p>
      <div className="guide-meta-strip"><span>{g.de ? "Anleitung von Ayush Singh" : "Engineering fieldguide by Ayush Singh"}</span><span>·</span><span>{g.meta}</span><span>·</span><span>{g.de ? "Aktualisiert 30. Dez. 2026" : `Updated ${g.updated ?? "30 Dec 2026"}`}</span></div>
      <ShareBar de={g.de} url={g.url} title={g.shareTitle} />
    </header>
    <ReadingProgress />
    <nav className="blog-toc" aria-label={g.de ? "Auf dieser Seite" : "On this page"}><span>{g.de ? "Auf dieser Seite" : "On this page"}</span>{toc.map(([id,label]) => (<a key={id} href={`#${id}`}>{label}</a>))}</nav>
    <section className="section guide-section" id="ai-prompt">
      <div className="guide-step-tag">⚡ {g.de ? "SCHNELLWEG" : "FAST WAY"}</div>
      <BitsText as="h2">{g.de ? "Diesen Prompt an Ihre KI geben." : "Paste this prompt to your AI."}</BitsText>
      <p className="guide-body">{g.de ? "Keine Lust, die ganze Anleitung zu lesen? Kopieren Sie diesen Prompt in Ihren KI-Coding-Assistenten — er liest diese Seite und arbeitet die Schritte mit Ihnen ab. Lieber selbst machen? Die vollständige manuelle Anleitung steht direkt darunter." : "Don’t want to read the whole guide? Copy this prompt into your AI coding assistant — it will read this page and work through the steps with you. Prefer doing it yourself? The full manual guide is right below."}</p>
      <CodeBlock title={g.de ? "Copy-Paste-Prompt für Ihre KI" : "Copy-paste prompt for your AI"} code={g.prompt} />
    </section>
    {g.sections.map((s) => (
      <section className="section guide-section" id={s.id} key={s.id}>
        <div className="guide-step-tag">{s.tag}</div>
        <BitsText as="h2">{s.title}</BitsText>
        {s.body.map((b,i) => <p className="guide-body" key={i}>{b}</p>)}
        {s.steps && <div className="guide-steps-list">{s.steps.map(([t,b],i) => (
          <div className="guide-step-item" key={t}><span className="step-num">{i+1}</span><div><BitsText as="h3">{t}</BitsText><p>{b}</p></div></div>))}</div>}
        {s.code && <CodeBlock title={s.code[0]} code={s.code[1]} />}
        {s.callout && <div className="blog-callout"><ShieldCheck size={16} /> {s.callout}</div>}
      </section>))}
    <section className="section guide-section" id="faq">
      <div className="guide-step-tag">FAQ</div>
      <BitsText as="h2">{g.de ? "Häufige Fragen." : "Frequently asked questions."}</BitsText>
      <FaqList faqs={g.faqs} />
      <ShareBar de={g.de} url={g.url} title={g.shareTitle} />
      <div className="guide-cta-box">
        <BitsText as="h2">{g.ctaTitle}</BitsText>
        <p className="guide-body">{g.cta}</p>
        <p className="guide-body">{g.de ? "Mehr aus der TYPO3-Serie: " : "More from the TYPO3 series: "}{cluster.map(([label,u],i) => (<span key={u}>{i>0 ? " · " : ""}<a className="text-link" href={u}>{label}</a></span>))}</p>
        <div className="guide-cta-actions">
          <BitsControl as="a" className="button primary" href={g.de ? "/de/typo3-entwickler/" : "/hire-typo3-developer/"}>{g.de ? "TYPO3-Entwickler beauftragen" : "Hire a TYPO3 Developer"} <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/lab/">{g.de ? "Alle Lab-Anleitungen" : "All lab guides"} <Arrow /></BitsControl>
        </div>
      </div>
    </section>
  </main><Footer /></>);
}
const promptFor = (url: string, taskEn: string, taskDe: string, de?: boolean) => de
  ? `Lies zuerst diese Anleitung: ${url}\n\n${taskDe}\n\n1. Frag mich nach TYPO3-Version, Umgebung (lokal/Staging/Produktion) und Ziel, bevor du etwas änderst.\n2. Prüfe den Ist-Zustand und zeig mir den Plan. Warte auf mein OK.\n3. Arbeite nur auf Staging oder einer Kopie, nie direkt auf Produktion. Erkläre jeden Befehl in einer Zeile.\n4. Nutze vorhandene, gepflegte TYPO3-Extensions und Core-Features statt Eigenbau.\n5. Verifiziere das Ergebnis im Frontend-Quelltext und mit den in der Anleitung genannten Tests.\n6. Stopp vor allem Zerstörerischen, Kostenpflichtigen oder Produktionsänderungen. Nie Zugangsdaten ausgeben oder committen.\n7. Fasse am Ende zusammen, was geändert wurde und was ich manuell prüfen muss.`
  : `Read this guide first: ${url}\n\n${taskEn}\n\n1. Ask me my TYPO3 version, environment (local/staging/production) and goal before changing anything.\n2. Audit the current state and show me the plan. Wait for my OK.\n3. Work only on staging or a copy, never directly on production. Explain each command in one line.\n4. Use existing, maintained TYPO3 extensions and core features instead of building custom tools.\n5. Verify the result in the frontend source and with the tests named in the guide.\n6. Stop before anything destructive, paid, or production-changing. Never print or commit credentials.\n7. When done, summarise what changed and what I must check manually.`;

export const SCHEMA_FAQS_EN: [string,string][] = [
 ["Which TYPO3 extension adds schema JSON-LD?", "EXT:schema (Composer package brotkrueml/schema) is the established choice. Current 4.x releases support TYPO3 v13 and v14 LTS; older 3.x releases cover v11 to v13. It embeds structured data as JSON-LD and can be checked in the Admin Panel."],
 ["Does schema markup guarantee rich results?", "No. Valid structured data makes a page eligible for rich results and helps search and AI systems understand it, but Google decides what to display. Mark up only content that is visible and true on the page."],
 ["Which schema types should a TYPO3 site have first?", "Organization or LocalBusiness and WebSite site-wide, BreadcrumbList on inner pages, and Article, FAQPage, HowTo, Product or Event only where that content genuinely exists."],
 ["Can I add aggregateRating from Google reviews?", "Be careful: reviews collected on a third-party platform are not automatically eligible as your own rating markup. Only mark up ratings that belong to the entity and follow the search engine's review snippet policies."],
];
export const SCHEMA_FAQS_DE: [string,string][] = [
 ["Welche TYPO3-Extension fügt Schema JSON-LD hinzu?", "EXT:schema (Composer-Paket brotkrueml/schema) ist die etablierte Wahl. Aktuelle 4.x-Versionen unterstützen TYPO3 v13 und v14 LTS, ältere 3.x-Versionen v11 bis v13. Sie bettet strukturierte Daten als JSON-LD ein, prüfbar im Admin Panel."],
 ["Garantiert Schema-Markup Rich Results?", "Nein. Valide strukturierte Daten machen eine Seite für Rich Results berechtigt und helfen Such- und KI-Systemen beim Verstehen, aber Google entscheidet über die Anzeige. Nur sichtbare, wahre Inhalte auszeichnen."],
 ["Welche Schema-Typen braucht eine TYPO3-Website zuerst?", "Organization oder LocalBusiness und WebSite seitenweit, BreadcrumbList auf Unterseiten und Article, FAQPage, HowTo, Product oder Event nur dort, wo dieser Inhalt wirklich existiert."],
 ["Darf ich aggregateRating aus Google-Bewertungen übernehmen?", "Vorsicht: Bewertungen von Drittplattformen sind nicht automatisch als eigenes Rating-Markup zulässig. Nur Bewertungen auszeichnen, die zur Entität gehören und den Richtlinien der Suchmaschine entsprechen."],
];
const schemaEn: Guide = {
 badge: "LAB FIELDGUIDE · TYPO3 SCHEMA", title: "TYPO3 schema JSON-LD, done properly.",
 lead: "Structured data tells search engines and AI answer systems what your TYPO3 pages actually are — an organisation, an article, a FAQ, a product. This guide adds schema.org JSON-LD to TYPO3 with the existing EXT:schema extension (brotkrueml/schema), covers the types that matter first, and shows how to test everything before it ships.",
 meta: "TYPO3 · schema.org · JSON-LD · EXT:schema", url: "https://ayush404.in/lab/typo3-schema-json-ld/", shareTitle: "TYPO3 Schema JSON-LD Guide with EXT:schema",
 prompt: promptFor("https://ayush404.in/lab/typo3-schema-json-ld/", "Then add schema.org JSON-LD structured data to my TYPO3 website following the guide.", ""),
 sections: [
  { id:"extension", tag:"01 / EXISTING EXTENSION", title:"Use EXT:schema, do not hand-roll it.",
    body:["EXT:schema by Chris Müller (brotkrueml/schema) is the maintained TYPO3 extension for schema.org structured data. It renders JSON-LD into the page, offers Fluid ViewHelpers and a PHP API, and shows the generated markup in the Admin Panel for review. Current 4.x releases support TYPO3 v13 and v14 LTS; the 3.x line covers v11, v12 and v13 — Composer will resolve the right line for your TYPO3 version."],
    code:["Install EXT:schema", "composer req brotkrueml/schema\n# then activate the extension and clear caches\nvendor/bin/typo3 cache:flush"] },
  { id:"types", tag:"02 / WHAT TO MARK UP", title:"Start with four types.",
    body:["Most TYPO3 sites need the same foundation. Add these before anything exotic, and only where the content is real and visible."],
    steps:[["Organization / LocalBusiness","Name, URL, logo, address and contact details that are already public on the site. One entity, one @id, reused everywhere."],
     ["WebSite","Site name and URL, linked to the organisation as publisher."],
     ["BreadcrumbList","On inner pages, matching the visible breadcrumb navigation."],
     ["Article / FAQPage / HowTo","Only on pages that genuinely are articles, FAQs or step-by-step guides, with headline, dates and author that match the page."]] },
  { id:"code", tag:"03 / EXAMPLE", title:"What the output looks like.",
    body:["However you generate it — ViewHelpers, TypoScript or the PHP API — the rendered result is a JSON-LD script block. Keep values sourced from the same fields editors maintain, so markup and visible content cannot drift apart."],
    code:["Rendered JSON-LD (example)", `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "TYPO3 upgrade guide",
  "author": { "@type": "Person", "name": "Ayush Singh" },
  "datePublished": "2026-12-30",
  "inLanguage": "en"
}
</script>`] },
  { id:"testing", tag:"04 / TESTING", title:"Validate before you ship.",
    body:["Check the generated JSON-LD in the TYPO3 Admin Panel, then run the page through Google's Rich Results Test and the Schema Markup Validator. Fix errors first, then warnings that point at missing recommended properties. Re-test after template or extension updates — schema regressions are silent."],
    callout:"Rule of thumb: if a value is not visible or verifiable on the page — a rating, a price, an author credential — it does not belong in the markup." },
  { id:"mistakes", tag:"05 / COMMON MISTAKES", title:"Where schema goes wrong.",
    body:["Duplicate Organization blocks from theme and extension, FAQ markup for questions that are not on the page, dates that never update, and aggregateRating copied from third-party review platforms. One source per entity, honest values, and a validation step in every release keep structured data an asset instead of a liability."] },
 ],
 faqs: SCHEMA_FAQS_EN, ctaTitle:"Need structured data in TYPO3?",
 cta:"I add schema, SEO and AEO/GEO foundations to TYPO3 sites for European teams — currently as a PHP & TYPO3 Developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer.",
};
const schemaDe: Guide = {
 de:true, badge:"LAB-ANLEITUNG · TYPO3 SCHEMA", title:"TYPO3 Schema JSON-LD, sauber umgesetzt.",
 lead:"Strukturierte Daten sagen Suchmaschinen und KI-Antwortsystemen, was Ihre TYPO3-Seiten wirklich sind — eine Organisation, ein Artikel, eine FAQ, ein Produkt. Diese Anleitung fügt schema.org JSON-LD mit der vorhandenen EXT:schema (brotkrueml/schema) hinzu, behandelt die wichtigsten Typen zuerst und zeigt, wie Sie alles vor dem Go-live testen.",
 meta:"TYPO3 · schema.org · JSON-LD · EXT:schema", url:"https://ayush404.in/de/typo3-schema-json-ld/", shareTitle:"TYPO3 Schema JSON-LD Anleitung mit EXT:schema",
 prompt: promptFor("https://ayush404.in/de/typo3-schema-json-ld/", "", "Füge dann schema.org JSON-LD strukturierte Daten zu meiner TYPO3-Website hinzu, nach dieser Anleitung.", true),
 sections: [
  { id:"extension", tag:"01 / VORHANDENE EXTENSION", title:"EXT:schema nutzen, nicht selbst bauen.",
    body:["EXT:schema von Chris Müller (brotkrueml/schema) ist die gepflegte TYPO3-Extension für schema.org-Daten. Sie rendert JSON-LD in die Seite, bietet Fluid-ViewHelper und eine PHP-API und zeigt das erzeugte Markup im Admin Panel. Aktuelle 4.x-Versionen unterstützen TYPO3 v13 und v14 LTS, die 3.x-Linie v11, v12 und v13 — Composer wählt die passende Linie für Ihre TYPO3-Version."],
    code:["EXT:schema installieren","composer req brotkrueml/schema\n# Extension aktivieren und Caches leeren\nvendor/bin/typo3 cache:flush"] },
  { id:"types", tag:"02 / WAS AUSZEICHNEN", title:"Mit vier Typen starten.",
    body:["Die meisten TYPO3-Websites brauchen dasselbe Fundament. Fügen Sie diese Typen vor allem Exotischen hinzu — und nur dort, wo der Inhalt echt und sichtbar ist."],
    steps:[["Organization / LocalBusiness","Name, URL, Logo, Adresse und Kontaktdaten, die bereits öffentlich auf der Website stehen. Eine Entität, eine @id, überall wiederverwendet."],
     ["WebSite","Website-Name und URL, mit der Organisation als Publisher verknüpft."],
     ["BreadcrumbList","Auf Unterseiten, passend zur sichtbaren Breadcrumb-Navigation."],
     ["Article / FAQPage / HowTo","Nur auf Seiten, die wirklich Artikel, FAQs oder Schritt-für-Schritt-Anleitungen sind — mit Headline, Daten und Autor passend zur Seite."]] },
  { id:"code", tag:"03 / BEISPIEL", title:"So sieht die Ausgabe aus.",
    body:["Ob per ViewHelper, TypoScript oder PHP-API erzeugt — das Ergebnis ist ein JSON-LD-Script-Block. Werte sollten aus denselben Feldern kommen, die Redakteure pflegen, damit Markup und sichtbarer Inhalt nicht auseinanderlaufen."],
    code:["Gerendertes JSON-LD (Beispiel)", `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "TYPO3-Update-Anleitung",
  "author": { "@type": "Person", "name": "Ayush Singh" },
  "datePublished": "2026-12-30",
  "inLanguage": "de"
}
</script>`] },
  { id:"testing", tag:"04 / TESTEN", title:"Vor dem Go-live validieren.",
    body:["Prüfen Sie das erzeugte JSON-LD im TYPO3 Admin Panel und dann die Seite mit Googles Rich Results Test und dem Schema Markup Validator. Zuerst Fehler beheben, dann Warnungen zu fehlenden empfohlenen Eigenschaften. Nach Template- oder Extension-Updates erneut testen — Schema-Regressionen sind lautlos."],
    callout:"Faustregel: Ein Wert, der nicht sichtbar oder auf der Seite überprüfbar ist — Bewertung, Preis, Qualifikation — gehört nicht ins Markup." },
  { id:"mistakes", tag:"05 / TYPISCHE FEHLER", title:"Wo Schema schiefgeht.",
    body:["Doppelte Organization-Blöcke aus Theme und Extension, FAQ-Markup für Fragen, die nicht auf der Seite stehen, Daten, die nie aktualisiert werden, und aggregateRating von Drittplattformen kopiert. Eine Quelle pro Entität, ehrliche Werte und ein Validierungsschritt in jedem Release halten strukturierte Daten als Vorteil statt als Risiko."] },
 ],
 faqs: SCHEMA_FAQS_DE, ctaTitle:"Strukturierte Daten in TYPO3 geplant?",
 cta:"Ich ergänze Schema-, SEO- und AEO/GEO-Fundamente in TYPO3-Websites für europäische Teams — aktuell als PHP- & TYPO3-Entwickler bei NET2TYPO Web Services; persönliche Projektanfragen sind willkommen, werden einzeln geprüft und sind von meinem Arbeitgeber getrennt.",
};
export function Typo3SchemaGuideEn(){ return <GuidePage g={schemaEn}/>; }
export function Typo3SchemaGuideDe(){ return <GuidePage g={schemaDe}/>; }

export const SEO_FAQS_EN: [string,string][] = [
 ["What does EXT:seo do in TYPO3?", "The core extension typo3/cms-seo adds SEO page fields (title, description, robots, canonical, sitemap priority), automatic canonical and hreflang tags, Open Graph meta tags and an XML sitemap via the typo3/seo-sitemap site set."],
 ["What is AEO and GEO for a TYPO3 site?", "AEO (answer engine optimisation) and GEO (generative engine optimisation) mean structuring content so AI answer systems can extract and cite it: clear direct answers, headings that match questions, structured data, and machine-readable summaries such as llms.txt. The technical base is the same clean SEO foundation."],
 ["Do I need cs_seo as well as EXT:seo?", "EXT:seo covers the technical base. clickstorm cs_seo adds editor-facing tools such as SERP preview, focus keyword and on-page evaluation. Use one clear owner per feature so canonicals and meta tags are never generated twice."],
 ["Does llms.txt guarantee AI citations?", "No. llms.txt is a proposed convention that gives AI systems a curated, machine-readable map of your important pages. It helps discovery and accuracy, but no file guarantees citations."],
];
export const SEO_FAQS_DE: [string,string][] = [
 ["Was macht EXT:seo in TYPO3?", "Die Core-Extension typo3/cms-seo ergänzt SEO-Seitenfelder (Titel, Beschreibung, Robots, Canonical, Sitemap-Priorität), automatische Canonical- und hreflang-Tags, Open-Graph-Meta-Tags und eine XML-Sitemap über das Site-Set typo3/seo-sitemap."],
 ["Was sind AEO und GEO für eine TYPO3-Website?", "AEO (Answer Engine Optimisation) und GEO (Generative Engine Optimisation) bedeuten, Inhalte so zu strukturieren, dass KI-Antwortsysteme sie extrahieren und zitieren können: klare direkte Antworten, Überschriften wie Fragen, strukturierte Daten und maschinenlesbare Zusammenfassungen wie llms.txt. Die technische Basis ist dieselbe saubere SEO-Grundlage."],
 ["Brauche ich cs_seo zusätzlich zu EXT:seo?", "EXT:seo deckt die technische Basis ab. clickstorm cs_seo ergänzt redaktionelle Werkzeuge wie SERP-Vorschau, Fokus-Keyword und On-Page-Bewertung. Pro Funktion ein klarer Eigentümer, damit Canonicals und Meta-Tags nie doppelt erzeugt werden."],
 ["Garantiert llms.txt KI-Zitate?", "Nein. llms.txt ist eine vorgeschlagene Konvention, die KI-Systemen eine kuratierte, maschinenlesbare Karte Ihrer wichtigen Seiten gibt. Sie hilft bei Entdeckung und Genauigkeit, garantiert aber keine Zitate."],
];
const seoEn: Guide = {
 badge:"LAB FIELDGUIDE · TYPO3 SEO AEO GEO", title:"TYPO3 SEO, AEO & GEO in one pass.",
 lead:"Good TYPO3 visibility is one foundation with three audiences: search engines that rank pages, answer engines that extract direct answers, and generative systems that cite sources. This guide sets up that foundation with existing tools — core EXT:seo, optional cs_seo for editors, EXT:schema for structured data — plus sitemap, hreflang, canonicals and llms.txt.",
 meta:"TYPO3 · EXT:seo · Sitemap · hreflang · llms.txt", url:"https://ayush404.in/lab/typo3-seo-aeo-geo/", shareTitle:"TYPO3 SEO, AEO & GEO Guide: Rank and Get Cited",
 prompt: promptFor("https://ayush404.in/lab/typo3-seo-aeo-geo/", "Then audit and improve SEO, AEO and GEO on my TYPO3 website following the guide.", ""),
 sections: [
  { id:"ext-seo", tag:"01 / CORE EXTENSION", title:"Start with EXT:seo.",
    body:["The core extension typo3/cms-seo is the technical base: SEO fields in page properties (SEO title, description, robots instructions, canonical URL, sitemap priority), automatic canonical tags, automatic hreflang for multi-language sites, Open Graph meta tags, and an XML sitemap through the typo3/seo-sitemap site set. Install it, include the sitemap set, and check the output in the page source before adding anything else."],
    code:["Install EXT:seo","composer require typo3/cms-seo\n# activate, include the typo3/seo-sitemap site set,\n# then verify https://example.org/sitemap.xml"] },
  { id:"editors", tag:"02 / EDITOR TOOLS", title:"Add cs_seo only if editors need it.",
    body:["clickstorm cs_seo (TER: cs_seo) adds what EXT:seo deliberately leaves out: a Google SERP preview, focus keyword field, on-page evaluation and SEO fields for records such as news or events. It is a good fit when editors optimise content themselves. Decide one owner per feature — canonicals, meta tags and sitemap must each be generated exactly once."] },
  { id:"technical", tag:"03 / TECHNICAL CHECKLIST", title:"The checks that decide indexing.",
    body:["Before content work, verify the mechanics on the live site, not in the backend."],
    steps:[["Canonicals","Every indexable page has one self-referencing canonical; parameter and print variants point back to the clean URL."],
     ["hreflang","Language versions reference each other including x-default, generated from the site configuration."],
     ["Sitemap","Only canonical, indexable, important URLs — no legal, test or template-fragment pages, honest lastmod dates."],
     ["Robots and redirects","robots.txt allows the important sections and references the sitemap; old URLs 301 to their replacements, managed with EXT:redirects where suitable."],
     ["Links","EXT:linkvalidator or a crawler confirms no broken internal links; important pages are linked from hubs, not orphaned."]] },
  { id:"aeo-geo", tag:"04 / AEO & GEO", title:"Make content citable.",
    body:["Answer and generative engines extract passages, so write passages worth extracting: a direct answer in the first paragraph, headings phrased as the questions users ask, short factual sections, tables for comparisons, and FAQ blocks that match real questions. Add structured data with EXT:schema (see the schema guide in this series) and publish an llms.txt that maps your most important pages with one-line descriptions. Keep facts consistent across page, schema and llms.txt — contradictions are what make AI systems skip a source."],
    callout:"SEO gets you indexed, AEO gets you extracted, GEO gets you cited — all three run on the same clean technical base and honest, specific content." },
  { id:"measure", tag:"05 / MEASURE", title:"Close the loop.",
    body:["Submit the sitemap in Google Search Console and Bing Webmaster Tools, watch impressions and queries per page, and improve the pages that already earn impressions before writing new ones. The next guide in this series covers Search Console, Bing, Yandex, IndexNow and Analytics setup in detail."] },
 ],
 faqs: SEO_FAQS_EN, ctaTitle:"TYPO3 SEO, AEO or GEO project?",
 cta:"I build TYPO3 sites with technical SEO, AEO and GEO foundations for European teams — currently as a PHP & TYPO3 Developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer.",
};
const seoDe: Guide = {
 de:true, badge:"LAB-ANLEITUNG · TYPO3 SEO AEO GEO", title:"TYPO3 SEO, AEO & GEO in einem Durchgang.",
 lead:"Gute TYPO3-Sichtbarkeit ist ein Fundament mit drei Zielgruppen: Suchmaschinen, die Seiten ranken, Antwortsysteme, die direkte Antworten extrahieren, und generative Systeme, die Quellen zitieren. Diese Anleitung baut dieses Fundament mit vorhandenen Werkzeugen — Core-EXT:seo, optional cs_seo für Redakteure, EXT:schema für strukturierte Daten — plus Sitemap, hreflang, Canonicals und llms.txt.",
 meta:"TYPO3 · EXT:seo · Sitemap · hreflang · llms.txt", url:"https://ayush404.in/de/typo3-seo-aeo-geo/", shareTitle:"TYPO3 SEO, AEO & GEO Anleitung für Sichtbarkeit",
 prompt: promptFor("https://ayush404.in/de/typo3-seo-aeo-geo/", "", "Prüfe und verbessere dann SEO, AEO und GEO auf meiner TYPO3-Website nach dieser Anleitung.", true),
 sections: [
  { id:"ext-seo", tag:"01 / CORE-EXTENSION", title:"Mit EXT:seo starten.",
    body:["Die Core-Extension typo3/cms-seo ist die technische Basis: SEO-Felder in den Seiteneigenschaften (SEO-Titel, Beschreibung, Robots-Anweisungen, Canonical-URL, Sitemap-Priorität), automatische Canonical-Tags, automatisches hreflang für mehrsprachige Websites, Open-Graph-Meta-Tags und eine XML-Sitemap über das Site-Set typo3/seo-sitemap. Installieren, Sitemap-Set einbinden und die Ausgabe im Seitenquelltext prüfen, bevor Sie Weiteres ergänzen."],
    code:["EXT:seo installieren","composer require typo3/cms-seo\n# aktivieren, Site-Set typo3/seo-sitemap einbinden,\n# dann https://example.org/sitemap.xml prüfen"] },
  { id:"editors", tag:"02 / REDAKTIONS-WERKZEUGE", title:"cs_seo nur, wenn Redakteure es brauchen.",
    body:["clickstorm cs_seo (TER: cs_seo) ergänzt, was EXT:seo bewusst auslässt: Google-SERP-Vorschau, Fokus-Keyword-Feld, On-Page-Bewertung und SEO-Felder für Datensätze wie News oder Events. Gut geeignet, wenn Redakteure Inhalte selbst optimieren. Pro Funktion ein Eigentümer — Canonicals, Meta-Tags und Sitemap werden je genau einmal erzeugt."] },
  { id:"technical", tag:"03 / TECHNISCHE CHECKLISTE", title:"Die Checks, die über Indexierung entscheiden.",
    body:["Vor der Content-Arbeit die Mechanik auf der Live-Website prüfen, nicht im Backend."],
    steps:[["Canonicals","Jede indexierbare Seite hat einen selbstreferenzierenden Canonical; Parameter- und Druckvarianten zeigen auf die saubere URL."],
     ["hreflang","Sprachversionen verweisen aufeinander inklusive x-default, erzeugt aus der Site-Konfiguration."],
     ["Sitemap","Nur kanonische, indexierbare, wichtige URLs — keine Rechts-, Test- oder Template-Seiten, ehrliche lastmod-Daten."],
     ["Robots und Redirects","robots.txt erlaubt die wichtigen Bereiche und nennt die Sitemap; alte URLs leiten per 301 auf ihre Nachfolger, wo passend mit EXT:redirects verwaltet."],
     ["Links","EXT:linkvalidator oder ein Crawler bestätigt: keine kaputten internen Links; wichtige Seiten sind von Hubs verlinkt, nicht verwaist."]] },
  { id:"aeo-geo", tag:"04 / AEO & GEO", title:"Inhalte zitierfähig machen.",
    body:["Antwort- und generative Systeme extrahieren Passagen — schreiben Sie also Passagen, die sich zu extrahieren lohnen: direkte Antwort im ersten Absatz, Überschriften als echte Nutzerfragen, kurze faktische Abschnitte, Tabellen für Vergleiche und FAQ-Blöcke mit echten Fragen. Strukturierte Daten mit EXT:schema ergänzen (siehe Schema-Anleitung dieser Serie) und eine llms.txt veröffentlichen, die Ihre wichtigsten Seiten mit Einzeilern beschreibt. Fakten auf Seite, im Schema und in llms.txt konsistent halten — Widersprüche lassen KI-Systeme eine Quelle überspringen."],
    callout:"SEO bringt Indexierung, AEO Extraktion, GEO Zitate — alle drei laufen auf derselben sauberen technischen Basis und ehrlichen, konkreten Inhalten." },
  { id:"measure", tag:"05 / MESSEN", title:"Den Kreis schließen.",
    body:["Sitemap in Google Search Console und Bing Webmaster Tools einreichen, Impressionen und Suchanfragen pro Seite beobachten und zuerst die Seiten verbessern, die bereits Impressionen verdienen. Die nächste Anleitung dieser Serie behandelt Search Console, Bing, Yandex, IndexNow und Analytics im Detail."] },
 ],
 faqs: SEO_FAQS_DE, ctaTitle:"TYPO3-SEO-, AEO- oder GEO-Projekt?",
 cta:"Ich baue TYPO3-Websites mit technischem SEO-, AEO- und GEO-Fundament für europäische Teams — aktuell als PHP- & TYPO3-Entwickler bei NET2TYPO Web Services; persönliche Projektanfragen sind willkommen, werden einzeln geprüft und sind von meinem Arbeitgeber getrennt.",
};
export function Typo3SeoGuideEn(){ return <GuidePage g={seoEn}/>; }
export function Typo3SeoGuideDe(){ return <GuidePage g={seoDe}/>; }

export const SEARCH_FAQS_EN: [string,string][] = [
 ["How do I submit a TYPO3 sitemap to Google?", "Verify the site in Google Search Console, open Sitemaps, enter your sitemap URL (usually /sitemap.xml from EXT:seo) and submit. For single important pages, use URL Inspection and Request indexing."],
 ["Does IndexNow work for Google?", "No. IndexNow is supported by Bing, Yandex, Naver, Seznam.cz, Yep and others, and submissions are shared between participating engines. Google does not participate, so Google still relies on your sitemap, internal links and Search Console."],
 ["Is submitting URLs a guarantee of indexing?", "No. Sitemap submission, IndexNow pings and indexing requests are hints. Each engine decides what to crawl and index based on quality, uniqueness and authority signals."],
 ["How should Google Analytics be added in the EU?", "Consent first: load Google Analytics only after the visitor accepts, offer an equally prominent reject option, anonymise IPs, describe it in the privacy notice and let visitors withdraw consent. Never load trackers unconditionally."],
];
export const SEARCH_FAQS_DE: [string,string][] = [
 ["Wie reiche ich eine TYPO3-Sitemap bei Google ein?", "Website in der Google Search Console verifizieren, Sitemaps öffnen, Sitemap-URL eingeben (meist /sitemap.xml aus EXT:seo) und einreichen. Für einzelne wichtige Seiten URL-Prüfung und Indexierung beantragen nutzen."],
 ["Funktioniert IndexNow für Google?", "Nein. IndexNow wird von Bing, Yandex, Naver, Seznam.cz, Yep und anderen unterstützt, Einreichungen werden zwischen teilnehmenden Suchmaschinen geteilt. Google nimmt nicht teil — dort zählen weiterhin Sitemap, interne Links und Search Console."],
 ["Garantiert das Einreichen von URLs die Indexierung?", "Nein. Sitemap-Einreichung, IndexNow-Pings und Indexierungsanträge sind Hinweise. Jede Suchmaschine entscheidet selbst über Crawling und Indexierung anhand von Qualität, Einzigartigkeit und Autorität."],
 ["Wie wird Google Analytics in der EU korrekt eingebunden?", "Consent zuerst: Google Analytics erst nach Einwilligung laden, gleichwertige Ablehnen-Option anbieten, IPs anonymisieren, in der Datenschutzerklärung beschreiben und Widerruf ermöglichen. Tracker nie bedingungslos laden."],
];
const searchEn: Guide = {
 badge:"LAB FIELDGUIDE · TYPO3 SEARCH TOOLS", title:"TYPO3 + Search Console, Bing, Yandex & IndexNow.",
 lead:"Publishing a TYPO3 page is half the job — search engines have to find, crawl and index it, and you need data on what happens next. This guide connects TYPO3 to Google Search Console, Bing Webmaster Tools, Yandex Webmaster, the IndexNow protocol and Google Analytics, with consent-first tracking for European sites.",
 meta:"TYPO3 · Search Console · Bing · Yandex · IndexNow · GA", url:"https://ayush404.in/lab/typo3-search-console-indexnow/", shareTitle:"TYPO3 Search Console, Bing, Yandex & IndexNow",
 prompt: promptFor("https://ayush404.in/lab/typo3-search-console-indexnow/", "Then help me connect my TYPO3 website to Search Console, Bing, Yandex, IndexNow and Analytics following the guide. I will do the account logins and verification clicks myself.", ""),
 sections: [
  { id:"prereq", tag:"01 / PREREQUISITE", title:"One clean sitemap first.",
    body:["Every tool in this guide consumes the same artefact: your XML sitemap. In TYPO3 that comes from core EXT:seo with the typo3/seo-sitemap site set, usually at /sitemap.xml. Verify it loads, contains only canonical indexable URLs, and is referenced from robots.txt before submitting it anywhere."] },
  { id:"gsc", tag:"02 / GOOGLE SEARCH CONSOLE", title:"Verify, submit, inspect.",
    body:["Add the site as a Domain property (DNS verification covers all subdomains and protocols) or a URL-prefix property. Then submit the sitemap under Indexing → Sitemaps. Use URL Inspection for single important pages and Request indexing sparingly — it is a hint, not a queue jump. Watch the Pages report for crawled-not-indexed patterns; that usually means thin or duplicated content, not a technical block."] },
  { id:"bing-yandex", tag:"03 / BING & YANDEX", title:"Same sitemap, two more consoles.",
    body:["Bing Webmaster Tools can import your verified sites and sitemaps directly from Google Search Console, which saves a second verification; otherwise verify with a BingSiteAuth.xml file, meta tag or DNS. Submit the sitemap under Sitemaps and use URL Submission for individual pages. Yandex Webmaster matters when you have visitors in Russia, Turkey or Central Asia: verify via HTML file, meta tag or DNS TXT, add the sitemap under Indexing → Sitemap files, and use Reindex pages for single URLs."] },
  { id:"indexnow", tag:"04 / INDEXNOW", title:"Ping changes instead of waiting.",
    body:["IndexNow lets your site notify participating engines — Bing, Yandex, Naver, Seznam.cz, Yep and others — the moment a URL is added, updated or deleted. Submissions to one endpoint are shared with the others. Google does not participate. You generate a key yourself (8–128 characters, letters, digits, dashes), host it as a text file at your site root, and send changed URLs by GET or JSON POST. Automate the ping on publish/update in TYPO3 instead of submitting by hand, and treat a 200 response as receipt, not an indexing promise."],
    code:["IndexNow: key file + submit one URL", `# 1. Host https://example.org/<your-key>.txt containing only the key
# 2. Notify on publish/update:
curl -G "https://api.indexnow.org/indexnow" \\
  --data-urlencode "url=https://example.org/new-page/" \\
  --data-urlencode "key=<your-key>"`] },
  { id:"analytics", tag:"05 / GOOGLE ANALYTICS", title:"Measure with consent.",
    body:["Search Console tells you how people find you; Google Analytics tells you what they do next. For European audiences, load GA only after consent: no script and no cookies before Accept, an equally prominent Reject, IP anonymisation, a privacy notice that names the tool, and a way to withdraw. Keep the measurement ID in site configuration, not hard-coded in templates, and verify in GA's realtime view that your own consent-gated visit is recorded — and that a rejected visit is not."],
    callout:"Verification files, sitemap submissions and IndexNow keys prove ownership and speed up discovery. None of them replace content worth indexing." },
 ],
 faqs: SEARCH_FAQS_EN, ctaTitle:"TYPO3 visibility setup planned?",
 cta:"I set up TYPO3 SEO, search tooling and consent-first analytics for European teams — currently as a PHP & TYPO3 Developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer.",
};
const searchDe: Guide = {
 de:true, badge:"LAB-ANLEITUNG · TYPO3 SUCHWERKZEUGE", title:"TYPO3 + Search Console, Bing, Yandex & IndexNow.",
 lead:"Eine TYPO3-Seite zu veröffentlichen ist die halbe Arbeit — Suchmaschinen müssen sie finden, crawlen und indexieren, und Sie brauchen Daten, was danach passiert. Diese Anleitung verbindet TYPO3 mit Google Search Console, Bing Webmaster Tools, Yandex Webmaster, dem IndexNow-Protokoll und Google Analytics, mit Consent-first-Tracking für europäische Websites.",
 meta:"TYPO3 · Search Console · Bing · Yandex · IndexNow · GA", url:"https://ayush404.in/de/typo3-search-console-indexnow/", shareTitle:"TYPO3 Search Console, Bing, Yandex & IndexNow",
 prompt: promptFor("https://ayush404.in/de/typo3-search-console-indexnow/", "", "Hilf mir dann, meine TYPO3-Website mit Search Console, Bing, Yandex, IndexNow und Analytics zu verbinden, nach dieser Anleitung. Logins und Verifizierungs-Klicks mache ich selbst.", true),
 sections: [
  { id:"prereq", tag:"01 / VORAUSSETZUNG", title:"Zuerst eine saubere Sitemap.",
    body:["Jedes Werkzeug dieser Anleitung nutzt dasselbe Artefakt: Ihre XML-Sitemap. In TYPO3 kommt sie aus der Core-EXT:seo mit dem Site-Set typo3/seo-sitemap, meist unter /sitemap.xml. Prüfen Sie, dass sie lädt, nur kanonische indexierbare URLs enthält und in robots.txt referenziert ist, bevor Sie sie irgendwo einreichen."] },
  { id:"gsc", tag:"02 / GOOGLE SEARCH CONSOLE", title:"Verifizieren, einreichen, prüfen.",
    body:["Website als Domain-Property hinzufügen (DNS-Verifizierung deckt alle Subdomains und Protokolle ab) oder als URL-Präfix-Property. Dann die Sitemap unter Indexierung → Sitemaps einreichen. URL-Prüfung für einzelne wichtige Seiten nutzen und Indexierung sparsam beantragen — es ist ein Hinweis, kein Warteschlangen-Sprung. Im Seiten-Bericht auf Muster von „gecrawlt, nicht indexiert“ achten; das bedeutet meist dünne oder doppelte Inhalte, keine technische Blockade."] },
  { id:"bing-yandex", tag:"03 / BING & YANDEX", title:"Gleiche Sitemap, zwei weitere Konsolen.",
    body:["Bing Webmaster Tools kann verifizierte Websites und Sitemaps direkt aus der Google Search Console importieren, was eine zweite Verifizierung spart; alternativ per BingSiteAuth.xml, Meta-Tag oder DNS verifizieren. Sitemap unter Sitemaps einreichen, URL Submission für einzelne Seiten nutzen. Yandex Webmaster zählt, wenn Sie Besucher in Russland, der Türkei oder Zentralasien haben: per HTML-Datei, Meta-Tag oder DNS-TXT verifizieren, Sitemap unter Indexierung → Sitemap-Dateien hinzufügen und Reindex pages für einzelne URLs nutzen."] },
  { id:"indexnow", tag:"04 / INDEXNOW", title:"Änderungen melden statt warten.",
    body:["IndexNow lässt Ihre Website teilnehmende Suchmaschinen — Bing, Yandex, Naver, Seznam.cz, Yep und andere — sofort benachrichtigen, wenn eine URL hinzugefügt, aktualisiert oder gelöscht wird. Einreichungen an einen Endpunkt werden mit den anderen geteilt. Google nimmt nicht teil. Sie erzeugen selbst einen Key (8–128 Zeichen, Buchstaben, Ziffern, Bindestriche), hosten ihn als Textdatei im Website-Root und senden geänderte URLs per GET oder JSON-POST. Automatisieren Sie den Ping beim Veröffentlichen in TYPO3 statt von Hand einzureichen, und werten Sie eine 200-Antwort als Empfang, nicht als Indexierungsversprechen."],
    code:["IndexNow: Key-Datei + eine URL senden", `# 1. https://example.org/<ihr-key>.txt hosten, Inhalt nur der Key
# 2. Beim Veröffentlichen/Aktualisieren melden:
curl -G "https://api.indexnow.org/indexnow" \\
  --data-urlencode "url=https://example.org/neue-seite/" \\
  --data-urlencode "key=<ihr-key>"`] },
  { id:"analytics", tag:"05 / GOOGLE ANALYTICS", title:"Mit Einwilligung messen.",
    body:["Search Console zeigt, wie Menschen Sie finden; Google Analytics, was sie danach tun. Für europäische Zielgruppen GA erst nach Einwilligung laden: kein Script und keine Cookies vor Accept, gleichwertige Ablehnen-Option, IP-Anonymisierung, Datenschutzerklärung mit Nennung des Werkzeugs und Widerrufsmöglichkeit. Measurement-ID in der Site-Konfiguration halten, nicht hart in Templates, und in der GA-Echtzeitansicht verifizieren, dass Ihr eigener Besuch mit Einwilligung gezählt wird — und einer ohne nicht."],
    callout:"Verifizierungsdateien, Sitemap-Einreichungen und IndexNow-Keys beweisen Eigentum und beschleunigen Entdeckung. Keines ersetzt Inhalte, die Indexierung verdienen." },
 ],
 faqs: SEARCH_FAQS_DE, ctaTitle:"TYPO3-Sichtbarkeits-Setup geplant?",
 cta:"Ich richte TYPO3-SEO, Suchwerkzeuge und Consent-first-Analytics für europäische Teams ein — aktuell als PHP- & TYPO3-Entwickler bei NET2TYPO Web Services; persönliche Projektanfragen sind willkommen, werden einzeln geprüft und sind von meinem Arbeitgeber getrennt.",
};
export function Typo3SearchGuideEn(){ return <GuidePage g={searchEn}/>; }
export function Typo3SearchGuideDe(){ return <GuidePage g={searchDe}/>; }

export const PERFORMANCE_FAQS_EN: [string,string][] = [
 ["What are good Core Web Vitals scores for a TYPO3 site?", "Google's published 'good' thresholds, assessed at the 75th percentile of real visits, are LCP up to 2.5 seconds, INP up to 200 milliseconds and CLS up to 0.1. Judge your TYPO3 site by field data in Search Console or CrUX where available, and use Lighthouse lab runs to find causes, not as the final verdict."],
 ["Why is my TYPO3 TTFB slow?", "Common causes are pages that bypass the TYPO3 page cache (no_cache, USER_INT objects, uncached plugins), slow database queries, missing PHP OPcache, cold caches after every deploy, and hosting far from visitors. Check whether the slow page is cacheable first — a cached page and an uncached page are two different performance problems."],
 ["Should the hero image be lazy-loaded in TYPO3?", "No. The largest above-the-fold image is usually the LCP element: load it eagerly, give it fetchpriority='high' where your markup allows, serve it at the size actually displayed with srcset, and preload it only when it is not already discoverable early in the HTML. Lazy-load images below the fold instead."],
 ["Do I need Redis or Varnish for TYPO3 performance?", "Not automatically. TYPO3's built-in page cache plus a CDN or reverse proxy in front covers many sites. Redis helps when cache volume, multiple servers or frequent invalidation make file/database caches the bottleneck; Varnish or a CDN helps when anonymous traffic is high and pages are cacheable. Measure cache hit behaviour before adding another moving part."],
 ["How do I stop layout shift (CLS) in TYPO3 templates?", "Reserve space before things load: width and height on images (f:image writes them from the processed file), aspect-ratio boxes for embeds and sliders, font-display: swap with self-hosted fonts, and no late-injected banners pushing content down. Then verify with a filmstrip or layout-shift attribution, not by eye alone."],
 ["Does a 100 Lighthouse score mean Core Web Vitals pass?", "No. Lighthouse is a single lab run on simulated conditions; Core Web Vitals assessment uses real-user field data at the 75th percentile over a rolling window. Use Lighthouse to diagnose and compare before/after on the same template, and field data to know whether visitors actually pass."],
];
const performanceEn: Guide = {
 badge:"TYPO3 PERFORMANCE · CORE WEB VITALS", updated:"31 Dec 2026",
 title:"TYPO3 Performance and Core Web Vitals: Cache, Images and TTFB Checklist",
 lead:"A practical TYPO3 performance checklist in the order that matters: measure with field data, fix TTFB and page cache first, then LCP images, CLS, INP, CSS and fonts — with the Fluid and TypoScript patterns to check in your own templates.",
 meta:"Page cache · TTFB · LCP images · CLS · INP",
 url:"https://ayush404.in/lab/typo3-performance-core-web-vitals/",
 shareTitle:"TYPO3 Performance and Core Web Vitals: Cache, Images and TTFB Checklist — Ayush Singh",
 prompt: promptFor("https://ayush404.in/lab/typo3-performance-core-web-vitals/", "Then audit and improve the performance and Core Web Vitals of my TYPO3 website following the guide: measure first, then cache/TTFB, images/LCP, CLS and INP.", ""),
 sections: [
  { id:"measure", tag:"01 / MEASURE FIRST", title:"Field data decides, lab data explains.",
    body:["Core Web Vitals are three real-user metrics: Largest Contentful Paint (LCP, loading), Interaction to Next Paint (INP, responsiveness) and Cumulative Layout Shift (CLS, visual stability). Google's published 'good' thresholds at the 75th percentile are LCP up to 2.5 seconds, INP up to 200 milliseconds and CLS up to 0.1. Time to First Byte (TTFB) is not itself a Core Web Vital, but every millisecond of it is spent before LCP can even start, which is why this checklist starts at the server.",
    "Measure in two layers. Field data — Search Console's Core Web Vitals report or CrUX — tells you whether real visitors pass, grouped by URL patterns. Lab data — Lighthouse or PageSpeed Insights on a representative template — tells you why. Record a baseline per template type (home, article, listing, landing page) before changing anything, and re-measure the same URLs the same way after. A single homepage score is not a performance strategy."],
    steps:[["Baseline by template","One URL per template type, mobile first. Note LCP element, TTFB, total weight and request count."],
    ["Find the LCP element","Lighthouse names it. On TYPO3 pages it is usually the hero image or the main heading — the fix differs completely."],
    ["Separate cached vs uncached","Test a page twice: first hit after cache clear, second hit warm. The gap is your cache story."]] },
  { id:"ttfb-cache", tag:"02 / TTFB & PAGE CACHE", title:"Make TYPO3 serve from cache.",
    body:["TYPO3's page cache is the single biggest TTFB lever on a classic site. A cacheable page should be rendered once and then served without rebuilding content elements, menus and data processors on every request. The usual reasons a page silently misses the cache: config.no_cache left on, USER_INT or COA_INT objects in TypoScript, uncached plugin actions, and content that varies per visitor baked into otherwise public pages. Audit your TypoScript and plugin configuration for those before touching the server.",
    "Then check the runtime basics: PHP OPcache enabled in production, a supported PHP version for your TYPO3 LTS, database indexes healthy, and caches warmed after deploys instead of letting the first visitors pay for cold caches. Cache lifetime and invalidation should follow your editorial reality — cache tags flushed on publish beat very short lifetimes that keep the server busy re-rendering unchanged pages."],
    code:["TypoScript: audit cache killers", `# Search your TypoScript / site package for these first:
# config.no_cache = 1        -> remove in production
# USER_INT / COA_INT         -> uncached objects, justify each one
# plugin tx_* with no_cache  -> check Extbase plugin settings

# Cache lifetime follows editorial cadence, not fear:
config.cache_period = 86400
# Flush by cache tag on publish instead of short TTLs.`],
    callout:"Personalised fragments do not make the whole page uncacheable by default. Isolate the dynamic part; keep the page around it cached." },
  { id:"images-lcp", tag:"03 / IMAGES & LCP", title:"The hero image is the metric.",
    body:["On most TYPO3 templates LCP is an image, and the common failure is an editor-uploaded original served far larger than its display size. Use TYPO3's image processing (f:image / f:uri.image with width and crop variants) so every breakpoint gets a right-sized file, add srcset/sizes so phones do not download desktop images, and prefer modern formats such as WebP or AVIF where your image processing and hosting support them. Check what your GraphicsMagick/ImageMagick setup actually produces instead of assuming.",
    "Loading order matters as much as size. The LCP image must be discoverable in the initial HTML as a real img element — not a CSS background, not injected by JavaScript, and never loading='lazy'. Give it fetchpriority='high' where possible, preload it only when the browser would otherwise find it late, and lazy-load everything below the fold so it stops competing for bandwidth."],
    code:["Fluid: hero eager, below-fold lazy", `<!-- Hero / LCP image: eager, right-sized, dimensions set -->
<f:image image="{hero}" width="1600" height="900"
  additionalAttributes="{fetchpriority: 'high'}" />

<!-- Below the fold: lazy, still right-sized -->
<f:image image="{item.image}" width="800"
  additionalAttributes="{loading: 'lazy'}" />`],
    steps:[["Right-size every breakpoint","srcset with real widths, sizes matching your layout, no 3000px originals in a 400px slot."],
    ["Modern formats","WebP/AVIF where supported, with a sane fallback; verify file sizes after processing."],
    ["Alt text stays","Performance work is not a reason to strip alt attributes editors maintain."]] },
  { id:"cls", tag:"04 / CLS", title:"Reserve the space before it loads.",
    body:["CLS is the layout jumping while the page loads: images without dimensions, web fonts swapping, sliders and embeds expanding, cookie or announcement banners pushing content down. TYPO3 helps here — f:image writes width and height from the processed image, so with responsive CSS (max-width: 100%, height: auto) the browser reserves the right box before the file arrives. Hand-built img tags via f:uri.image lose that unless you add the attributes yourself, which is a classic source of shift.",
    "Apply the same reserve-space rule to everything asynchronous: aspect-ratio for video and map embeds, min-height for slider and teaser containers, self-hosted fonts with font-display: swap, and banners that overlay or reserve space instead of inserting above content. Consent banners deserve a specific check — they appear for first-time visitors, exactly the visits field data counts."] },
  { id:"inp-js", tag:"05 / INP & JAVASCRIPT", title:"Less JavaScript, later JavaScript.",
    body:["INP measures how quickly the page responds to taps and clicks across the whole visit. On TYPO3 sites the culprits are familiar: slider, gallery, menu and tracking scripts loaded site-wide whether the page uses them or not, long tasks from third-party embeds, and heavy handlers on scroll or resize. Load component JavaScript only on pages that render the component, defer what is not needed for first paint, and audit third parties by what they cost, not by who asked for them.",
    "Keep the main thread free around interactions: avoid synchronous work in click handlers, break up long initialisation, and let the browser paint feedback first. Then verify on a mid-range phone profile, not only a desktop — INP failures hide on fast hardware. Consent-gated analytics, as covered in the search-tools guide in this series, also keeps third-party cost off the page until a visitor agrees."] },
  { id:"css-fonts", tag:"06 / CSS & FONTS", title:"Critical CSS small, fonts self-hosted.",
    body:["Render-blocking CSS delays first paint, so the goal is a lean stylesheet for the first screen and the rest loaded without blocking. Whether you bundle with a frontend build or TYPO3's asset handling, check the same things: unused framework CSS shipped to every page, duplicate libraries from extensions, and compression (gzip/Brotli) actually enabled at the server or CDN. Extension assets are the usual surprise — list what each page loads and ask why.",
    "Fonts: self-host WOFF2 files in your site package, load only the weights and styles in use, subset where your licence allows, and use font-display: swap. Self-hosting also removes an extra third-party connection and the privacy questions that come with it, which matters for European TYPO3 sites."] },
  { id:"cdn-headers", tag:"07 / CDN & HEADERS", title:"Cache at the edge, honestly.",
    body:["A CDN or reverse proxy in front of TYPO3 can serve cacheable HTML and static assets close to visitors, but only if Cache-Control headers tell the truth. Static assets with versioned filenames can be cached long; HTML needs a policy that matches your publish workflow and invalidation, not wishful thinking. Logged-in, preview and form-result responses must stay private and uncached at shared layers — one cached private page is a security incident, not a performance win.",
    "Verify with response headers on live URLs: cache status, age, compression and content type. After publishing a change, confirm the new version is what visitors get and how long the old one can survive. That publish-to-live check belongs in the same routine as the sitemap and indexing checks in this series."],
    code:["Check live cache behaviour", `curl -sI https://example.com/ | grep -iE 'cache|age|content-encoding'
# Repeat for: a static asset, a logged-in page, a preview URL.
# Private responses must show private / no-store.`] },
  { id:"checklist", tag:"08 / CHECKLIST", title:"The order to work in.",
    body:["Performance work fails when it starts with the fun part. Work in this order, re-measuring after each layer so you know what actually moved:"],
    steps:[["1. Measure","Field data by template, Lighthouse for causes, cached vs uncached TTFB noted."],
    ["2. Cache & TTFB","Page cache actually hitting, no_cache and USER_INT audited, OPcache on, caches warmed after deploy."],
    ["3. LCP image","Right-sized srcset, modern format, eager with fetchpriority, discoverable in first HTML."],
    ["4. CLS","Dimensions on images, aspect-ratio on embeds, font-display swap, banners not pushing content."],
    ["5. INP","Component JS only where used, deferred, third parties audited, tested on a mid-range phone profile."],
    ["6. CSS & fonts","Lean critical CSS, compression verified, self-hosted subset fonts, only used weights."],
    ["7. Edge & headers","CDN policy matches publishing, private responses never shared-cached, headers checked live."],
    ["8. Re-measure & monitor","Same URLs, same method; then watch field data as templates and editors change content."]],
    callout:"No checklist guarantees a score. Editors uploading huge images or a new third-party script can undo a month of work — monitoring field data is part of the job, not an extra." },
 ],
 faqs: PERFORMANCE_FAQS_EN, ctaTitle:"TYPO3 site feeling slow?",
 cta:"I work on TYPO3 performance — page cache and TTFB audits, image and LCP fixes in Fluid templates, CLS/INP cleanup and cache-header checks — currently as a PHP & TYPO3 developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer.",
};
export function Typo3PerformanceGuideEn(){ return <GuidePage g={performanceEn}/>; }

export const SECURITY_FAQS_EN: [string,string][] = [
 ["What is the first TYPO3 security step for 2027?", "Confirm the site runs a TYPO3 version that still receives security fixes, subscribe to TYPO3 security advisories, and apply core security releases promptly. Hardening settings cannot compensate for a known, patched vulnerability left unpatched, or for an end-of-life version with no fixes coming."],
 ["Should MFA be mandatory for every TYPO3 backend user?", "For administrators, yes — make it non-negotiable. TYPO3 ships TOTP-based MFA and recovery codes in the core, and BE.requireMfa can enforce it (for all backend users, or for administrators only, depending on the value). Extending it to every editor is the stronger default where the team can support enrolment and recovery."],
 ["Is hiding the TYPO3 backend path enough security?", "No. Moving or restricting the backend path reduces noise, but it is not authentication. Combine it with MFA, least-privilege groups, login rate limiting, HTTPS everywhere and, where the organisation allows, VPN or IP allowlisting in front of the backend."],
 ["How do I lock the TYPO3 Install Tool in production?", "Remove the ENABLE_INSTALL_TOOL file when you are not actively using it, and use a strong, unique Install Tool password that is not shared with any backend account. The Install Tool can change system-wide settings, so treat access to it like server access and review who knows the password."],
 ["Do I need a Content Security Policy on a TYPO3 site?", "A CSP is strongly recommended: it tells browsers which sources may load scripts, styles, images and frames, which makes cross-site scripting harder to exploit. TYPO3 has a CSP API and backend module — start in report-only mode, read the reports, fix legitimate sources, then enforce."],
 ["How often should TYPO3 extensions be audited?", "At every security release, at every upgrade, and on a regular review cycle. Remove extensions that are unused, check composer audit output for known vulnerabilities in dependencies, and prefer maintained extensions with a clear update path. Inactive code can still be reachable."],
];
const securityEn: Guide = {
 badge:"TYPO3 SECURITY · HARDENING CHECKLIST", updated:"31 Dec 2026",
 title:"TYPO3 Security Hardening Checklist for 2027",
 lead:"A practical TYPO3 security checklist for 2027, in the order that matters: supported version and security releases first, then backend MFA and least privilege, Install Tool and configuration, extensions, HTTPS and CSP headers, uploads, forms, backups and monitoring — with the settings to check in your own installation.",
 meta:"MFA · Least privilege · CSP · Security releases",
 url:"https://ayush404.in/lab/typo3-security-hardening-checklist/",
 shareTitle:"TYPO3 Security Hardening Checklist for 2027 — Ayush Singh",
 prompt: promptFor("https://ayush404.in/lab/typo3-security-hardening-checklist/", "Then audit and harden the security of my TYPO3 website following the guide: supported version and security releases, backend MFA and least privilege, Install Tool, configuration, extensions, HTTPS/CSP headers, uploads, forms, backups and monitoring. Ask me before changing accounts, passwords or server settings.", ""),
 sections: [
  { id:"supported-version", tag:"01 / SUPPORTED VERSION", title:"Patchable beats hardened.",
    body:["Security starts with a version that can still be patched. Check your TYPO3 version against the official support roadmap: only supported releases receive security fixes, and once a version reaches end of life, every new advisory is a permanent exposure until you upgrade. If an upgrade is due in 2027, plan it now instead of discovering the deadline during an incident — the upgrade and migration guide in this series covers the process.",
    "Then make patching routine. Subscribe to TYPO3 security advisories, know who applies core security releases and how quickly, and keep PHP and server components on supported versions too. Test on staging, deploy, and verify the live version afterwards. A hardening checklist applied to an unpatched core is decoration."],
    steps:[["Version check","TYPO3, PHP and key extensions all on supported releases, with end-of-life dates noted in the calendar."],
    ["Advisory owner","One named person receives TYPO3 security advisories and owns the patch decision."],
    ["Patch routine","Staging test, deploy, verify live version — rehearsed before an urgent release arrives."]] },
  { id:"backend-access", tag:"02 / BACKEND ACCESS", title:"MFA on, privileges minimal.",
    body:["The backend is the most valuable door into a TYPO3 site: whoever gets in can change content, upload files and, with admin rights, create users. Give every person their own account — no shared logins — so actions and incidents can be attributed. Enforce MFA: TYPO3 ships TOTP and recovery codes in the core, and BE.requireMfa makes the second factor mandatory instead of optional. Administrators first, ideally every editor. Store recovery codes somewhere safe and offline, and define what happens when someone loses their device.",
    "Apply least privilege through backend user groups: each role sees only the modules, page trees, file mounts and fields it needs. Keep administrator and system maintainer rights to the few people who truly need them, and let technical staff work in a restricted account day to day. Review accounts regularly and disable access immediately when someone leaves or an agency engagement ends — stale accounts are a classic way back in."],
    code:["additional.php: backend hardening", `<?php
// config/system/additional.php — adapt values to your team
$GLOBALS['TYPO3_CONF_VARS']['BE']['requireMfa'] = 1; // 1 = all BE users
$GLOBALS['TYPO3_CONF_VARS']['BE']['loginRateLimit'] = 5;
$GLOBALS['TYPO3_CONF_VARS']['BE']['loginRateLimitInterval'] = '15 minutes';
$GLOBALS['TYPO3_CONF_VARS']['BE']['sessionTimeout'] = 3600;
$GLOBALS['TYPO3_CONF_VARS']['BE']['lockSSL'] = true;`],
    callout:"Login rate limiting slows brute-force attempts; it does not replace MFA. A stolen password plus a second factor is a failed login. A stolen password alone should never be enough." },
  { id:"install-tool-config", tag:"03 / INSTALL TOOL & CONFIG", title:"Lock the master key away.",
    body:["The Install Tool can change system-wide settings, so in production it stays locked: no ENABLE_INSTALL_TOOL file left behind after maintenance, and a strong, unique Install Tool password that differs from every backend password. Know who knows it, and rotate it when that group changes.",
    "Review the production configuration with the same suspicion. trustedHostsPattern must name your real domains — never a catch-all that accepts any Host header. displayErrors stays off for visitors, devIPmask stays empty outside local development, and debug output never reaches production. Secrets such as database credentials and API keys live in environment configuration, not in version control, and not in page content or TypoScript constants that editors can read."],
    steps:[["Install Tool locked","ENABLE_INSTALL_TOOL removed after use; unique password; holders reviewed."],
    ["Trusted hosts exact","trustedHostsPattern lists real domains only, verified after domain changes."],
    ["No debug in production","displayErrors off, devIPmask empty, error pages generic for visitors."],
    ["Secrets out of git","Credentials via environment config; rotate anything ever committed."]] },
  { id:"extensions", tag:"04 / EXTENSIONS & COMPOSER", title:"Every extension is attack surface.",
    body:["Extensions extend TYPO3 — and its risk. Inventory what is installed, remove what is unused (inactive code can still be reachable), and check that each remaining extension is maintained and compatible with your TYPO3 version. Prefer extensions from trusted sources with a visible release history, and read changelogs for security fixes the same way you read core advisories.",
    "Use Composer as a security tool, not just an installer: run composer audit to surface known vulnerabilities in dependencies, keep the lock file committed so deployments are reproducible, and update dependencies deliberately with testing instead of in a panic. Custom extensions deserve the same discipline — code review, no secrets in the repository, and input handling that assumes hostile data."],
    code:["Composer: audit dependencies", `composer audit          # known vulnerabilities in dependencies
composer outdated       # what is behind, and by how much
composer remove vendor/unused-extension   # shrink the surface`] },
  { id:"https-headers-csp", tag:"05 / HTTPS, HEADERS & CSP", title:"Encrypt everything, declare everything.",
    body:["Serve the whole site — frontend, backend, forms and downloads — over HTTPS with a valid certificate, redirect HTTP to HTTPS, and send HSTS so browsers never fall back to plain HTTP. Mixed content (HTTPS pages loading HTTP assets) breaks both security and trust; fix the asset URLs instead of ignoring the warnings.",
    "Add the standard security headers: X-Content-Type-Options: nosniff, a Referrer-Policy, a frame policy against clickjacking, and a restrictive Permissions-Policy. Then build a Content Security Policy with TYPO3's CSP API: start report-only, read the violation reports in the CSP backend module, allow the legitimate sources your templates and embeds need, and switch to enforcing. A CSP copied blindly from another site usually breaks embeds or allows everything — neither helps."],
    code:["Security headers to verify live", `curl -sI https://example.com/ | grep -iE \\
  'strict-transport|content-security|x-content-type|referrer-policy|permissions-policy'
# Every header present, values intentional — not copied blind.`] },
  { id:"uploads-files", tag:"06 / UPLOADS & FILE PERMISSIONS", title:"Uploaded files are untrusted code candidates.",
    body:["File uploads are where editors and attackers meet. Restrict which file types editors may upload, keep TYPO3's file type checks intact, and make sure uploaded files can never execute as code: the web server must not run PHP from fileadmin or any upload directory. Files in fileadmin are served directly by the web server, not by TYPO3, so give that folder its own rules.",
    "On the server, apply least privilege to the filesystem: the web server writes only where TYPO3 needs it (var, fileadmin, processed files), configuration and code stay read-only for the web process, and sensitive paths such as config, .env files and version-control directories are never web-accessible. Verify by trying to fetch them — a 403 or 404 is the only acceptable answer."],
    steps:[["Upload types restricted","Only the file types editors need; no executable extensions."],
    ["No code execution in uploads","Web server rules verified for fileadmin and upload folders."],
    ["Writable dirs minimal","Web process writes only where TYPO3 requires it."],
    ["Sensitive paths blocked","config, .env, .git not fetchable over HTTP — tested, not assumed."]] },
  { id:"forms-input", tag:"07 / FORMS & INPUT", title:"Validate on the server, escape on output.",
    body:["Every form is an input channel: contact forms, search, login, registration, file upload. Validate and filter input on the server — client-side checks are a usability aid, not security — and escape output in Fluid templates so user content cannot become markup. Keep TYPO3's CSRF protection intact in backend and custom forms, and add spam protection and rate limits to public forms so they cannot be abused for mail flooding or credential stuffing.",
    "The same rule covers custom code and integrations: database queries through prepared statements and TYPO3's query builder, never string-built SQL with user input; API keys scoped to the minimum permissions; webhook and API endpoints authenticated. If your site connects a CRM or other external system, the CRM integration guide in this series covers the credential and data-flow side."] },
  { id:"backups-monitoring", tag:"08 / BACKUPS & MONITORING", title:"Plan for the bad day.",
    body:["Hardening reduces risk; backups and monitoring decide how a bad day ends. Keep automated backups of database and files, stored separately from the web server, and — the step everyone skips — test restoring them. An untested backup is a hope, not a recovery plan. Know how long a restore takes and what data would be lost.",
    "Watch the site while it is healthy: check TYPO3's Status Report in the Reports module for its own security warnings, monitor uptime and certificate expiry, and keep an eye on backend login activity and file changes. Write down the incident basics before you need them: who is called, where backups live, how the site is taken offline, and how users are informed."],
    callout:"Restore test, not backup job. The green tick on a backup schedule proves a file was written. Only a restore proves you can recover." },
  { id:"checklist", tag:"09 / CHECKLIST", title:"The order to work in.",
    body:["Work top-down; each layer assumes the ones above it. Re-check after every upgrade, team change and new extension:"],
    steps:[["1. Supported & patched","TYPO3/PHP supported, advisories subscribed, security releases applied promptly."],
    ["2. Backend locked down","Personal accounts, MFA enforced, least-privilege groups, stale accounts disabled."],
    ["3. Install Tool & config","Install Tool locked, trusted hosts exact, debug off, secrets out of git."],
    ["4. Extensions audited","Unused removed, composer audit clean or consciously accepted, maintained sources only."],
    ["5. HTTPS & headers","HTTPS everywhere, HSTS, nosniff/referrer/frame headers, CSP enforced after report-only."],
    ["6. Uploads & permissions","Upload types restricted, no execution in fileadmin, sensitive paths not web-accessible."],
    ["7. Forms & input","Server-side validation, escaped output, CSRF intact, spam and rate limits on public forms."],
    ["8. Backups & monitoring","Backups restore-tested, Status Report checked, incident basics written down."]],
    callout:"No checklist makes a site unhackable. The goal for 2027 is a site that is patchable, least-privilege by default, monitored, and recoverable — with an owner for each of those words." },
 ],
 faqs: SECURITY_FAQS_EN, ctaTitle:"TYPO3 site due a security review?",
 cta:"I work on TYPO3 security hardening — version and patch audits, backend MFA and permission cleanup, CSP and header setup, extension reviews and backup checks — currently as a PHP & TYPO3 developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer.",
};
export function Typo3SecurityGuideEn(){ return <GuidePage g={securityEn}/>; }

export const FORMS_FAQS_EN: [string,string][] = [
 ["What is the best first spam defence for a TYPO3 form?", "A honeypot field plus server-side validation. The honeypot is invisible to people, catches bots that fill every field they can parse, sends nothing to a third party, and costs real visitors nothing. Add a minimum fill-in time and rate limiting next, and only reach for a visible captcha if measured spam still gets through."],
 ["Does a TYPO3 contact form need a consent checkbox under GDPR?", "Not automatically. Answering a contact enquiry usually rests on pre-contractual steps or legitimate interests, so a mandatory consent checkbox can be the wrong legal basis. What every form does need is a clear privacy notice at the point of collection. Consent becomes central for marketing, newsletters and non-essential third-party services such as some captchas — and then it must be freely given, specific, informed and unambiguous, never pre-ticked. This guide is engineering practice, not legal advice; confirm the basis for your form with your data protection adviser."],
 ["When is double opt-in required for TYPO3 forms?", "Double opt-in is the accepted way in Germany to prove consent for marketing email: the address is stored unconfirmed, a confirmation email is sent, and only the click activates the subscription. Powermail supports double opt-in natively, and newsletter tools do the same. Keep the confirmation email free of advertising, expire unconfirmed records, and log timestamp, source form and consent text version."],
 ["Is Google reCAPTCHA GDPR-compliant on a TYPO3 site?", "It is a risk to manage, not a checkbox. reCAPTCHA loads Google JavaScript and transmits the visitor IP address to Google, so loading it before consent is hard to justify in the EU. Options: load it only after consent, use a privacy-friendlier alternative such as Friendly Captcha or Cloudflare Turnstile with the same consent analysis, or skip third-party captchas entirely with a honeypot, time trap and rate limits."],
 ["How long should TYPO3 form submissions be stored?", "Only as long as the purpose requires. Decide a retention period per form, delete or anonymise submissions after it, and apply the same rule to email inboxes, CRM copies, logs and backups. Powermail stores submissions in the database by default — that storage needs a retention rule and access control, not just a spam filter."],
 ["Powermail or the TYPO3 core form framework for GDPR?", "Both can be run in a GDPR-conscious way. The core form framework (EXT:form) keeps things lean and includes a honeypot; Powermail adds a spam shield with scoring, double opt-in and submission storage in the backend. The deciding factors are your editors' workflow, double opt-in needs, and how you govern stored submissions — not the logo on the extension."],
];
const formsEn: Guide = {
 badge:"TYPO3 FORMS · SPAM & GDPR", updated:"31 Dec 2026",
 title:"TYPO3 Forms Spam Protection and GDPR: Honeypot, Consent and Double Opt-In",
 lead:"Stop form spam without punishing real visitors or creating a GDPR problem: start with an invisible honeypot, time trap and rate limits, choose captchas with consent in mind, get the legal basis and privacy notice right per form, use double opt-in where marketing consent must be proven, and govern how long submissions are stored.",
 meta:"Honeypot · Consent · Double opt-in · Retention",
 url:"https://ayush404.in/lab/typo3-forms-spam-protection-gdpr/",
 shareTitle:"TYPO3 Forms Spam Protection and GDPR — Ayush Singh",
 prompt: promptFor("https://ayush404.in/lab/typo3-forms-spam-protection-gdpr/", "Then audit my TYPO3 forms following the guide: inventory every public form and its legal basis, add or verify honeypot, time trap and rate limiting, review any captcha for consent and third-party data transfer, check privacy notice, consent wording and double opt-in for marketing forms, and set retention rules for stored submissions. Ask me before changing legal texts or deleting stored submissions.", ""),
 sections: [
  { id:"inventory", tag:"01 / INVENTORY FIRST", title:"Know every form you run.",
    body:["Spam protection and GDPR both start with an inventory, not a plugin. List every public form on the site — contact, quote request, newsletter, registration, application, search with personal data — and for each one note what fields it collects, where submissions go (email, database, CRM), who can read them, and how long they are kept. Forms nobody owns are where spam and stale personal data accumulate.",
    "For each form, name the purpose in one sentence. That sentence decides everything downstream: which fields are actually necessary, which legal basis applies, whether double opt-in is needed, and when the data must be deleted. A field you cannot justify by the purpose is a field to remove — data minimisation is also spam reduction, because shorter forms convert better and give bots less to fill."],
    steps:[["Form inventory","Every public form listed with owner, fields, destination and retention."],
    ["Purpose per form","One sentence each; fields that do not serve it are removed."],
    ["Destinations mapped","Email, database and CRM copies all known — not just the first one."]] },
  { id:"honeypot", tag:"02 / HONEYPOT", title:"Invisible first: the honeypot.",
    body:["A honeypot is a field people never see and never fill, but simple bots fill every field they can parse. If it arrives non-empty, the submission is rejected on the server — silently, with a normal-looking response, so the bot learns nothing. TYPO3's core form framework includes a honeypot element, and Powermail's spam shield scores a honeypot indicator among other signals. It sends nothing to a third party, needs no consent banner, and adds zero friction for visitors, which is why it goes in first, always.",
    "Implementation details matter. Hide the field with CSS positioning rather than relying on it being unparseable, give it a plausible field name, keep it out of the tab order and away from screen-reader confusion with a clear label for anyone who does land on it, and never trust a client-side check alone — the rejection decision happens on the server. On fully cached pages, make sure the honeypot still renders in the cached HTML; a defence that only exists on uncached pages protects the pages bots do not use."],
    code:["Honeypot pattern (concept)", `<!-- People never see or fill this; bots fill everything -->
<div class="hp-field" aria-hidden="true">
  <label>Leave this field empty
    <input type="text" name="company_website" tabindex="-1" autocomplete="off">
  </label>
</div>
/* Server: if company_website is non-empty -> drop silently,
   return the normal success response. */`],
    callout:"Reject silently. An error message teaches the bot which field betrayed it; a normal success page teaches it nothing." },
  { id:"time-rate", tag:"03 / TIME TRAP & RATE LIMITS", title:"Too fast is not human.",
    body:["The second invisible layer is time. A person needs seconds to read and complete a form; a script submits in milliseconds. Record when the form was rendered, and treat submissions that arrive implausibly fast as spam. The timestamp must be stamped per page load — on a cached TYPO3 page that means a signed token or a small script, not a build-time value that never trips. Combine it with the honeypot rather than replacing it: each layer catches a different bot behaviour.",
    "Rate limiting is the third layer: cap submissions per IP address and per email address over a window, at the application or reverse-proxy level, so a determined bot cannot flood the mailbox or the Powermail submission table even when individual submissions look plausible. Log validation failures without storing submitted values — counts and reasons are enough to tune thresholds, and logs full of personal data create the very GDPR problem you are trying to avoid."],
    steps:[["Minimum fill-in time","Per-load timestamp or signed token; too-fast submissions dropped silently."],
    ["Rate limits","Per IP and per email caps on public forms, tuned from failure logs."],
    ["Failure logging","Reasons and counts only — no submitted personal data in logs."]] },
  { id:"captcha-gdpr", tag:"04 / CAPTCHA & GDPR", title:"A captcha is a data transfer.",
    body:["Visible captchas work, but they are the last resort, not the default: every challenge costs real conversions, and accessibility suffers. There is also a privacy price. Google reCAPTCHA loads JavaScript from Google and transmits the visitor's IP address to Google before the person has agreed to anything — in the EU that is difficult to justify without prior consent, which is why reCAPTCHA integrations are commonly gated behind the consent banner or replaced.",
    "If spam pressure genuinely demands a challenge after honeypot, time trap and rate limits, evaluate privacy-friendlier options such as Friendly Captcha (a German provider, no tracking) or Cloudflare Turnstile, and run the same analysis for each: what data leaves the browser, to whom, where is it processed, and is consent needed before it loads? Whatever you choose, verify the token on the server — a captcha checked only in the browser is decoration — and add its domains to your Content Security Policy deliberately, as covered in the security hardening guide in this series."],
    callout:"Escalate in order: honeypot, time trap, rate limits, then — only with measured spam still arriving — a captcha chosen with its data transfer in mind." },
  { id:"consent", tag:"05 / CONSENT & LEGAL BASIS", title:"Consent is a legal basis, not a checkbox.",
    body:["The most common GDPR mistake on TYPO3 forms is a mandatory consent checkbox on every contact form. Answering an enquiry normally rests on pre-contractual steps or legitimate interests; bolting consent on top creates a basis you then have to honour — including withdrawal — for processing you would do anyway. What every form does need is transparency at the point of collection: who is responsible, why the data is collected, and a link to the privacy notice, placed where the person actually submits.",
    "Consent is the right basis where it is genuinely optional: marketing emails, newsletters, and non-essential third-party services. Then it must be freely given, specific, informed and unambiguous — an unticked checkbox with specific wording next to a linked privacy notice, never pre-ticked and never bundled into terms acceptance. And you must be able to prove it: store the timestamp, the form, and the version of the consent text with the record. This is engineering practice, not legal advice — have your data protection adviser confirm the basis per form."],
    steps:[["Basis per form","Contact enquiry, contract, marketing — named explicitly, not defaulted to consent."],
    ["Privacy notice at submit","Responsible party, purpose and privacy link where the person submits."],
    ["Consent done properly","Unticked, specific, unbundled — and provable with timestamp and text version."]] },
  { id:"double-opt-in", tag:"06 / DOUBLE OPT-IN", title:"Prove marketing consent with double opt-in.",
    body:["For newsletters and marketing, double opt-in is the accepted proof pattern in Germany: the address is stored as unconfirmed, a confirmation email with a signed link is sent, and only the click activates the subscription. Someone else's address typed into your form never becomes a marketing recipient, and you hold evidence of consent with timestamp and source. Powermail supports double opt-in natively — submissions stay hidden until the confirmation link is clicked — and dedicated newsletter extensions do the same.",
    "Run it cleanly: the confirmation email contains no advertising, unconfirmed records expire and are deleted after a short window, the confirmation link is signed so it cannot be forged or enumerated, and unsubscribing is as easy as subscribing. If submissions flow into a CRM or mailing tool, the confirmation state must flow with them — an unconfirmed address must never enter a campaign because a sync ignored the flag. The CRM integration guide in this series covers that data-flow side."],
    code:["Powermail double opt-in (TypoScript sketch)", `plugin.tx_powermail.settings.setup.main.optin = 1
plugin.tx_powermail.settings.setup.optin {
  subject = Please confirm your submission
  senderName = Your Website
  senderEmail = noreply@example.com
}
# Submission stays hidden until the signed confirmation
# link is clicked; unconfirmed records expire.`] },
  { id:"retention", tag:"07 / STORAGE & RETENTION", title:"Submissions are personal data. Govern them.",
    body:["Spam defence decides what gets in; retention decides how long it stays. Powermail stores submissions in the database by default, contact forms land in inboxes, and copies spread to CRMs, ticket systems and backups. Each copy needs the same rule: a retention period tied to the purpose, deletion or anonymisation after it, and access limited to the people who handle enquiries. A submission table nobody cleans is a data breach waiting for a date.",
    "Apply the same discipline to the machinery around the form: validation and spam logs without submitted values, email notifications that do not echo unnecessary personal data, file uploads from application forms stored outside the web root with restricted types, and a deletion process that also reaches backups on their rotation. When someone asks what you hold about them, the form inventory from step one is how you answer completely."],
    steps:[["Retention per form","Period tied to purpose; deletion scheduled, not remembered."],
    ["Access control","Submission storage readable only by the people who handle enquiries."],
    ["Copies included","Inbox, CRM, logs and backups follow the same deletion rule."]] },
  { id:"checklist", tag:"08 / CHECKLIST & TESTING", title:"Test like a bot, then like a visitor.",
    body:["Before calling a form done, submit it four ways: as a normal visitor (must succeed), with the honeypot filled (must be dropped silently), instantly via script (must trip the time trap), and repeatedly in a burst (must hit the rate limit). Then check the records: consent proof stored where consent applies, unconfirmed double opt-in records expiring, and no personal data in the failure log. Re-run the same test after every TYPO3 or extension update — form behaviour changes quietly."],
    steps:[["1. Inventory & purpose","Every form owned, fields minimised, destinations mapped."],
    ["2. Honeypot on","Server-side rejection, silent success response, works on cached pages."],
    ["3. Time trap & rate limits","Too-fast and flooding submissions stopped; failures logged without values."],
    ["4. Captcha only if needed","Chosen for its data transfer, consent-gated, verified server-side."],
    ["5. Legal basis & notice","Basis named per form; privacy notice at the submit point."],
    ["6. Double opt-in for marketing","Unconfirmed until clicked; confirmation mail ad-free; records expire."],
    ["7. Retention & access","Deletion scheduled for every copy; submissions access-controlled."],
    ["8. Four-way test","Visitor, honeypot, instant and burst submissions all behave as designed."]],
    callout:"The goal is a form a bot cannot abuse, a visitor barely notices, and a data protection adviser can follow — invisible defences first, consent where it belongs, and no submission kept longer than its purpose." },
 ],
 faqs: FORMS_FAQS_EN, ctaTitle:"TYPO3 forms full of spam, or unsure about consent?",
 cta:"I work on TYPO3 forms — honeypot and spam-shield setup, captcha and consent review, double opt-in, and submission retention cleanup — currently as a PHP & TYPO3 developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer.",
};
export function Typo3FormsGuideEn(){ return <GuidePage g={formsEn}/>; }

export const MULTILINGUAL_FAQS_EN: [string,string][] = [
 ["How does TYPO3 generate hreflang tags?", "On a one-tree multilingual site, TYPO3 generates hreflang alternates from the language configuration in the site config, provided the page is translated and the language is enabled in the frontend. EXT:seo handles the canonical side. Always verify in the delivered HTML: each version must list itself and every other version with fully qualified URLs, plus x-default, or search engines may ignore the annotations."],
 ["Should English be at the root and German under /de/, or both prefixed?", "Either works if it is consistent and stable. A common TYPO3 setup for a European audience is the primary language at the root and additional languages prefixed, for example English at / and German at /de/. What matters is that the site config base per language, internal links, canonicals, hreflang and the sitemap all agree, and that you do not change the scheme later without redirects."],
 ["What is a doorway page in a multilingual TYPO3 site?", "A doorway page exists mainly to rank for a query and funnel visitors elsewhere, rather than to serve them on that page. In multilingual setups the risk is mass-produced location or language pages with swapped city or language names and near-identical thin content. Real translations of real pages are fine; hundreds of templated variants with no unique value are the pattern search engines penalise."],
 ["What fallback type should a TYPO3 language use?", "It depends on the editorial promise. Strict fallback shows content only from the configured fallback chain and hides untranslated elements, which keeps a German page from silently mixing in English blocks. A free fallback shows default-language content where no translation exists, which is convenient during rollout but can publish half-translated pages. Decide per language, document it, and test an untranslated page before launch."],
 ["Do translated TYPO3 pages need separate canonicals?", "Yes. Each language version is its own indexable page and should canonicalise to itself, while hreflang links the versions together. Canonicalising the German page to the English one tells search engines the German version is a duplicate and can remove it from results. Check that only one component outputs canonical and hreflang tags, so EXT:seo and another SEO extension do not duplicate them."],
 ["How do I test hreflang on a TYPO3 site?", "Open the English and German version of the same page, view source, and confirm both list en, de and x-default with absolute https URLs and return links to each other. Then check an untranslated page, the sitemap alternates if you use them, and the language menu links. Repeat after site config or EXT:seo changes, and use Search Console international targeting reports where available."],
];
const multilingualEn: Guide = {
 badge:"TYPO3 MULTILINGUAL · HREFLANG EN/DE", updated:"31 Dec 2026",
 title:"TYPO3 Multilingual and hreflang Guide: EN/DE Without Doorway Pages",
 lead:"Set up English and German in TYPO3 the way search engines and editors both understand: one page tree, languages declared in the site configuration, deliberate fallbacks, self-referencing canonicals, reciprocal hreflang with x-default, translated slugs and metadata — and real translated content instead of templated doorway variants.",
 meta:"Site config · Fallbacks · hreflang · x-default",
 url:"https://ayush404.in/lab/typo3-multilingual-hreflang-guide/",
 shareTitle:"TYPO3 Multilingual and hreflang Guide — Ayush Singh",
 prompt: promptFor("https://ayush404.in/lab/typo3-multilingual-hreflang-guide/", "Then audit my TYPO3 multilingual setup following the guide: check the site configuration languages, bases and fallbacks, verify reciprocal hreflang with x-default and self-referencing canonicals in the delivered HTML, review translated slugs, metadata and sitemap alternates, and flag any templated location or language pages that look like doorway pages. Ask me before changing language bases, slugs or fallback behaviour.", ""),
 sections: [
  { id:"one-tree", tag:"01 / ONE TREE, REAL TRANSLATIONS", title:"Start with the model, not the tags.",
    body:["TYPO3 multilingual works best on the one-tree principle: one page tree, each page translated into the site languages, content elements connected to their default-language originals. Editors see what is translated and what is missing, URLs stay in sync, and TYPO3 can generate hreflang alternates automatically because it knows which pages belong together. Separate trees per language break that mapping and turn hreflang into manual bookkeeping that drifts.",
    "Decide the language promise before configuring anything. Which languages are public, which pages must exist in every language, and what happens on a page that is not translated yet — hidden, shown in the fallback language, or redirected to the language homepage? Those three answers drive the site config, the fallback type and the language menu behaviour. Write them down; most multilingual bugs are undecided policy, not broken code."],
    steps:[["One page tree","Translations connected to default-language pages and content."],
    ["Public languages named","Only finished languages enabled in the frontend."],
    ["Untranslated-page policy","Hidden, fallback or redirect — decided before launch."]] },
  { id:"site-config", tag:"02 / SITE CONFIGURATION", title:"Declare languages in the site config.",
    body:["Since TYPO3 v9, languages live in the site configuration under config/sites/, editable in the Sites module and versioned as YAML. Each language gets a languageId (0 for the default), a base such as / for English and /de/ for German, a locale, an hreflang value such as en or de, and a fallback configuration. The hreflang value comes from this config, so a typo here is a typo in every alternate tag on the site.",
    "Choose hreflang values deliberately. Use a plain language code (en, de) when the content is for all speakers of that language, and add a region (en-GB, de-DE) only when the content genuinely differs by region — pricing, legal text, spelling, offers. Region variants you do not actually maintain create duplicate-looking alternates. And keep the base scheme stable: moving German from /de/ to a subdomain later means redirects, hreflang updates and sitemap changes all at once."],
    code:["Site config languages (YAML sketch)", `languages:
  - languageId: 0
    title: English
    base: /
    locale: en_GB.UTF-8
    iso-639-1: en
    hreflang: en
    typo3Language: default
    fallbackType: none
  - languageId: 1
    title: Deutsch
    base: /de/
    locale: de_DE.UTF-8
    iso-639-1: de
    hreflang: de
    typo3Language: de
    fallbackType: strict
    fallbacks: '0'`],
    callout:"The site config is the single source for language bases and hreflang values. If a tag looks wrong in the HTML, fix the config — never patch the output per page." },
  { id:"fallbacks", tag:"03 / FALLBACKS", title:"Fallbacks decide what visitors see.",
    body:["Fallback settings answer one question: when a translation is missing, what renders? With strict fallback, TYPO3 only uses the configured fallback chain and hides content that has no translation in that chain, so a German page never silently mixes English paragraphs. With a free fallback, untranslated elements fall back to the default language, which keeps pages looking complete during a rollout but can publish half-German pages that editors think are finished.",
    "Neither is universally right. A marketing site launching German section by section often hides untranslated pages from the German menu and sitemap until they are ready, while an intranet may prefer free fallback so nothing is ever empty. What is not acceptable is not knowing: test one untranslated page and one partly translated page in the frontend, check the language menu, and confirm the behaviour matches the policy from step one. Also hide unfinished languages in the frontend while editors translate — the Sites module supports exactly that."],
    steps:[["Strict fallback","No silent language mixing; untranslated content hidden."],
    ["Free fallback","Default-language content fills gaps during rollout."],
    ["Test untranslated pages","Frontend, menu and sitemap behaviour verified, not assumed."]] },
  { id:"hreflang", tag:"04 / HREFLANG & X-DEFAULT", title:"Reciprocal hreflang, or it is ignored.",
    body:["Hreflang annotations tell search engines which language versions of a page exist. The rules are strict and mechanical: every version lists itself and all other versions, the links are reciprocal (if English points to German, German must point back), URLs are fully qualified with https, and an x-default entry names the fallback for users whose language is not covered — in TYPO3 that is the first supported language. Break reciprocity and search engines may ignore the whole set.",
    "On a one-tree TYPO3 site these tags are generated for you from the site configuration, which is exactly why the model in step one matters. Your job is verification, not generation: view source on an English and a German page, confirm en, de and x-default are present with absolute URLs on both, and check that an untranslated page does not advertise a German alternate that 404s or redirects to the homepage. One source only — if EXT:seo and a second SEO extension both output alternates, you get duplicates."],
    code:["Expected output on both versions", `<link rel="alternate" hreflang="en"
  href="https://example.com/services/">
<link rel="alternate" hreflang="de"
  href="https://example.com/de/leistungen/">
<link rel="alternate" hreflang="x-default"
  href="https://example.com/services/">`],
    callout:"Check the delivered HTML on both language versions. Correct-looking configuration with broken output still fails — reciprocity is judged on what is served." },
  { id:"canonical-slugs", tag:"05 / CANONICALS, SLUGS & METADATA", title:"Each language canonicalises to itself.",
    body:["A translated page is not a duplicate. The German version canonicalises to its own German URL, the English version to its own, and hreflang — not the canonical — connects them. Canonicalising German to English tells search engines to drop the German page. With EXT:seo, TYPO3 sets canonicals automatically and editors can override per language; overrides are where accidents happen, so audit any page where the canonical host or language differs from the page itself.",
    "Translate the visible URL and metadata too. German slugs (leistungen, nicht services), German SEO title and description, German Open Graph text and image alt texts. A German page with an English slug and English meta description signals a machine-generated variant, performs worse with German searchers, and undermines the hreflang story. The same applies to structured data: inLanguage and translated names in schema, as covered in the schema JSON-LD guide in this series."],
    steps:[["Self-referencing canonicals","EN canonicalises to EN, DE to DE; hreflang links them."],
    ["Translated slugs","German URL segments for German pages, redirects if changed."],
    ["Translated metadata","SEO title, description, OG and alt text per language."]] },
  { id:"doorway", tag:"06 / NO DOORWAY PAGES", title:"Translations are content. Doorways are templates.",
    body:["A doorway page exists to rank and funnel, not to serve. The multilingual version of the pattern is familiar: hundreds of location pages with the city name swapped, or language variants that are the same thin text with a translated headline and English body. Search engines treat large sets of near-identical, low-value pages as a quality problem for the whole site, not just those URLs — the pages you actually care about pay for the templated ones.",
    "The test is simple: would this page still deserve to exist if search engines did not? A real German translation of a real service page passes. A German page for every city you might serve, with two sentences changed, does not. If location pages are genuinely needed, each one needs unique, useful substance — local team, local references, local specifics — or it should be consolidated into one strong page. Fewer, fully translated pages beat a complete-looking matrix of thin variants, in both languages."],
    callout:"Publish a language version when it is a real translation of real content. If the honest answer is 'we generated it for coverage', it is a doorway risk — consolidate or remove it." },
  { id:"sitemap-menu", tag:"07 / SITEMAP & LANGUAGE MENU", title:"Sitemap and menu must tell the same story.",
    body:["Your XML sitemap, language menu and hreflang tags are three statements of the same fact: which language versions exist. When they disagree — the menu links to a German page the sitemap omits, or the sitemap lists German URLs that redirect to English — search engines trust all three less. Generate the sitemap from the same site configuration (EXT:seo provides one via its sitemap site set), include only indexable, translated pages, and keep untranslated or hidden-language URLs out.",
    "The language menu deserves the same care. Link to the translated version of the current page when it exists, and decide what it does when it does not: link to the language homepage, or hide the option. Never link to a URL that 404s, and never force-redirect visitors by IP or browser language without a visible way back — automatic redirects trap users and crawlers in the wrong language. A clear, persistent language switcher respects both."],
    steps:[["Sitemap from site config","Only indexable translated pages, alternates consistent."],
    ["Menu links to translations","Current page in the other language, or a decided fallback."],
    ["No forced redirects","Suggest a language; never trap visitors or crawlers in one."]] },
  { id:"checklist", tag:"08 / CHECKLIST & TESTING", title:"Verify both languages, page by page type.",
    body:["Test by page type, not by hope: homepage, a translated service page, an untranslated page, a partly translated page, and a news or detail page in each language. On each, view source for reciprocal hreflang with x-default, a self-referencing canonical, correct lang attribute, translated slug and metadata. Then check the sitemap and the language menu against the same list. Re-run after site config, EXT:seo or routing changes — multilingual output breaks quietly."],
    steps:[["1. One tree, real translations","Connected page and content translations, policy for gaps."],
    ["2. Languages in site config","Bases, locales and hreflang values declared once, in YAML."],
    ["3. Fallback behaviour tested","Untranslated and partly translated pages render as decided."],
    ["4. Reciprocal hreflang","en, de and x-default, absolute URLs, on both versions."],
    ["5. Self-canonicals & slugs","Each language canonicalises to itself, translated URLs."],
    ["6. No doorway variants","Every language/location page has unique substance or goes."],
    ["7. Sitemap & menu agree","Same language versions everywhere; no forced redirects."],
    ["8. Page-type test","Home, translated, untranslated and detail pages checked in source."]],
    callout:"Multilingual TYPO3 is mostly discipline: one tree, honest translations, config-driven hreflang, and verification in the delivered HTML. Get those right and English and German reinforce each other instead of competing." },
 ],
 faqs: MULTILINGUAL_FAQS_EN, ctaTitle:"TYPO3 site in English and German, but hreflang is a mess?",
 cta:"I work on TYPO3 multilingual setups — site configuration, language fallbacks, hreflang and canonical audits, translated slugs and metadata, and cleaning up templated doorway-style pages — currently as a PHP & TYPO3 developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer.",
};
export function Typo3MultilingualGuideEn(){ return <GuidePage g={multilingualEn}/>; }
