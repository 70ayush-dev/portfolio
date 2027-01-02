
import { useEffect, useState } from "react";
import { Navigation, Footer, Arrow } from "../components/platform-layout";
import { BitsText, BitsControl } from "../components/reactbits/experience";
import { AuthorBox } from "../components/guide-extras";
import { Copy, Check, ExternalLink, Link2, Share2, Sparkles, Layers, Zap, ShieldCheck } from "lucide-react";

export const CRM_FAQS_EN: [string,string][] = [
  ["How do I connect TYPO3 to a CRM?", "Use the CRM's REST API from a small custom TYPO3 extension: store the API key in an environment variable, map your form fields to the CRM's contact or lead object, send the request server-side, and queue retries with the TYPO3 Scheduler so a CRM outage never blocks a form submission."],
  ["Which CRMs can TYPO3 integrate with?", "Any CRM with a REST API or webhooks — for example HubSpot, Salesforce, Pipedrive, Zoho or a custom CRM. The pattern in this guide is provider-neutral: only the endpoint, authentication header and field mapping change between systems."],
  ["Can TYPO3 also connect to an ERP or DAM system?", "Yes. The same extension pattern works for ERP and DAM integrations: TYPO3 sends or receives structured data over REST APIs, scheduled imports keep catalogues in sync, and webhooks push changes in near real time. Keep one integration service per external system so failures stay isolated."],
  ["Is a TYPO3 CRM integration GDPR compliant?", "It can be, when you collect only the fields you need, get clear consent where required, sign a data processing agreement (AVV/DPA) with the CRM provider, avoid logging personal data, and define retention and deletion rules. This guide shows the technical side; your privacy notice should describe the transfer."],
  ["TYPO3 v11, v12, v13 or v14 — does the version matter?", "The architecture is the same across TYPO3 v11 to v14 LTS. Differences are mainly in PHP version, dependency injection configuration and scheduler registration details, which the example repository documents in a version matrix."],
  ["Can TYPO3 integrate with SAP?", "Yes. A TYPO3 SAP integration (SAP-Schnittstelle) usually connects through SAP APIs, IDoc or a middleware layer rather than direct database access. Keep the same pattern as this guide: queue in TYPO3 first, map fields to the SAP object, retry with backoff, and reconcile on a schedule. Agree the interface contract and test system with the SAP team before building."],
  ["Should the integration run in real time or on a schedule?", "Use both: send new leads immediately, but always through a queue. A scheduler task retries failed requests with backoff, and a nightly sync reconciles anything that was missed. That gives you speed without losing data."],
];
export const CRM_FAQS_DE: [string,string][] = [
  ["Wie verbinde ich TYPO3 mit einem CRM?", "Über die REST-API des CRM aus einer kleinen eigenen TYPO3-Extension: API-Key als Umgebungsvariable speichern, Formularfelder auf das Kontakt- oder Lead-Objekt des CRM mappen, die Anfrage serverseitig senden und Wiederholungen über den TYPO3-Scheduler in eine Warteschlange legen, damit ein CRM-Ausfall nie ein Formular blockiert."],
  ["Welche CRM-Systeme lassen sich an TYPO3 anbinden?", "Jedes CRM mit REST-API oder Webhooks — zum Beispiel HubSpot, Salesforce, Pipedrive, Zoho oder ein eigenes CRM. Das Muster in dieser Anleitung ist anbieterunabhängig: Nur Endpunkt, Authentifizierung und Feld-Mapping ändern sich je System."],
  ["Kann TYPO3 auch ERP- oder DAM-Systeme anbinden?", "Ja. Dasselbe Extension-Muster funktioniert für ERP- und DAM-Schnittstellen: TYPO3 tauscht strukturierte Daten über REST-APIs aus, geplante Importe halten Kataloge synchron und Webhooks übertragen Änderungen nahezu in Echtzeit. Ein Integrations-Service pro Fremdsystem hält Fehler isoliert."],
  ["Ist eine TYPO3-CRM-Schnittstelle DSGVO-konform?", "Ja, wenn Sie nur die nötigen Felder erheben, wo erforderlich eine klare Einwilligung einholen, einen AV-Vertrag mit dem CRM-Anbieter schließen, keine personenbezogenen Daten loggen und Aufbewahrungs- sowie Löschregeln definieren. Diese Anleitung zeigt die technische Seite; Ihre Datenschutzerklärung sollte die Übermittlung beschreiben."],
  ["TYPO3 v11, v12, v13 oder v14 — spielt die Version eine Rolle?", "Die Architektur ist in TYPO3 v11 bis v14 LTS gleich. Unterschiede gibt es vor allem bei PHP-Version, Dependency-Injection-Konfiguration und Scheduler-Registrierung — das Beispiel-Repository dokumentiert das in einer Versionsmatrix."],
  ["Kann TYPO3 an SAP angebunden werden?", "Ja. Eine TYPO3-SAP-Schnittstelle läuft meist über SAP-APIs, IDoc oder eine Middleware-Schicht statt über direkten Datenbankzugriff. Das Muster bleibt gleich: erst in TYPO3 in die Warteschlange, Felder auf das SAP-Objekt mappen, mit Backoff wiederholen und per Scheduler abgleichen. Schnittstellenvertrag und Testsystem vorher mit dem SAP-Team klären."],
  ["Echtzeit oder Scheduler — was ist besser?", "Beides: Neue Leads sofort senden, aber immer über eine Warteschlange. Ein Scheduler-Task wiederholt fehlgeschlagene Anfragen mit Backoff, und ein nächtlicher Abgleich fängt alles Übrige auf. So bekommen Sie Tempo, ohne Daten zu verlieren."],
];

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

const REPO = "https://github.com/70ayush-dev/typo3-crm-integration";
const CLONE = `# Clone the example extension
git clone https://github.com/70ayush-dev/typo3-crm-integration.git

# Or add it to your TYPO3 project as a path repository
# (composer.json -> repositories), then:
composer require ayush404/typo3-crm-integration:@dev`;

const AI_PROMPT_EN = `Read this guide first: https://ayush404.in/lab/typo3-crm-integration/
Example code: https://github.com/70ayush-dev/typo3-crm-integration

Then integrate my TYPO3 website with my CRM, following the guide step by step.

1. Ask me: my TYPO3 version (v11/v12/v13/v14), my CRM (e.g. HubSpot, Salesforce, Pipedrive or custom), which form or data should sync, and in which direction.
2. Clone the example repository and adapt it: field mapping, endpoint and authentication for my CRM. Keep the queue + scheduler retry pattern from the guide.
3. Ask me for the CRM API key only when you need it. I will create it myself. Never print it back, never commit it to git — store it in an environment variable (CRM_API_KEY) and the webhook secret in CRM_WEBHOOK_SECRET.
4. Explain each command in one line before running it. Install with Composer, activate the extension, and configure the scheduler task.
5. Verify everything: send a test lead, confirm it arrives in the CRM, simulate a failed request and confirm the scheduler retries it, and test the webhook signature check.
6. GDPR check: only send the fields I approved, do not log personal data, and list what I must add to my privacy notice.
7. Stop and ask me before anything destructive, paid, or production-changing.
8. When done, summarise what you built, which fields sync, and how to remove it cleanly.`;
const AI_PROMPT_DE = `Lies zuerst diese Anleitung: https://ayush404.in/de/typo3-crm-schnittstelle/
Beispielcode: https://github.com/70ayush-dev/typo3-crm-integration

Binde dann meine TYPO3-Website Schritt für Schritt an mein CRM an.

1. Frag mich: meine TYPO3-Version (v11/v12/v13/v14), mein CRM (z. B. HubSpot, Salesforce, Pipedrive oder eigenes System), welches Formular bzw. welche Daten synchronisiert werden sollen und in welche Richtung.
2. Klone das Beispiel-Repository und passe es an: Feld-Mapping, Endpunkt und Authentifizierung für mein CRM. Behalte das Muster Warteschlange + Scheduler-Wiederholung aus der Anleitung.
3. Frag mich erst nach dem CRM-API-Key, wenn du ihn brauchst. Ich erstelle ihn selbst. Gib ihn nie aus und committe ihn nie in Git — speichere ihn als Umgebungsvariable (CRM_API_KEY), das Webhook-Secret als CRM_WEBHOOK_SECRET.
4. Erkläre jeden Befehl in einer Zeile, bevor du ihn ausführst. Installiere per Composer, aktiviere die Extension und konfiguriere den Scheduler-Task.
5. Verifiziere alles: Sende einen Test-Lead, prüfe den Eingang im CRM, simuliere eine fehlgeschlagene Anfrage und prüfe die Scheduler-Wiederholung sowie die Webhook-Signatur.
6. DSGVO-Check: Sende nur die von mir freigegebenen Felder, logge keine personenbezogenen Daten und liste auf, was in meine Datenschutzerklärung gehört.
7. Stopp und frag mich vor allem Zerstörerischen, Kostenpflichtigen oder Produktionsänderungen.
8. Fasse am Ende zusammen, was du gebaut hast, welche Felder synchronisiert werden und wie man alles sauber entfernt.`;

const CODE = {
  env: `# .env / server environment — never commit real keys
CRM_API_BASE_URL=https://api.example-crm.com/v3
CRM_API_KEY=replace-with-your-key
CRM_WEBHOOK_SECRET=replace-with-a-long-random-secret`,
  client: `<?php
declare(strict_types=1);

namespace Ayush404\\Typo3CrmIntegration\\Service;

use Psr\\Log\\LoggerInterface;
use TYPO3\\CMS\\Core\\Http\\RequestFactory;

/**
 * Thin, provider-neutral CRM client.
 * Swap the endpoint, auth header and payload shape per CRM
 * (HubSpot, Salesforce, Pipedrive, custom REST APIs).
 */
final class CrmClient
{
    public function __construct(
        private readonly RequestFactory $requestFactory,
        private readonly LoggerInterface $logger,
    ) {}

    /** @param array<string,string> $fields Mapped CRM fields */
    public function createLead(array $fields): bool
    {
        $baseUrl = rtrim((string)getenv('CRM_API_BASE_URL'), '/');
        $apiKey  = (string)getenv('CRM_API_KEY');
        if ($baseUrl === '' || $apiKey === '') {
            $this->logger->error('CRM integration is not configured.');
            return false;
        }

        try {
            $response = $this->requestFactory->request(
                $baseUrl . '/contacts',
                'POST',
                [
                    'headers' => [
                        'Authorization' => 'Bearer ' . $apiKey,
                        'Content-Type'  => 'application/json',
                    ],
                    'json' => ['properties' => $fields],
                    'timeout' => 10,
                ]
            );
            return $response->getStatusCode() < 300;
        } catch (\\Throwable $e) {
            // Log the failure, never the personal data.
            $this->logger->warning('CRM lead sync failed: ' . $e->getMessage());
            return false;
        }
    }
}`,
  mapping: `<?php
declare(strict_types=1);

namespace Ayush404\\Typo3CrmIntegration\\Service;

/** Maps TYPO3 form fields to CRM fields — one place to change. */
final class LeadMapper
{
    /** @param array<string,mixed> $formData */
    public function map(array $formData): array
    {
        return array_filter([
            'email'     => trim((string)($formData['email'] ?? '')),
            'firstname' => trim((string)($formData['firstName'] ?? '')),
            'lastname'  => trim((string)($formData['lastName'] ?? '')),
            'company'   => trim((string)($formData['company'] ?? '')),
            'message'   => trim((string)($formData['message'] ?? '')),
            'source'    => 'typo3-website',
        ], static fn (string $v): bool => $v !== '');
    }
}`,
  webhook: `<?php
declare(strict_types=1);

namespace Ayush404\\Typo3CrmIntegration\\Http;

use Psr\\Http\\Message\\ResponseInterface;
use Psr\\Http\\Message\\ServerRequestInterface;
use TYPO3\\CMS\\Core\\Http\\Response;

/** Receives CRM webhooks and verifies the HMAC signature. */
final class CrmWebhookHandler
{
    public function handle(ServerRequestInterface $request): ResponseInterface
    {
        $secret = (string)getenv('CRM_WEBHOOK_SECRET');
        $body = (string)$request->getBody();
        $signature = $request->getHeaderLine('X-Crm-Signature');
        $expected = hash_hmac('sha256', $body, $secret);

        if ($secret === '' || !hash_equals($expected, $signature)) {
            return new Response('Invalid signature', 401);
        }

        $payload = json_decode($body, true, 512, JSON_THROW_ON_ERROR);
        // TODO: update the matching TYPO3 record from $payload.
        return new Response('OK', 200);
    }
}`,
  scheduler: `# Configuration/Services.yaml (excerpt)
services:
  _defaults:
    autowire: true
    autoconfigure: true
    public: false

  Ayush404\\Typo3CrmIntegration\\:
    resource: '../Classes/*'

  Ayush404\\Typo3CrmIntegration\\Task\\RetryLeadSyncTask:
    tags:
      - name: scheduler.task
        title: 'CRM: retry failed lead syncs'
        description: 'Retries queued TYPO3 -> CRM lead transfers with backoff.'`,
};

function FaqList({ faqs }: { faqs: [string,string][] }) {
  return (<div className="guide-steps-list">{faqs.map(([q,a]) => (
    <div className="guide-step-item" key={q}><span className="step-num">Q</span><div>
      <BitsText as="h3">{q}</BitsText><p>{a}</p></div></div>))}</div>);
}

export function Typo3CrmGuideEn() {
  const toc = [["ai-prompt","Fast way: AI prompt"],["clone","Clone the example"],["architecture","Architecture"],["manual","Manual setup"],["code","Code walkthrough"],["gdpr","GDPR notes"],["troubleshooting","Troubleshooting"],["faq","FAQ"]] as const;
  return (<><Navigation /><main id="main" className="guide-page">
    <header className="guide-hero">
      <div className="guide-hero-badge"><span>LAB FIELDGUIDE · TYPO3 v11–v14</span><span>CRM · ERP · DAM · COPY-PASTE CODE</span></div>
      <BitsText as="h1" className="guide-title">TYPO3 CRM integration, <em>step by step.</em></BitsText>
      <p className="guide-lead">Connect TYPO3 to your CRM so every form submission becomes a clean lead — no copy-paste, no lost enquiries. This guide shows a provider-neutral <strong>TYPO3 CRM integration</strong> pattern that works with HubSpot, Salesforce, Pipedrive or a custom CRM, and the same architecture extends to <strong>ERP and DAM</strong> systems. You get a cloneable example extension, copy-paste code, a queue-and-retry design that survives CRM outages, and the GDPR points that matter for European websites.</p>
      <div className="guide-meta-strip"><span>Engineering fieldguide by Ayush Singh</span><span>·</span><span>TYPO3 · PHP · REST APIs · Webhooks · Scheduler</span><span>·</span><span>Updated 30 Dec 2026</span></div>
      <ShareBar url="https://ayush404.in/lab/typo3-crm-integration/" title="TYPO3 CRM Integration: Complete Guide with Example Extension" />
    </header>
    <ReadingProgress />
    <nav className="blog-toc" aria-label="On this page"><span>On this page</span>{toc.map(([id,label]) => (<a key={id} href={`#${id}`}>{label}</a>))}</nav>

    <section className="section guide-section" id="ai-prompt">
      <div className="guide-step-tag">⚡ FAST WAY</div>
      <BitsText as="h2">Paste this prompt to your AI.</BitsText>
      <p className="guide-body">Don’t want to read the whole guide? Copy this prompt into your AI coding assistant and it will read this page, clone the example extension, ask for your CRM details and set the integration up with you. Prefer doing it yourself? The full manual guide is right below.</p>
      <CodeBlock title="Copy-paste prompt for your AI" code={AI_PROMPT_EN} />
    </section>

    <section className="section guide-section" id="clone">
      <div className="guide-step-tag">01 / EXAMPLE REPOSITORY</div>
      <BitsText as="h2">Clone the working example.</BitsText>
      <p className="guide-body">The complete example extension lives on GitHub — <a className="text-link" href={REPO} target="_blank" rel="noopener noreferrer">github.com/70ayush-dev/typo3-crm-integration <ExternalLink size={14} /></a> — with a version matrix for TYPO3 v11, v12, v13 and v14, unit tests for the field mapping and webhook signature, and a README that mirrors this guide.</p>
      <CodeBlock title="Clone / install commands" code={CLONE} />
    </section>

    <section className="section guide-section" id="architecture">
      <div className="guide-step-tag">02 / ARCHITECTURE</div>
      <BitsText as="h2">Queue first, sync second.</BitsText>
      <p className="guide-body">The most common TYPO3 CRM mistake is calling the CRM API directly inside the form submission. If the CRM is slow or down, your visitor waits — or the lead is lost. The reliable pattern has three parts: save the lead in TYPO3 first, try the sync immediately, and let a scheduler task retry anything that failed.</p>
      <div className="guide-paths-grid">
        <article className="guide-path-card featured"><span className="guide-path-badge"><Sparkles size={14} /> CAPTURE</span><BitsText as="h3">Save in TYPO3 first</BitsText><p>Every submission is stored as a TYPO3 record with a sync status. The visitor always gets a fast thank-you page, and you always keep a local copy of the lead.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Zap size={14} /> SYNC</span><BitsText as="h3">Send via REST API</BitsText><p>A small service maps the form fields to your CRM’s contact or lead object and sends them server-side with the API key from an environment variable — never from the browser.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Layers size={14} /> RETRY</span><BitsText as="h3">Scheduler retries</BitsText><p>Failed transfers stay queued. A TYPO3 Scheduler task retries them with backoff and marks each record synced, so a CRM outage becomes a delay, not data loss.</p></article>
      </div>
      <div className="blog-callout"><strong>Same pattern, more systems:</strong> ERP orders, DAM assets and newsletter tools all follow the same shape — one integration service per external system, structured payloads, queued retries, signed webhooks for inbound changes. That is how a TYPO3 integration stays maintainable across CRM, ERP and DAM.</div>
      <BitsText as="h3">TYPO3 integration with CRM, ERP, DAM and SAP — what changes?</BitsText>
      <p className="guide-body"><strong>CRM</strong> (HubSpot, Salesforce, Pipedrive, Zoho): leads and contacts, usually near real time. <strong>ERP</strong>: products, prices, stock and orders — scheduled imports plus webhooks for changes. <strong>DAM</strong>: images, videos and documents synced into TYPO3 FAL with metadata, so editors pick approved assets instead of uploading copies. <strong>SAP</strong>: the same queue-and-retry pattern, but the interface is typically SAP APIs, IDoc or middleware with a test system and a fixed field contract. In every case the TYPO3 side stays small: one integration service per external system, secrets in environment variables, and a visible sync status editors can check.</p>
    </section>

    <section className="section guide-section" id="manual">
      <div className="guide-step-tag">03 / MANUAL SETUP</div>
      <BitsText as="h2">Set it up by hand.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Create the CRM API key</BitsText><p>In your CRM, create a private app or API token with the smallest scope that can create contacts or leads. You will store it as an environment variable, never in code or git.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">Install the extension</BitsText><p>Clone the example repository or add it as a Composer path repository, require it, and activate it in the TYPO3 Extension Manager or via <code>vendor/bin/typo3 extension:activate</code>.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">Configure environment variables</BitsText><p>Set the CRM base URL, API key and webhook secret in your server environment:</p></div></div>
      </div>
      <CodeBlock title="Environment variables" code={CODE.env} />
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Map your fields</BitsText><p>Edit the lead mapper so your form fields match your CRM’s property names. Keep the mapping in one class — when marketing renames a CRM field, you change one file.</p></div></div>
        <div className="guide-step-item"><span className="step-num">5</span><div><BitsText as="h3">Enable the scheduler task</BitsText><p>Create the “CRM: retry failed lead syncs” task in the TYPO3 Scheduler backend module and run it every five minutes. Make sure the scheduler cron job itself is running on the server.</p></div></div>
        <div className="guide-step-item"><span className="step-num">6</span><div><BitsText as="h3">Test end to end</BitsText><p>Submit a test lead, confirm it appears in the CRM, then temporarily break the API key and confirm the record stays queued and syncs after the next scheduler run. Finally, send a test webhook and check the signature validation rejects a tampered payload.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="code">
      <div className="guide-step-tag">04 / CODE WALKTHROUGH</div>
      <BitsText as="h2">The four pieces that matter.</BitsText>
      <p className="guide-body"><strong>The CRM client</strong> is deliberately boring: one method, environment-based configuration, timeouts, and logging that never includes personal data.</p>
      <CodeBlock title="Classes/Service/CrmClient.php" code={CODE.client} />
      <p className="guide-body"><strong>The mapper</strong> keeps TYPO3 field names and CRM property names apart, so either side can change without breaking the other.</p>
      <CodeBlock title="Classes/Service/LeadMapper.php" code={CODE.mapping} />
      <p className="guide-body"><strong>The webhook handler</strong> covers the inbound direction — CRM updates flowing back into TYPO3 — and verifies the HMAC signature before trusting any payload.</p>
      <CodeBlock title="Classes/Http/CrmWebhookHandler.php" code={CODE.webhook} />
      <p className="guide-body"><strong>The scheduler registration</strong> wires the retry task into TYPO3 with dependency injection, the same way across v11 to v14 with only small configuration differences.</p>
      <CodeBlock title="Configuration/Services.yaml" code={CODE.scheduler} />
    </section>

    <section className="section guide-section" id="gdpr">
      <div className="guide-step-tag">05 / GDPR NOTES</div>
      <BitsText as="h2">Privacy is part of the integration.</BitsText>
      <p className="guide-body">For European websites, a TYPO3 CRM Schnittstelle is also a data transfer. Keep it clean: collect only the fields the CRM actually needs, explain the transfer in your privacy notice, sign a data processing agreement (AVV/DPA) with the CRM provider, check where the CRM hosts the data, never log names or email addresses, and define how long queued lead records stay in TYPO3 before deletion. Consent belongs in the form design — the integration should only send what the visitor agreed to share.</p>
      <div className="blog-callout"><ShieldCheck size={16} /> <strong>Rule of thumb:</strong> if a field would embarrass you in a log file or a screenshot, it should not be in the payload, the logs, or the repository.</div>
    </section>

    <section className="section guide-section" id="troubleshooting">
      <div className="guide-step-tag">06 / TROUBLESHOOTING</div>
      <BitsText as="h2">When leads do not arrive.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Check the queue first</BitsText><p>If the TYPO3 record exists with a pending status, capture works and the problem is in the sync — usually credentials, field names or the scheduler cron.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">401 or 403 from the CRM</BitsText><p>The API key is missing, expired or under-scoped. Confirm the environment variable is set in the PHP-FPM or CLI context that actually runs TYPO3 — CLI and web environments often differ.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">400 validation errors</BitsText><p>A mapped field name or value format does not match the CRM. Compare the payload against the CRM’s API documentation and fix it in the mapper class only.</p></div></div>
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Duplicates in the CRM</BitsText><p>Use the email address as the upsert key where the CRM supports it, and store the CRM record ID back on the TYPO3 record so retries update instead of creating again.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="faq">
      <div className="guide-step-tag">07 / FAQ</div>
      <BitsText as="h2">Frequently asked questions.</BitsText>
      <FaqList faqs={CRM_FAQS_EN} />
      <ShareBar url="https://ayush404.in/lab/typo3-crm-integration/" title="TYPO3 CRM Integration: Complete Guide with Example Extension" />
      <p className="guide-body" style={{fontSize:"0.9em",opacity:0.85}}>Did this guide help? <a className="text-link" href="https://buymeacoffee.com/ayush404" target="_blank" rel="noopener noreferrer">☕ Buy Ayush a coffee</a></p>
          <AuthorBox />
          <div className="guide-cta-box">
        <BitsText as="h2">Need a TYPO3 CRM integration?</BitsText>
        <p className="guide-body">I build TYPO3 extensions and CRM, ERP and DAM integrations for European teams. See the <a className="text-link" href="/work/crm-system/">TYPO3 CRM system case study</a>, read the <a className="text-link" href="/de/typo3-crm-schnittstelle/">German version of this guide</a>, or <a className="text-link" href="/hire-typo3-developer/">hire a TYPO3 developer</a> for your project.</p>
        <div className="guide-cta-actions">
          <BitsControl as="a" className="button primary" href="/hire-typo3-developer/">Hire a TYPO3 Developer <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/work/crm-system/">TYPO3 CRM case study <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href={REPO}>Example repo on GitHub <Arrow /></BitsControl>
        </div>
      </div>
    </section>
  </main><Footer /></>);
}

export function Typo3CrmGuideDe() {
  const toc = [["ai-prompt","Schnellweg: KI-Prompt"],["clone","Beispiel klonen"],["architecture","Architektur"],["manual","Manuelle Einrichtung"],["code","Code im Detail"],["gdpr","DSGVO-Hinweise"],["troubleshooting","Fehlerbehebung"],["faq","FAQ"]] as const;
  return (<><Navigation /><main id="main" className="guide-page">
    <header className="guide-hero">
      <div className="guide-hero-badge"><span>LAB-ANLEITUNG · TYPO3 v11–v14</span><span>CRM · ERP · DAM · COPY-PASTE-CODE</span></div>
      <BitsText as="h1" className="guide-title">TYPO3-CRM-Schnittstelle, <em>Schritt für Schritt.</em></BitsText>
      <p className="guide-lead">Verbinden Sie TYPO3 mit Ihrem CRM, damit jede Formularanfrage automatisch als sauberer Lead ankommt — ohne Copy-Paste, ohne verlorene Anfragen. Diese Anleitung zeigt ein anbieterunabhängiges Muster für die <strong>TYPO3-CRM-Schnittstelle</strong>, das mit HubSpot, Salesforce, Pipedrive oder einem eigenen CRM funktioniert und sich auf <strong>ERP- und DAM-Systeme</strong> erweitern lässt. Mit klonbarer Beispiel-Extension, Copy-Paste-Code, Warteschlange mit Wiederholungen und den DSGVO-Punkten, die für europäische Websites zählen.</p>
      <div className="guide-meta-strip"><span>Anleitung von Ayush Singh</span><span>·</span><span>TYPO3 · PHP · REST-APIs · Webhooks · Scheduler</span><span>·</span><span>Aktualisiert 30. Dez. 2026</span></div>
      <ShareBar de url="https://ayush404.in/de/typo3-crm-schnittstelle/" title="TYPO3-CRM-Schnittstelle: Anleitung mit Beispiel-Extension" />
    </header>
    <ReadingProgress />
    <nav className="blog-toc" aria-label="Auf dieser Seite"><span>Auf dieser Seite</span>{toc.map(([id,label]) => (<a key={id} href={`#${id}`}>{label}</a>))}</nav>

    <section className="section guide-section" id="ai-prompt">
      <div className="guide-step-tag">⚡ SCHNELLWEG</div>
      <BitsText as="h2">Diesen Prompt an Ihre KI geben.</BitsText>
      <p className="guide-body">Keine Lust, die ganze Anleitung zu lesen? Kopieren Sie diesen Prompt in Ihren KI-Coding-Assistenten — er liest diese Seite, klont die Beispiel-Extension, fragt Ihre CRM-Details ab und richtet die Schnittstelle mit Ihnen ein. Lieber selbst machen? Die vollständige manuelle Anleitung steht direkt darunter.</p>
      <CodeBlock title="Copy-Paste-Prompt für Ihre KI" code={AI_PROMPT_DE} />
    </section>

    <section className="section guide-section" id="clone">
      <div className="guide-step-tag">01 / BEISPIEL-REPOSITORY</div>
      <BitsText as="h2">Das Beispiel klonen.</BitsText>
      <p className="guide-body">Die vollständige Beispiel-Extension liegt auf GitHub — <a className="text-link" href={REPO} target="_blank" rel="noopener noreferrer">github.com/70ayush-dev/typo3-crm-integration <ExternalLink size={14} /></a> — mit Versionsmatrix für TYPO3 v11, v12, v13 und v14, Unit-Tests für Feld-Mapping und Webhook-Signatur und einer README, die diese Anleitung widerspiegelt.</p>
      <CodeBlock title="Klonen / Installieren" code={CLONE} />
    </section>

    <section className="section guide-section" id="architecture">
      <div className="guide-step-tag">02 / ARCHITEKTUR</div>
      <BitsText as="h2">Erst Warteschlange, dann Sync.</BitsText>
      <p className="guide-body">Der häufigste Fehler bei der TYPO3-CRM-Anbindung: die CRM-API direkt im Formularversand aufrufen. Ist das CRM langsam oder offline, wartet der Besucher — oder der Lead geht verloren. Das zuverlässige Muster hat drei Teile: Lead zuerst in TYPO3 speichern, Sync sofort versuchen und alles Fehlgeschlagene per Scheduler-Task wiederholen.</p>
      <div className="guide-paths-grid">
        <article className="guide-path-card featured"><span className="guide-path-badge"><Sparkles size={14} /> ERFASSEN</span><BitsText as="h3">Zuerst in TYPO3 speichern</BitsText><p>Jede Anfrage wird als TYPO3-Datensatz mit Sync-Status gespeichert. Der Besucher bekommt immer eine schnelle Danke-Seite, und Sie behalten immer eine lokale Kopie des Leads.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Zap size={14} /> SYNC</span><BitsText as="h3">Per REST-API senden</BitsText><p>Ein kleiner Service mappt die Formularfelder auf das Kontakt- oder Lead-Objekt Ihres CRM und sendet sie serverseitig mit dem API-Key aus einer Umgebungsvariable — nie aus dem Browser.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Layers size={14} /> WIEDERHOLEN</span><BitsText as="h3">Scheduler wiederholt</BitsText><p>Fehlgeschlagene Übertragungen bleiben in der Warteschlange. Ein TYPO3-Scheduler-Task wiederholt sie mit Backoff und markiert jeden Datensatz als synchronisiert.</p></article>
      </div>
      <div className="blog-callout"><strong>Gleiches Muster, mehr Systeme:</strong> ERP-Bestellungen, DAM-Assets und Newsletter-Tools folgen derselben Form — ein Integrations-Service pro Fremdsystem, strukturierte Payloads, Wiederholungen über die Warteschlange, signierte Webhooks für eingehende Änderungen.</div>
      <BitsText as="h3">TYPO3-Schnittstelle zu CRM, ERP, DAM und SAP — was ändert sich?</BitsText>
      <p className="guide-body"><strong>CRM</strong> (HubSpot, Salesforce, Pipedrive, Zoho): Leads und Kontakte, meist nahezu in Echtzeit. <strong>ERP</strong>: Produkte, Preise, Bestände und Bestellungen — geplante Importe plus Webhooks für Änderungen. <strong>DAM</strong>: Bilder, Videos und Dokumente mit Metadaten in die TYPO3-FAL synchronisieren, damit Redakteure freigegebene Assets wählen statt Kopien hochzuladen. <strong>SAP</strong>: dasselbe Warteschlangen-Muster, aber die Schnittstelle läuft typischerweise über SAP-APIs, IDoc oder Middleware mit Testsystem und festem Feldvertrag. Die TYPO3-Seite bleibt in jedem Fall klein: ein Integrations-Service pro Fremdsystem, Secrets in Umgebungsvariablen und ein sichtbarer Sync-Status für Redakteure.</p>
    </section>

    <section className="section guide-section" id="manual">
      <div className="guide-step-tag">03 / MANUELLE EINRICHTUNG</div>
      <BitsText as="h2">Von Hand einrichten.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">CRM-API-Key erstellen</BitsText><p>Erstellen Sie im CRM eine private App oder ein API-Token mit dem kleinsten Scope, der Kontakte oder Leads anlegen darf. Gespeichert wird es als Umgebungsvariable, nie im Code oder in Git.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">Extension installieren</BitsText><p>Beispiel-Repository klonen oder als Composer-Path-Repository einbinden, requiren und im Extension Manager oder per <code>vendor/bin/typo3 extension:activate</code> aktivieren.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">Umgebungsvariablen setzen</BitsText><p>CRM-Basis-URL, API-Key und Webhook-Secret in der Serverumgebung setzen:</p></div></div>
      </div>
      <CodeBlock title="Umgebungsvariablen" code={CODE.env} />
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Felder mappen</BitsText><p>Lead-Mapper so anpassen, dass Ihre Formularfelder zu den Property-Namen Ihres CRM passen. Das Mapping gehört in eine einzige Klasse.</p></div></div>
        <div className="guide-step-item"><span className="step-num">5</span><div><BitsText as="h3">Scheduler-Task aktivieren</BitsText><p>Den Task „CRM: retry failed lead syncs“ im Scheduler-Backend-Modul anlegen und alle fünf Minuten laufen lassen. Der Scheduler-Cron auf dem Server muss selbst laufen.</p></div></div>
        <div className="guide-step-item"><span className="step-num">6</span><div><BitsText as="h3">Ende-zu-Ende testen</BitsText><p>Test-Lead absenden, Eingang im CRM prüfen, dann den API-Key kurz ungültig machen und prüfen, ob der Datensatz in der Warteschlange bleibt und nach dem nächsten Scheduler-Lauf synchronisiert. Zuletzt einen Test-Webhook senden und die Signaturprüfung testen.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="code">
      <div className="guide-step-tag">04 / CODE IM DETAIL</div>
      <BitsText as="h2">Die vier entscheidenden Bausteine.</BitsText>
      <p className="guide-body"><strong>Der CRM-Client</strong> ist bewusst langweilig: eine Methode, Konfiguration über Umgebungsvariablen, Timeouts und Logging, das nie personenbezogene Daten enthält.</p>
      <CodeBlock title="Classes/Service/CrmClient.php" code={CODE.client} />
      <p className="guide-body"><strong>Der Mapper</strong> trennt TYPO3-Feldnamen von CRM-Property-Namen, damit sich beide Seiten unabhängig ändern können.</p>
      <CodeBlock title="Classes/Service/LeadMapper.php" code={CODE.mapping} />
      <p className="guide-body"><strong>Der Webhook-Handler</strong> deckt die eingehende Richtung ab — CRM-Updates zurück nach TYPO3 — und verifiziert die HMAC-Signatur, bevor er einer Payload vertraut.</p>
      <CodeBlock title="Classes/Http/CrmWebhookHandler.php" code={CODE.webhook} />
      <p className="guide-body"><strong>Die Scheduler-Registrierung</strong> verdrahtet den Wiederholungs-Task per Dependency Injection in TYPO3, von v11 bis v14 mit nur kleinen Konfigurationsunterschieden.</p>
      <CodeBlock title="Configuration/Services.yaml" code={CODE.scheduler} />
    </section>

    <section className="section guide-section" id="gdpr">
      <div className="guide-step-tag">05 / DSGVO-HINWEISE</div>
      <BitsText as="h2">Datenschutz gehört zur Schnittstelle.</BitsText>
      <p className="guide-body">Für europäische Websites ist eine TYPO3-CRM-Schnittstelle auch eine Datenübermittlung. Halten Sie sie sauber: nur die Felder erheben, die das CRM wirklich braucht, die Übermittlung in der Datenschutzerklärung beschreiben, einen AV-Vertrag mit dem CRM-Anbieter schließen, den Hosting-Standort des CRM prüfen, nie Namen oder E-Mail-Adressen loggen und festlegen, wie lange Lead-Datensätze in TYPO3 bleiben. Die Einwilligung gehört ins Formulardesign — die Schnittstelle sendet nur, womit der Besucher einverstanden war.</p>
      <div className="blog-callout"><ShieldCheck size={16} /> <strong>Faustregel:</strong> Ein Feld, das in einer Logdatei oder einem Screenshot peinlich wäre, gehört nicht in die Payload, die Logs oder das Repository.</div>
    </section>

    <section className="section guide-section" id="troubleshooting">
      <div className="guide-step-tag">06 / FEHLERBEHEBUNG</div>
      <BitsText as="h2">Wenn Leads nicht ankommen.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Zuerst die Warteschlange prüfen</BitsText><p>Existiert der TYPO3-Datensatz mit ausstehendem Status, funktioniert die Erfassung und das Problem liegt im Sync — meist Zugangsdaten, Feldnamen oder der Scheduler-Cron.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">401 oder 403 vom CRM</BitsText><p>API-Key fehlt, ist abgelaufen oder zu eng berechtigt. Prüfen, ob die Umgebungsvariable im PHP-FPM- bzw. CLI-Kontext gesetzt ist, der TYPO3 tatsächlich ausführt.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">400-Validierungsfehler</BitsText><p>Ein gemappter Feldname oder ein Wertformat passt nicht zum CRM. Payload mit der API-Dokumentation vergleichen und nur in der Mapper-Klasse korrigieren.</p></div></div>
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Duplikate im CRM</BitsText><p>E-Mail-Adresse als Upsert-Schlüssel nutzen, wo das CRM es unterstützt, und die CRM-Datensatz-ID am TYPO3-Datensatz speichern, damit Wiederholungen aktualisieren statt neu anzulegen.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="faq">
      <div className="guide-step-tag">07 / FAQ</div>
      <BitsText as="h2">Häufige Fragen.</BitsText>
      <FaqList faqs={CRM_FAQS_DE} />
      <ShareBar de url="https://ayush404.in/de/typo3-crm-schnittstelle/" title="TYPO3-CRM-Schnittstelle: Anleitung mit Beispiel-Extension" />
      <p className="guide-body" style={{fontSize:"0.9em",opacity:0.85}}>Hat diese Anleitung geholfen? <a className="text-link" href="https://buymeacoffee.com/ayush404" target="_blank" rel="noopener noreferrer">☕ Ayush einen Kaffee spendieren</a></p>
      <AuthorBox de />
      <div className="guide-cta-box">
        <BitsText as="h2">TYPO3-CRM-Schnittstelle geplant?</BitsText>
        <p className="guide-body">Ich entwickle TYPO3-Extensions und CRM-, ERP- und DAM-Schnittstellen für europäische Teams. Sehen Sie sich die <a className="text-link" href="/work/crm-system/">Fallstudie zum TYPO3-CRM-System</a> an, lesen Sie die <a className="text-link" href="/lab/typo3-crm-integration/">englische Version dieser Anleitung</a> oder <a className="text-link" href="/de/typo3-entwickler/">beauftragen Sie einen TYPO3-Entwickler</a> für Ihr Projekt.</p>
        <div className="guide-cta-actions">
          <BitsControl as="a" className="button primary" href="/de/typo3-entwickler/">TYPO3-Entwickler beauftragen <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/work/crm-system/">TYPO3-CRM-Fallstudie <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href={REPO}>Beispiel-Repo auf GitHub <Arrow /></BitsControl>
        </div>
      </div>
    </section>
  </main><Footer /></>);
}
