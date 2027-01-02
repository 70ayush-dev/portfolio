import { useEffect, useState } from "react";
import { Navigation, Footer, Arrow } from "../components/platform-layout";
import { BitsText, BitsControl } from "../components/reactbits/experience";
import { AuthorBox } from "../components/guide-extras";
import { Copy, Check, Link2, Share2, Sparkles, Layers, Zap, ShieldCheck } from "lucide-react";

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

export const UPGRADE_FAQS_EN: [string,string][] = [
  ["Can I upgrade TYPO3 directly from v11 to v14?", "Plan it as a staged migration, not one jump. Bring the site to a current v11/v12 state first, audit extensions, then move through the LTS steps on staging, running the upgrade wizards and database compare at each stage. The exact path depends on your extensions and custom code."],
  ["Which PHP version do TYPO3 v13 and v14 need?", "TYPO3 v13 and v14 run on PHP 8.2 to 8.5. TYPO3 v12 supports PHP 8.1 to 8.4 and v11 supports PHP 7.4 to 8.3, so PHP 8.2 or 8.3 is the overlap that lets you update the platform before the TYPO3 major version."],
  ["Do I need Composer for a TYPO3 upgrade?", "Composer is the recommended installation method and makes major upgrades far more predictable: version constraints, dependency resolution and lock files show exactly what will change before anything is deployed."],
  ["What usually breaks in a TYPO3 migration?", "Third-party extensions without a release for the target version, removed or changed core APIs in custom code, old TypoScript and Fluid templates, and PHP version changes. That is why the extension and deprecation audit comes before the Composer update."],
  ["How long does a TYPO3 upgrade take?", "It depends on extension count, custom code, content volume and how many major versions you skip. A small site with maintained extensions can be a short project; a large multi-site installation with custom extensions needs a proper audit and staging phase first."],
  ["Should I upgrade to v13 or v14?", "If your extensions already support v14, going to the current LTS avoids repeating the project soon. If key extensions only support v13, upgrade to v13 LTS first and plan v14 as the next step."],
];
export const UPGRADE_FAQS_DE: [string,string][] = [
  ["Kann ich TYPO3 direkt von v11 auf v14 updaten?", "Planen Sie es als gestufte Migration, nicht als einen Sprung. Bringen Sie die Website zuerst auf einen aktuellen v11-/v12-Stand, prüfen Sie alle Extensions und gehen Sie dann auf einer Staging-Umgebung durch die LTS-Schritte — inklusive Upgrade-Wizards und Datenbankvergleich auf jeder Stufe."],
  ["Welche PHP-Version brauchen TYPO3 v13 und v14?", "TYPO3 v13 und v14 laufen mit PHP 8.2 bis 8.5. TYPO3 v12 unterstützt PHP 8.1 bis 8.4, v11 PHP 7.4 bis 8.3. PHP 8.2 oder 8.3 ist also die Überlappung, mit der Sie zuerst die Plattform und danach die TYPO3-Hauptversion aktualisieren."],
  ["Brauche ich Composer für ein TYPO3-Update?", "Composer ist die empfohlene Installationsmethode und macht große Updates deutlich planbarer: Versions-Constraints, Abhängigkeitsauflösung und Lock-Datei zeigen genau, was sich ändert, bevor etwas deployed wird."],
  ["Was geht bei einer TYPO3-Migration typischerweise kaputt?", "Extensions ohne Release für die Zielversion, entfernte oder geänderte Core-APIs in eigenem Code, altes TypoScript und Fluid-Templates sowie PHP-Versionswechsel. Deshalb kommt das Extension- und Deprecation-Audit vor dem Composer-Update."],
  ["Wie lange dauert ein TYPO3-Upgrade?", "Das hängt von Extension-Anzahl, eigenem Code, Content-Umfang und übersprungenen Hauptversionen ab. Eine kleine Website mit gepflegten Extensions ist ein kurzes Projekt; große Multi-Site-Installationen mit eigenen Extensions brauchen zuerst Audit und Staging."],
  ["Auf v13 oder v14 upgraden?", "Wenn Ihre Extensions v14 bereits unterstützen, erspart das aktuelle LTS eine baldige Wiederholung. Unterstützen wichtige Extensions nur v13, upgraden Sie zuerst auf v13 LTS und planen v14 als nächsten Schritt."],
];

const AI_PROMPT_EN = `Read this guide first: https://ayush404.in/lab/typo3-upgrade-migration/

Then help me upgrade my TYPO3 website, following the guide step by step.

1. Ask me: my current TYPO3 version (v11/v12/v13), target version (v13/v14 LTS), PHP version, database, Composer or classic install, and whether this is local, staging or production.
2. Audit before changing anything: list core and extension versions, check which extensions support the target TYPO3 version, and flag custom code using removed or deprecated APIs. Show me the audit and wait for my OK.
3. Work only on a copy or staging environment with a full database + file backup. Never upgrade production directly.
4. Update PHP first to a version both my current and target TYPO3 support (PHP 8.2/8.3 overlap), test, then update TYPO3 with Composer in small, committed steps.
5. Run the upgrade wizards and database schema update, clear caches, and fix errors one by one. Explain each command in one line before running it.
6. Verify: frontend pages, backend login, forms, search, languages, scheduler tasks, image rendering and error logs. Give me a test checklist with results.
7. Stop and ask me before anything destructive, paid, or production-changing. Never print or commit credentials.
8. When done, summarise what changed, what still needs manual testing, and the rollback plan.`;
const AI_PROMPT_DE = `Lies zuerst diese Anleitung: https://ayush404.in/de/typo3-update-migration/

Hilf mir dann, meine TYPO3-Website Schritt für Schritt zu upgraden.

1. Frag mich: meine aktuelle TYPO3-Version (v11/v12/v13), Zielversion (v13/v14 LTS), PHP-Version, Datenbank, Composer- oder klassische Installation und ob es lokal, Staging oder Produktion ist.
2. Prüfe vor jeder Änderung: Core- und Extension-Versionen auflisten, Zielversions-Support jeder Extension prüfen, eigenen Code mit entfernten oder deprecated APIs markieren. Zeig mir das Audit und warte auf mein OK.
3. Arbeite nur auf einer Kopie oder Staging-Umgebung mit vollständigem Datenbank- und Datei-Backup. Nie direkt die Produktion upgraden.
4. Aktualisiere zuerst PHP auf eine Version, die aktuelle und Ziel-TYPO3-Version unterstützen (Überlappung PHP 8.2/8.3), teste, dann TYPO3 per Composer in kleinen, committeten Schritten updaten.
5. Upgrade-Wizards und Datenbank-Schema-Update ausführen, Caches leeren, Fehler einzeln beheben. Erkläre jeden Befehl in einer Zeile, bevor du ihn ausführst.
6. Verifiziere: Frontend-Seiten, Backend-Login, Formulare, Suche, Sprachen, Scheduler-Tasks, Bildausgabe und Error-Logs. Gib mir eine Test-Checkliste mit Ergebnissen.
7. Stopp und frag mich vor allem Zerstörerischen, Kostenpflichtigen oder Produktionsänderungen. Gib nie Zugangsdaten aus und committe sie nie.
8. Fasse am Ende zusammen, was sich geändert hat, was noch manuell getestet werden muss und wie der Rollback-Plan aussieht.`;

const CODE = {
  audit: `# 1. Where are we? PHP, Composer, TYPO3 and extension versions
php -v
composer --version
vendor/bin/typo3 --version
composer show "typo3/cms-*" | grep -E "name|versions"

# 2. Which extensions block the target version? (example: v13)
composer why-not typo3/cms-core ^13.4

# 3. Outdated packages at a glance
composer outdated "typo3/*"`,
  update: `# On staging, in a dedicated upgrade branch.
# First raise the TYPO3 constraints in composer.json to the target LTS,
# e.g. "typo3/cms-core": "^13.4" (or "^14.3"), then:
composer update "typo3/cms-*" --with-all-dependencies

# If Composer cannot resolve, read the conflict — it names the
# extension that still blocks the target version. Fix that first,
# never force the update with --ignore-platform-reqs in production.`,
  wizards: `# Run all upgrade wizards, update the DB schema, clear caches
vendor/bin/typo3 upgrade:run
vendor/bin/typo3 database:updateschema
vendor/bin/typo3 extension:setup
vendor/bin/typo3 cache:flush

# Then check the backend: Admin Tools > Upgrade and
# Admin Tools > Environment for anything still flagged.`,
};

function FaqList({ faqs }: { faqs: [string,string][] }) {
  return (<div className="guide-steps-list">{faqs.map(([q,a]) => (
    <div className="guide-step-item" key={q}><span className="step-num">Q</span><div>
      <BitsText as="h3">{q}</BitsText><p>{a}</p></div></div>))}</div>);
}

export function Typo3UpgradeGuideEn() {
  const toc = [["ai-prompt","Fast way: AI prompt"],["versions","Versions & PHP"],["audit","Audit first"],["manual","Manual upgrade"],["testing","Testing & go-live"],["troubleshooting","Troubleshooting"],["faq","FAQ"]] as const;
  return (<><Navigation /><main id="main" className="guide-page">
    <header className="guide-hero">
      <div className="guide-hero-badge"><span>LAB FIELDGUIDE · TYPO3 v11–v14</span><span>UPGRADE · MIGRATION · COMPOSER</span></div>
      <BitsText as="h1" className="guide-title">TYPO3 upgrade, <em>without the drama.</em></BitsText>
      <p className="guide-lead">A <strong>TYPO3 upgrade</strong> from v11 or v12 to <strong>v13 or v14 LTS</strong> is a migration project. It becomes predictable when you audit first, update PHP before TYPO3, and rehearse everything on staging. This guide shows the order that works: version and PHP requirements, extension audit, Composer update, upgrade wizards, database compare, testing and a calm go-live checklist.</p>
      <div className="guide-meta-strip"><span>Engineering fieldguide by Ayush Singh</span><span>·</span><span>TYPO3 · PHP · Composer · Upgrade Wizards</span><span>·</span><span>Updated 30 Dec 2026</span></div>
      <ShareBar url="https://ayush404.in/lab/typo3-upgrade-migration/" title="TYPO3 Upgrade Guide: v11/v12 to v13/v14" />
    </header>
    <ReadingProgress />
    <nav className="blog-toc" aria-label="On this page"><span>On this page</span>{toc.map(([id,label]) => (<a key={id} href={`#${id}`}>{label}</a>))}</nav>

    <section className="section guide-section" id="ai-prompt">
      <div className="guide-step-tag">⚡ FAST WAY</div>
      <BitsText as="h2">Paste this prompt to your AI.</BitsText>
      <p className="guide-body">Don’t want to read the whole guide? Copy this prompt into your AI coding assistant — it will read this page, audit your installation first and walk the upgrade with you on staging. Prefer doing it yourself? The full manual guide is right below.</p>
      <CodeBlock title="Copy-paste prompt for your AI" code={AI_PROMPT_EN} />
    </section>

    <section className="section guide-section" id="versions">
      <div className="guide-step-tag">01 / VERSIONS & PHP</div>
      <BitsText as="h2">Pick the target, check the platform.</BitsText>
      <p className="guide-body">TYPO3 <strong>v13 and v14 run on PHP 8.2 to 8.5</strong>, with MariaDB 10.4.3+, MySQL 8.0.17+, PostgreSQL 10+ or SQLite 3.8.3+. TYPO3 v12 supports PHP 8.1 to 8.4 and v11 supports PHP 7.4 to 8.3 — so <strong>PHP 8.2 or 8.3 is the overlap</strong>: update PHP first while the old TYPO3 still runs, test, and only then raise TYPO3 itself. Changing PHP and TYPO3 in the same step makes every error twice as hard to attribute. Requirements per the official TYPO3 documentation — always re-check them for your exact target release before you start.</p>
      <div className="guide-paths-grid">
        <article className="guide-path-card featured"><span className="guide-path-badge"><Sparkles size={14} /> TARGET</span><BitsText as="h3">v14 if extensions allow</BitsText><p>If your extensions already support v14 LTS, go straight there and skip repeating the project. If key extensions only support v13, land on v13 LTS first.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Zap size={14} /> PHP FIRST</span><BitsText as="h3">Platform before CMS</BitsText><p>Move to PHP 8.2/8.3 on the current TYPO3, fix PHP deprecations in custom code, and deploy that as its own step.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Layers size={14} /> STAGED</span><BitsText as="h3">One LTS at a time</BitsText><p>From v11, plan the path through the LTS steps on staging, running wizards and database compare at each stage instead of one giant jump.</p></article>
      </div>
    </section>

    <section className="section guide-section" id="audit">
      <div className="guide-step-tag">02 / AUDIT FIRST</div>
      <BitsText as="h2">Know what will break, before it breaks.</BitsText>
      <p className="guide-body">Most upgrade pain is visible before you change anything: extensions without a target-version release, custom code calling removed core APIs, and templates using changed ViewHelpers. List everything, check each extension against the target version, and let Composer tell you what blocks the update.</p>
      <CodeBlock title="Audit commands" code={CODE.audit} />
      <div className="blog-callout"><ShieldCheck size={16} /> <strong>Rule of thumb:</strong> if an extension has no release for your target TYPO3 version, decide early — replace it, fork and patch it, or choose the lower LTS target. Discovering this mid-upgrade is what turns a planned migration into an emergency.</div>
    </section>

    <section className="section guide-section" id="tools">
      <div className="guide-step-tag">02B / EXISTING TOOLS</div>
      <BitsText as="h2">Use existing tools, do not build your own.</BitsText>
      <p className="guide-body">A TYPO3 upgrade already has maintained tooling for every layer — use it instead of writing custom migration scripts. <strong>Extension Scanner</strong> (built into TYPO3, System → Upgrade → Scan Extension Files) statically flags removed or deprecated core API usage in your extensions, with links to the matching changelog; treat it as a finder, not proof, because static analysis has false positives and negatives. <strong>TYPO3 Rector</strong> (Composer package ssch/typo3-rector) automatically refactors PHP code for newer TYPO3 and PHP versions, with rules for TYPO3 10 to 14 in current releases. <strong>TYPO3 Fractor</strong> (a9f/typo3-fractor) does the same for non-PHP files: TypoScript, Fluid templates, FlexForms, YAML and XLIFF. Run both only in a development checkout under version control, dry-run first, review every diff and test before anything reaches production — that warning is in both projects' own documentation.</p>
      <CodeBlock title="Install the upgrade tools (dev only)" code={"# PHP refactoring\ncomposer require --dev ssch/typo3-rector\n\n# TypoScript / Fluid / YAML / FlexForm refactoring\ncomposer require --dev a9f/typo3-fractor\n\n# Dry-run first, review the diff, then apply\nvendor/bin/rector process --dry-run\nvendor/bin/fractor process --dry-run"} />
      <p className="guide-body">Order that works: Extension Scanner to find the problems, Rector and Fractor to fix the mechanical ones, upgrade wizards for data and configuration, then manual review and testing for everything the tools cannot decide. More in this series: <a className="text-link" href="/lab/typo3-schema-json-ld/">TYPO3 schema JSON-LD</a>, <a className="text-link" href="/lab/typo3-seo-aeo-geo/">TYPO3 SEO, AEO &amp; GEO</a> and <a className="text-link" href="/lab/typo3-search-console-indexnow/">Search Console, Bing, Yandex &amp; IndexNow</a>.</p>
    </section>

    <section className="section guide-section" id="manual">
      <div className="guide-step-tag">03 / MANUAL UPGRADE</div>
      <BitsText as="h2">The upgrade, step by step.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Back up and clone to staging</BitsText><p>Full database dump plus files, stored outside the server. Rehearse the complete upgrade on a staging copy with the same PHP and database versions as production — never learn on the live site.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">Update to the latest patch of your current version</BitsText><p>Before any major jump, bring v11/v12 to its newest patch release and run its upgrade wizards, so you start the migration from a clean, current state.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">Raise PHP into the overlap</BitsText><p>Switch staging to PHP 8.2 or 8.3, fix deprecations in your own extensions, and confirm frontend and backend still work before touching TYPO3.</p></div></div>
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Update TYPO3 with Composer</BitsText><p>Raise the <code>typo3/cms-*</code> constraints in <code>composer.json</code> to the target LTS in a dedicated branch, then update. Composer conflicts are information — they name the extension that still blocks you.</p></div></div>
      </div>
      <CodeBlock title="Composer update" code={CODE.update} />
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">5</span><div><BitsText as="h3">Run upgrade wizards and database compare</BitsText><p>The wizards migrate records and configuration to the new version’s expectations; the schema update aligns tables and fields. Read every wizard description — some change content structure.</p></div></div>
      </div>
      <CodeBlock title="Wizards, schema, caches" code={CODE.wizards} />
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">6</span><div><BitsText as="h3">Fix custom code and templates</BitsText><p>Work through deprecation and error logs: removed APIs, changed Fluid ViewHelpers, TypoScript adjustments, backend module registration. Commit in small, labelled steps so any change can be reviewed or reverted.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="testing">
      <div className="guide-step-tag">04 / TESTING & GO-LIVE</div>
      <BitsText as="h2">Test like an editor, deploy like a release.</BitsText>
      <p className="guide-body">Check the things visitors and editors actually use: key frontend pages in every language, forms and their mail delivery, search, login areas, image rendering, scheduler tasks, and backend editing of a real page. Watch the error log while you test — a page that renders can still hide broken background jobs. For go-live, freeze content edits briefly, take a fresh backup, deploy the rehearsed steps, re-run wizards and schema update on production, clear caches, and keep the rollback (backup + previous code) ready until editors confirm the backend works.</p>
      <div className="blog-callout"><strong>After go-live:</strong> monitor logs and form submissions for the first days, then delete old backups on your retention schedule and note the new PHP/TYPO3 versions in your project documentation — future you will thank present you.</div>
    </section>

    <section className="section guide-section" id="troubleshooting">
      <div className="guide-step-tag">05 / TROUBLESHOOTING</div>
      <BitsText as="h2">When the upgrade fights back.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Composer cannot resolve</BitsText><p>An extension still pins the old TYPO3 version. Run <code>composer why-not typo3/cms-core ^13.4</code> (or your target) to see exactly which package blocks, then update, replace or patch that extension.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">White page after update</BitsText><p>Check PHP version first (CLI and web server can differ), then the TYPO3 and PHP error logs. A removed API in custom code is the usual suspect — the log names the file.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">Backend looks broken, frontend fine</BitsText><p>Clear all caches including backend assets, run the schema update again, and check Admin Tools → Environment for missing PHP extensions or folder permissions.</p></div></div>
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Content or images missing</BitsText><p>Verify fileadmin paths and storage configuration after the move, re-run the reference index update, and check that upgrade wizards for file relations completed without errors.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="faq">
      <div className="guide-step-tag">06 / FAQ</div>
      <BitsText as="h2">Frequently asked questions.</BitsText>
      <FaqList faqs={UPGRADE_FAQS_EN} />
      <ShareBar url="https://ayush404.in/lab/typo3-upgrade-migration/" title="TYPO3 Upgrade Guide: v11/v12 to v13/v14" />
      <p className="guide-body" style={{fontSize:"0.9em",opacity:0.85}}>Did this guide help? <a className="text-link" href="https://buymeacoffee.com/ayush404" target="_blank" rel="noopener noreferrer">☕ Buy Ayush a coffee</a></p>
          <AuthorBox />
          <div className="guide-cta-box">
        <BitsText as="h2">Planning a TYPO3 upgrade?</BitsText>
        <p className="guide-body">I work on TYPO3 v11–v14 upgrades and migrations for European teams — currently as a PHP &amp; TYPO3 Developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer. See the <a className="text-link" href="/work/migration-assistant/">TYPO3 migration assistant case study</a>, read the <a className="text-link" href="/de/typo3-update-migration/">German version of this guide</a>, browse the <a className="text-link" href="/lab/">lab guides</a>, or <a className="text-link" href="/hire-typo3-developer/">hire a TYPO3 developer</a> for your project.</p>
        <div className="guide-cta-actions">
          <BitsControl as="a" className="button primary" href="/hire-typo3-developer/">Hire a TYPO3 Developer <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/work/migration-assistant/">Migration case study <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/lab/typo3-crm-integration/">TYPO3 CRM guide <Arrow /></BitsControl>
        </div>
      </div>
    </section>
  </main><Footer /></>);
}

export function Typo3UpgradeGuideDe() {
  const toc = [["ai-prompt","Schnellweg: KI-Prompt"],["versions","Versionen & PHP"],["audit","Erst Audit"],["manual","Manuelles Update"],["testing","Tests & Go-live"],["troubleshooting","Fehlerbehebung"],["faq","FAQ"]] as const;
  return (<><Navigation /><main id="main" className="guide-page">
    <header className="guide-hero">
      <div className="guide-hero-badge"><span>LAB-ANLEITUNG · TYPO3 v11–v14</span><span>UPDATE · MIGRATION · COMPOSER</span></div>
      <BitsText as="h1" className="guide-title">TYPO3-Update, <em>ohne Drama.</em></BitsText>
      <p className="guide-lead">Ein <strong>TYPO3-Update</strong> von v11 oder v12 auf <strong>v13 oder v14 LTS</strong> ist ein Migrationsprojekt. Es wird planbar, wenn Sie zuerst prüfen, PHP vor TYPO3 aktualisieren und alles auf einer Staging-Umgebung proben. Diese Anleitung zeigt die Reihenfolge, die funktioniert: Versions- und PHP-Anforderungen, Extension-Audit, Composer-Update, Upgrade-Wizards, Datenbankvergleich, Tests und eine ruhige Go-live-Checkliste.</p>
      <div className="guide-meta-strip"><span>Anleitung von Ayush Singh</span><span>·</span><span>TYPO3 · PHP · Composer · Upgrade-Wizards</span><span>·</span><span>Aktualisiert 30. Dez. 2026</span></div>
      <ShareBar de url="https://ayush404.in/de/typo3-update-migration/" title="TYPO3 Update: Migration von v11/v12 auf v14" />
    </header>
    <ReadingProgress />
    <nav className="blog-toc" aria-label="Auf dieser Seite"><span>Auf dieser Seite</span>{toc.map(([id,label]) => (<a key={id} href={`#${id}`}>{label}</a>))}</nav>

    <section className="section guide-section" id="ai-prompt">
      <div className="guide-step-tag">⚡ SCHNELLWEG</div>
      <BitsText as="h2">Diesen Prompt an Ihre KI geben.</BitsText>
      <p className="guide-body">Keine Lust, die ganze Anleitung zu lesen? Kopieren Sie diesen Prompt in Ihren KI-Coding-Assistenten — er liest diese Seite, prüft zuerst Ihre Installation und geht das Update mit Ihnen auf Staging durch. Lieber selbst machen? Die vollständige manuelle Anleitung steht direkt darunter.</p>
      <CodeBlock title="Copy-Paste-Prompt für Ihre KI" code={AI_PROMPT_DE} />
    </section>

    <section className="section guide-section" id="versions">
      <div className="guide-step-tag">01 / VERSIONEN & PHP</div>
      <BitsText as="h2">Ziel wählen, Plattform prüfen.</BitsText>
      <p className="guide-body">TYPO3 <strong>v13 und v14 laufen mit PHP 8.2 bis 8.5</strong>, dazu MariaDB 10.4.3+, MySQL 8.0.17+, PostgreSQL 10+ oder SQLite 3.8.3+. TYPO3 v12 unterstützt PHP 8.1 bis 8.4, v11 PHP 7.4 bis 8.3 — <strong>PHP 8.2 oder 8.3 ist die Überlappung</strong>: erst PHP aktualisieren, solange das alte TYPO3 noch läuft, testen und erst dann TYPO3 selbst anheben. PHP und TYPO3 im selben Schritt zu ändern, macht jeden Fehler doppelt schwer zuzuordnen. Die Anforderungen stammen aus der offiziellen TYPO3-Dokumentation — prüfen Sie sie vor dem Start für Ihre genaue Zielversion erneut.</p>
      <div className="guide-paths-grid">
        <article className="guide-path-card featured"><span className="guide-path-badge"><Sparkles size={14} /> ZIEL</span><BitsText as="h3">v14, wenn Extensions mitspielen</BitsText><p>Unterstützen Ihre Extensions bereits v14 LTS, gehen Sie direkt dorthin. Unterstützen wichtige Extensions nur v13, landen Sie zuerst auf v13 LTS.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Zap size={14} /> PHP ZUERST</span><BitsText as="h3">Plattform vor CMS</BitsText><p>Auf dem aktuellen TYPO3 zu PHP 8.2/8.3 wechseln, PHP-Deprecations im eigenen Code beheben und das als eigenen Schritt deployen.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Layers size={14} /> GESTUFT</span><BitsText as="h3">Ein LTS nach dem anderen</BitsText><p>Von v11 aus den Weg über die LTS-Schritte auf Staging planen — mit Wizards und Datenbankvergleich auf jeder Stufe statt eines Riesensprungs.</p></article>
      </div>
    </section>

    <section className="section guide-section" id="audit">
      <div className="guide-step-tag">02 / ERST AUDIT</div>
      <BitsText as="h2">Wissen, was bricht — bevor es bricht.</BitsText>
      <p className="guide-body">Die meisten Upgrade-Schmerzen sind sichtbar, bevor Sie etwas ändern: Extensions ohne Release für die Zielversion, eigener Code mit entfernten Core-APIs und Templates mit geänderten ViewHelpern. Listen Sie alles auf, prüfen Sie jede Extension gegen die Zielversion und lassen Sie Composer sagen, was das Update blockiert.</p>
      <CodeBlock title="Audit-Befehle" code={CODE.audit} />
      <div className="blog-callout"><ShieldCheck size={16} /> <strong>Faustregel:</strong> Hat eine Extension kein Release für Ihre Zielversion, entscheiden Sie früh — ersetzen, forken und patchen oder das niedrigere LTS-Ziel wählen. Das mitten im Upgrade zu entdecken, macht aus einer geplanten Migration einen Notfall.</div>
    </section>

    <section className="section guide-section" id="tools">
      <div className="guide-step-tag">02B / VORHANDENE WERKZEUGE</div>
      <BitsText as="h2">Vorhandene Werkzeuge nutzen, keine eigenen bauen.</BitsText>
      <p className="guide-body">Für ein TYPO3-Update gibt es bereits gepflegte Werkzeuge für jede Ebene — nutzen Sie sie statt eigener Migrationsskripte. Der <strong>Extension Scanner</strong> (in TYPO3 eingebaut, System → Upgrade → Scan Extension Files) markiert per statischer Analyse entfernte oder deprecated Core-API-Nutzung in Ihren Extensions, mit Links zum passenden Changelog; er ist ein Finder, kein Beweis, weil statische Analyse falsch-positive und falsch-negative Treffer hat. <strong>TYPO3 Rector</strong> (Composer-Paket ssch/typo3-rector) refaktoriert PHP-Code automatisch für neuere TYPO3- und PHP-Versionen, mit Regeln für TYPO3 10 bis 14 in aktuellen Versionen. <strong>TYPO3 Fractor</strong> (a9f/typo3-fractor) macht dasselbe für Nicht-PHP-Dateien: TypoScript, Fluid-Templates, FlexForms, YAML und XLIFF. Beide nur in einem Entwicklungs-Checkout unter Versionskontrolle laufen lassen, erst Dry-Run, jedes Diff prüfen und testen, bevor etwas in Produktion geht — diese Warnung steht in der Dokumentation beider Projekte.</p>
      <CodeBlock title="Upgrade-Werkzeuge installieren (nur Dev)" code={"# PHP-Refactoring\ncomposer require --dev ssch/typo3-rector\n\n# TypoScript / Fluid / YAML / FlexForm\ncomposer require --dev a9f/typo3-fractor\n\n# Erst Dry-Run, Diff prüfen, dann anwenden\nvendor/bin/rector process --dry-run\nvendor/bin/fractor process --dry-run"} />
      <p className="guide-body">Reihenfolge, die funktioniert: Extension Scanner findet die Probleme, Rector und Fractor beheben die mechanischen, Upgrade-Wizards übernehmen Daten und Konfiguration, danach manuelle Prüfung und Tests für alles, was Werkzeuge nicht entscheiden können. Mehr aus dieser Serie: <a className="text-link" href="/de/typo3-schema-json-ld/">TYPO3 Schema JSON-LD</a>, <a className="text-link" href="/de/typo3-seo-aeo-geo/">TYPO3 SEO, AEO &amp; GEO</a> und <a className="text-link" href="/de/typo3-search-console-indexnow/">Search Console, Bing, Yandex &amp; IndexNow</a>.</p>
    </section>

    <section className="section guide-section" id="manual">
      <div className="guide-step-tag">03 / MANUELLES UPDATE</div>
      <BitsText as="h2">Das Update Schritt für Schritt.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Backup und Staging-Kopie</BitsText><p>Vollständiges Datenbank-Backup plus Dateien, außerhalb des Servers gespeichert. Das komplette Update auf einer Staging-Kopie mit denselben PHP- und Datenbankversionen wie die Produktion proben — nie an der Live-Website lernen.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">Aktuelle Version auf neuesten Patch bringen</BitsText><p>Vor jedem großen Sprung v11/v12 auf das neueste Patch-Release bringen und dessen Upgrade-Wizards laufen lassen, damit die Migration von einem sauberen, aktuellen Stand startet.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">PHP in die Überlappung anheben</BitsText><p>Staging auf PHP 8.2 oder 8.3 umstellen, Deprecations in eigenen Extensions beheben und prüfen, ob Frontend und Backend noch funktionieren — bevor TYPO3 angefasst wird.</p></div></div>
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">TYPO3 per Composer updaten</BitsText><p>Die <code>typo3/cms-*</code>-Constraints in der <code>composer.json</code> in einem eigenen Branch auf das Ziel-LTS anheben, dann updaten. Composer-Konflikte sind Information — sie nennen die Extension, die noch blockiert.</p></div></div>
      </div>
      <CodeBlock title="Composer-Update" code={CODE.update} />
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">5</span><div><BitsText as="h3">Upgrade-Wizards und Datenbankvergleich</BitsText><p>Die Wizards migrieren Datensätze und Konfiguration auf die Erwartungen der neuen Version; das Schema-Update gleicht Tabellen und Felder ab. Jede Wizard-Beschreibung lesen — manche ändern Content-Strukturen.</p></div></div>
      </div>
      <CodeBlock title="Wizards, Schema, Caches" code={CODE.wizards} />
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">6</span><div><BitsText as="h3">Eigenen Code und Templates anpassen</BitsText><p>Deprecation- und Error-Logs abarbeiten: entfernte APIs, geänderte Fluid-ViewHelper, TypoScript-Anpassungen, Backend-Modul-Registrierung. In kleinen, beschrifteten Schritten committen, damit jede Änderung prüf- und rücknehmbar bleibt.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="testing">
      <div className="guide-step-tag">04 / TESTS & GO-LIVE</div>
      <BitsText as="h2">Testen wie ein Redakteur, deployen wie ein Release.</BitsText>
      <p className="guide-body">Prüfen Sie, was Besucher und Redakteure wirklich nutzen: wichtige Frontend-Seiten in jeder Sprache, Formulare samt Mailversand, Suche, Login-Bereiche, Bildausgabe, Scheduler-Tasks und das Bearbeiten einer echten Seite im Backend. Beobachten Sie dabei das Error-Log — eine Seite kann rendern und trotzdem kaputte Hintergrundjobs verstecken. Für den Go-live: Content-Änderungen kurz einfrieren, frisches Backup ziehen, die geprobten Schritte deployen, Wizards und Schema-Update auf Produktion erneut laufen lassen, Caches leeren und den Rollback (Backup + alter Code) bereithalten, bis Redakteure das Backend bestätigen.</p>
      <div className="blog-callout"><strong>Nach dem Go-live:</strong> Logs und Formularanfragen die ersten Tage beobachten, dann alte Backups nach Ihrem Aufbewahrungsplan löschen und die neuen PHP-/TYPO3-Versionen in der Projektdokumentation notieren.</div>
    </section>

    <section className="section guide-section" id="troubleshooting">
      <div className="guide-step-tag">05 / FEHLERBEHEBUNG</div>
      <BitsText as="h2">Wenn sich das Update wehrt.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Composer kann nicht auflösen</BitsText><p>Eine Extension hängt noch an der alten TYPO3-Version. <code>composer why-not typo3/cms-core ^13.4</code> (oder Ihr Ziel) zeigt genau, welches Paket blockiert — dann diese Extension updaten, ersetzen oder patchen.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">Weiße Seite nach dem Update</BitsText><p>Zuerst die PHP-Version prüfen (CLI und Webserver können abweichen), dann TYPO3- und PHP-Error-Logs. Eine entfernte API im eigenen Code ist der übliche Verdächtige — das Log nennt die Datei.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">Backend kaputt, Frontend ok</BitsText><p>Alle Caches inklusive Backend-Assets leeren, Schema-Update erneut laufen lassen und unter Admin Tools → Umgebung fehlende PHP-Extensions oder Ordnerrechte prüfen.</p></div></div>
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Content oder Bilder fehlen</BitsText><p>fileadmin-Pfade und Storage-Konfiguration nach dem Umzug verifizieren, Referenzindex aktualisieren und prüfen, ob die Wizards für Datei-Relationen fehlerfrei durchliefen.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="faq">
      <div className="guide-step-tag">06 / FAQ</div>
      <BitsText as="h2">Häufige Fragen.</BitsText>
      <FaqList faqs={UPGRADE_FAQS_DE} />
      <ShareBar de url="https://ayush404.in/de/typo3-update-migration/" title="TYPO3 Update: Migration von v11/v12 auf v14" />
      <p className="guide-body" style={{fontSize:"0.9em",opacity:0.85}}>Hat diese Anleitung geholfen? <a className="text-link" href="https://buymeacoffee.com/ayush404" target="_blank" rel="noopener noreferrer">☕ Ayush einen Kaffee spendieren</a></p>
      <AuthorBox de />
      <div className="guide-cta-box">
        <BitsText as="h2">TYPO3-Update geplant?</BitsText>
        <p className="guide-body">Ich arbeite an TYPO3-Upgrades und -Migrationen von v11 bis v14 für europäische Teams — aktuell als PHP- &amp; TYPO3-Entwickler bei NET2TYPO Web Services; persönliche Projektanfragen sind willkommen, werden einzeln geprüft und sind von meinem Arbeitgeber getrennt. Sehen Sie sich die <a className="text-link" href="/work/migration-assistant/">Fallstudie zum TYPO3-Migrationsassistenten</a> an, lesen Sie die <a className="text-link" href="/lab/typo3-upgrade-migration/">englische Version dieser Anleitung</a> oder <a className="text-link" href="/de/typo3-entwickler/">beauftragen Sie einen TYPO3-Entwickler</a> für Ihr Projekt.</p>
        <div className="guide-cta-actions">
          <BitsControl as="a" className="button primary" href="/de/typo3-entwickler/">TYPO3-Entwickler beauftragen <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/work/migration-assistant/">Migrations-Fallstudie <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/de/typo3-crm-schnittstelle/">TYPO3-CRM-Anleitung <Arrow /></BitsControl>
        </div>
      </div>
    </section>
  </main><Footer /></>);
}
