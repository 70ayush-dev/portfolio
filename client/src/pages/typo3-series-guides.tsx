import { useEffect, useState } from "react";
import { Navigation, Footer, Arrow } from "../components/platform-layout";
import { BitsText, BitsControl } from "../components/reactbits/experience";
import { Copy, Check, Link2, Share2, Sparkles, Layers, Zap, ShieldCheck } from "lucide-react";

type Section = { id: string; tag: string; title: string; body: string[]; code?: [string, string]; steps?: [string, string][]; callout?: string };
type Guide = { badge: string; title: string; lead: string; meta: string; url: string; shareTitle: string; prompt: string; sections: Section[]; faqs: [string,string][]; ctaTitle: string; cta: string; de?: boolean };
const CLUSTER_EN: [string,string][] = [["TYPO3 upgrade & migration","/lab/typo3-upgrade-migration/"],["TYPO3 schema JSON-LD","/lab/typo3-schema-json-ld/"],["TYPO3 SEO, AEO & GEO","/lab/typo3-seo-aeo-geo/"],["Search Console, Bing, Yandex & IndexNow","/lab/typo3-search-console-indexnow/"],["TYPO3 CRM integration","/lab/typo3-crm-integration/"]];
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
      <div className="guide-meta-strip"><span>{g.de ? "Anleitung von Ayush Singh" : "Engineering fieldguide by Ayush Singh"}</span><span>·</span><span>{g.meta}</span><span>·</span><span>{g.de ? "Aktualisiert 30. Dez. 2026" : "Updated 30 Dec 2026"}</span></div>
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
