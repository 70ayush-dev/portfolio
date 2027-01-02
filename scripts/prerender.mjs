import { readFile, writeFile, mkdir } from "node:fs/promises";
import {
  render,
  identity,
  projects,
  faqs,
  hireFaqs,
  hireFaqsDe,
  crmFaqs,
  crmFaqsDe,
  upgradeFaqs,
  upgradeFaqsDe,
  schemaFaqs,
  schemaFaqsDe,
  seoFaqs,
  seoFaqsDe,
  searchFaqs,
  searchFaqsDe,
  performanceFaqs,
  securityFaqs,
  formsFaqs,
  multilingualFaqs,
  mcpFaqs,
  ragFaqs,
  headlessFaqs,
  llmsFaqs,
  contentBlocksFaqs,
  phpAiFaqs,
  testingFaqs,
  testingFaqsDe,
  a11yFaqs,
  a11yFaqsDe,
  skillsFaqs,
  skillsFaqsDe,
  altFaqs,
  extFaqs,
  extFaqsDe,
  dshFaqs,
  tinyFaqs,
  setupFaqs,
  setupFaqsDe,
  regexFaqs,
  regexFaqsDe,
  freelancerFaqs,
  freelancerFaqsDe,
  bingFaqs,
  bingFaqsDe,
} from "../.prerender/entry-server.js";
const template = await readFile("dist/index.html", "utf8");
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const routes = [
  "/",
  "/work/",
  "/lab/",
  "/hire-typo3-developer/",
  "/de/",
  "/de/typo3-entwickler/",
  "/privacy/",
  "/de/datenschutz/",
  "/impressum/",
  "/lab/mascot/",
  "/lab/custom-domain-email/",
  "/lab/antigravity-free-llm-models/",
  "/lab/typo3-crm-integration/",
  "/de/typo3-crm-schnittstelle/",
  "/lab/typo3-upgrade-migration/",
  "/de/typo3-update-migration/",
  "/lab/typo3-schema-json-ld/",
  "/de/typo3-schema-json-ld/",
  "/lab/typo3-seo-aeo-geo/",
  "/de/typo3-seo-aeo-geo/",
  "/lab/typo3-search-console-indexnow/",
  "/de/typo3-search-console-indexnow/",
  "/lab/typo3-performance-core-web-vitals/",
  "/lab/typo3-security-hardening-checklist/",
  "/lab/typo3-forms-spam-protection-gdpr/",
  "/lab/typo3-multilingual-hreflang-guide/",
  "/lab/typo3-mcp-server/",
  "/lab/typo3-ai-chatbot-rag-citations/",
  "/lab/typo3-llms-txt-guide/",
  "/lab/typo3-content-blocks-guide/",
  "/lab/headless-typo3-nuxt-vue/",
  "/lab/php-ai-agents-in-production/",
  "/lab/typo3-extension-testing-automation/",
  "/de/typo3-extension-tests-automatisieren/",
  "/lab/typo3-accessibility-bfsg-guide/",
  "/de/typo3-barrierefreiheit-bfsg/",
  "/lab/antigravity-limit-free-llm-alternatives/",
  "/lab/typo3-ai-agent-skills/",
  "/de/typo3-ki-agent-skills/",
  "/lab/typo3-ai-extensions-plugins/",
  "/de/typo3-ki-extensions-plugins/",
  "/lab/deepseek-harness-guide/",
  "/lab/tinyasr-vs-whisper-guide/",
  "/lab/seo-aeo-geo-complete-setup/",
  "/de/seo-aeo-geo-komplett-setup/",
  "/lab/google-search-console-regex-long-tail-hack/",
  "/de/google-search-console-regex-long-tail/",
  "/lab/as-freelancer-theme-typo3/",
  "/de/as-freelancer-theme-typo3/",
  "/lab/bing-webmaster-tools-ai-visibility/",
  "/de/bing-webmaster-tools-ki-sichtbarkeit/",
  ...projects.map((p) => `/work/${p.slug}/`),
  "/404.html",
];
const profiles = [
  "https://dev.to/ayush404",
  "https://hashnode.com/@ayush404",
  "https://ayush404.hashnode.dev",
  "https://peerlist.io/ayush404",
  "https://medium.com/@ayush404",
  "https://hackernoon.com/u/ayush404",
  "https://www.freelancermap.com/profile/ayush-singh-385273",
  "https://contra.com/ayush404",
  "https://gravatar.com/ayushsinghdev",
  "https://www.freelancer.com/u/ayush404dev",
  "https://pph.me/ayush404",
  "https://www.twine.net/ayush404",
  "https://www.malt.com/profile/ayushsingh3",
  "https://www.xing.com/profile/Ayush_Singh090667",
  "https://profile.codersrank.io/user/70ayush-dev/",
  "https://sessionize.com/ayush-singh-dev",
  "https://buymeacoffee.com/ayush404",
];
const person = {
  "@type": "Person",
  "@id": `${identity.url}/#person`,
  name: identity.name,
  url: identity.url,
  jobTitle: "TYPO3 Developer & PHP Developer (Web Platform Engineer)",
  worksFor: { "@type": "Organization", name: "NET2TYPO Web Services" },
  email: identity.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhavnagar",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  hasOccupation: {
    "@type": "Occupation",
    name: "TYPO3 Developer",
    occupationLocation: { "@type": "City", name: "Bhavnagar, Gujarat, India" },
    skills: "TYPO3 v11-v14, PHP, custom extensions, migrations, CRM integration, RAG, technical SEO",
  },
  sameAs: [identity.github, identity.linkedin, ...profiles],
  knowsAbout: [
    "TYPO3",
    "PHP",
    "Python",
    "Node.js",
    "Laravel",
    "WordPress",
    "Joomla",
    "Shopify",
    "PrestaShop",
    "React",
    "Next.js",
    "TypeScript",
    "Firebase",
    "Vue",
    "Nuxt",
    "Technical SEO",
    "On-Page SEO",
    "AEO",
    "GEO",
    "Structured Data",
    "Schema.org",
    "JSON-LD",
    "Semantic HTML",
    "AI integrations",
    "Web automation",
  ],
  homeLocation: {
    "@type": "Place",
    name: "Bhavnagar, Gujarat, India",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhavnagar",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
  },
};
for (const path of routes) {
  const project = projects.find((p) => path === `/work/${p.slug}/`);
  const isMascot = path === "/lab/mascot/";
  const isEmailGuide = path === "/lab/custom-domain-email/";
  const isAntigravityGuide = path === "/lab/antigravity-free-llm-models/";
  const isCrmGuide = path === "/lab/typo3-crm-integration/";
  const isCrmGuideDe = path === "/de/typo3-crm-schnittstelle/";
  const isUpgradeGuide = path === "/lab/typo3-upgrade-migration/";
  const isUpgradeGuideDe = path === "/de/typo3-update-migration/";
  const series = {
    "/lab/typo3-mcp-server/": { de:false, date:"2026-12-31", title:"TYPO3 MCP Server Guide: Connect AI Agents Safely", desc:"Connect AI agents to TYPO3 safely with an MCP server: read-only first, workspace drafts, least-privilege backend users, tool allowlists and audit checks.", crumb:"TYPO3 MCP Server", kw:"TYPO3 MCP server, Model Context Protocol, TYPO3 AI agent, Claude TYPO3, Cursor TYPO3, TYPO3 workspace draft", how:"How to connect an AI agent to TYPO3 safely with MCP", faqs:mcpFaqs, steps:[["Agree the tool policy","Read tools first, draft-only writing in a workspace, no publish or delete tools."],["Create a least-privilege backend user","Dedicated non-admin user and group with only the mounts, tables and fields needed."],["Install and connect on staging","Require a maintained TYPO3 MCP package with Composer and connect one client read-only with a scoped token."],["Verify before rollout","Connection, permission, draft-only write and token revocation tests on staging."]] },
    "/lab/typo3-ai-chatbot-rag-citations/": { de:false, date:"2026-12-31", title:"TYPO3 AI Chatbot with RAG & Citations Guide", desc:"Build a TYPO3 AI chatbot with RAG and citations: hybrid retrieval over your content, grounded answers, PHP citation validation, evaluation and GDPR.", crumb:"TYPO3 AI Chatbot with RAG", kw:"TYPO3 AI chatbot, TYPO3 RAG, retrieval augmented generation, citations, vector search, hybrid search, LLM, TYPO3 chatbot", how:"How to build a TYPO3 AI chatbot with RAG and citations", faqs:ragFaqs, steps:[["Define content scope","Decide which published TYPO3 content the chatbot may answer from, per language."],["Index with source metadata","Chunk at headings, embed, and store canonical URL, title, language and page UID with every passage; remove deleted content."],["Retrieve hybrid, then rerank","Keyword plus vector search filtered by language and access rights, reranked before generation."],["Ground, cite, validate","Answer only from retrieved passages with citations; validate citations and exact numbers in code, fall back honestly otherwise."],["Evaluate before launch","Verified question set with held-out part; score retrieval, correctness and citation validity separately."]] },
    "/lab/headless-typo3-nuxt-vue/": { de:false, date:"2026-12-31", title:"Headless TYPO3 with Nuxt/Vue: API, SEO, Preview, Caching", desc:"Headless TYPO3 with Nuxt/Vue step by step: EXT:headless JSON API, SSR/SSG, SEO metadata, editor preview, layered caching and publish-time invalidation.", crumb:"Headless TYPO3 with Nuxt/Vue", kw:"headless TYPO3, TYPO3 Nuxt, TYPO3 Vue, EXT:headless, friendsoftypo3/headless, nuxt-typo3, TYPO3 JSON API, headless CMS SEO, TYPO3 preview, Nuxt caching", how:"How to build headless TYPO3 with Nuxt/Vue", faqs:headlessFaqs, steps:[["Define the API contract","Page types, content elements, fields, links and failure behaviour agreed before components."],["Install EXT:headless","composer require friendsoftypo3/headless, enable per site, set frontend and API base URLs."],["Render with Nuxt SSR/SSG","Catch-all route fetching page JSON server-side, one Vue component per element type."],["Wire SEO, preview and caching","Metadata in first HTML, protected uncached preview, routeRules caching with publish webhooks."]] },
    "/lab/typo3-llms-txt-guide/": { de:false, date:"2026-12-31", title:"TYPO3 llms.txt Guide: Setup & What It Does", desc:"Add llms.txt to TYPO3 three ways — static file, site route or extension — with curated format, validation, and what Google and AI crawlers do with it.", crumb:"TYPO3 llms.txt Guide", kw:"TYPO3 llms.txt, llms.txt guide, AI search visibility TYPO3, llms-full.txt, TYPO3 static route, llmstxt", how:"How to add llms.txt to TYPO3 correctly", faqs:llmsFaqs, steps:[["Curate the file","H1, summary blockquote and H2 link sections with one-line notes; only canonical live pages."],["Serve it cleanly","Static file, site-configuration static route or maintained extension; real 200 text response, no soft-404."],["Validate every link","Fetch each URL, assert 200 and canonical match; repeat after page moves."],["Keep expectations honest","Google Search ignores llms.txt; maintain it as a curated map for AI tools alongside sitemap and robots.txt."]] },
    "/lab/typo3-content-blocks-guide/": { de:false, date:"2026-12-31", title:"TYPO3 Content Blocks Guide: Editor-Friendly Elements", desc:"Build TYPO3 content elements with Content Blocks: one config.yaml per element, reused core fields, Fluid templates and backend previews, less TCA.", crumb:"TYPO3 Content Blocks Guide", kw:"TYPO3 Content Blocks, friendsoftypo3 content-blocks, TYPO3 content elements, config.yaml TYPO3, TYPO3 backend preview, Mask alternative", how:"How to build TYPO3 content elements with Content Blocks", faqs:contentBlocksFaqs, steps:[["Check version support","Match the Content Blocks release to your TYPO3 LTS before starting."],["Design the field system","Shared headline, image, link and CTA definitions reused across elements."],["Build one block end to end","config.yaml, Fluid template, backend preview, labels, real editor test."],["Migrate by pain","Worst TCA first, one element at a time; plugins with controllers stay code."]] },
    "/lab/php-ai-agents-in-production/": { de:false, date:"2026-12-31", title:"PHP AI Agents in Production: Guardrails & Cost", desc:"Run PHP and TYPO3 AI agents in production: typed least-privilege tools, queued runs, guardrails outside the model, budget checks and audit logs.", crumb:"PHP AI Agents in Production", kw:"PHP AI agents, TYPO3 AI agent, AI agent guardrails, AI agent cost control, tool calling PHP, LLM queue, agent budget", how:"How to run PHP AI agents in production safely", faqs:phpAiFaqs, steps:[["Design typed narrow tools","Validated arguments, least-privilege identity, read and draft tools before write tools."],["Queue the agent loop","Timeouts, retries with backoff, concurrency caps and idempotency keys."],["Enforce guardrails in PHP","Tool allowlist, step/time/token limits, human approval for irreversible actions."],["Check budget before each call","Per-run and per-day caps in code, usage and cost logged per run, evaluation set for regressions."]] },
    "/lab/typo3-multilingual-hreflang-guide/": { de:false, date:"2026-12-31", title:"TYPO3 Multilingual & hreflang Guide: EN/DE Setup", desc:"TYPO3 multilingual EN/DE setup: one page tree, site languages and fallbacks, reciprocal hreflang with x-default, canonicals and translated slugs.", crumb:"TYPO3 Multilingual and hreflang Guide", kw:"TYPO3 multilingual, TYPO3 hreflang, TYPO3 site configuration languages, TYPO3 language fallback, hreflang x-default, TYPO3 English German, doorway pages TYPO3, TYPO3 translated slugs", how:"How to set up TYPO3 multilingual EN/DE with correct hreflang", faqs:multilingualFaqs, steps:[["Use one page tree","Connect translations to default-language pages and content; decide the policy for untranslated pages."],["Declare languages in the site config","Language bases, locales, hreflang values and fallback type in config/sites YAML."],["Verify reciprocal hreflang","en, de and x-default with absolute URLs on both versions, self-referencing canonicals, translated slugs and metadata."],["Remove doorway variants","Every language or location page needs unique substance; consolidate thin templated pages and keep sitemap and menu consistent."]] },
    "/lab/typo3-forms-spam-protection-gdpr/": { de:false, date:"2026-12-31", title:"TYPO3 Forms Spam Protection & GDPR: Honeypot + Consent", desc:"TYPO3 form spam protection without GDPR risk: honeypot, time trap, rate limits, captcha consent review, double opt-in and submission retention.", crumb:"TYPO3 Forms Spam Protection and GDPR", kw:"TYPO3 form spam protection, TYPO3 honeypot, TYPO3 GDPR forms, TYPO3 double opt-in, Powermail spam shield, TYPO3 consent checkbox, reCAPTCHA GDPR TYPO3, TYPO3 form retention", how:"How to protect TYPO3 forms from spam in a GDPR-conscious way", faqs:formsFaqs, steps:[["Inventory every form","List public forms with purpose, fields, destinations and retention; remove unjustified fields."],["Add invisible defences first","Honeypot with silent server-side rejection, minimum fill-in time, per-IP and per-email rate limits."],["Review captcha and consent","Treat captchas as third-party data transfers; name the legal basis per form and place the privacy notice at submit."],["Double opt-in and retention","Marketing consent confirmed by signed link, unconfirmed records expire, submissions deleted after their retention period."]] },
    "/lab/typo3-security-hardening-checklist/": { de:false, date:"2026-12-31", title:"TYPO3 Security Hardening Checklist for 2027", desc:"TYPO3 security hardening checklist for 2027: supported version, backend MFA, least privilege, Install Tool lockdown, extension audit, CSP, backups.", crumb:"TYPO3 Security Hardening Checklist", kw:"TYPO3 security, TYPO3 hardening, TYPO3 security checklist, TYPO3 MFA, TYPO3 backend security, TYPO3 CSP, TYPO3 Install Tool, TYPO3 security updates", how:"How to harden TYPO3 security for 2027", faqs:securityFaqs, steps:[["Run a supported, patched TYPO3","Check version support, subscribe to security advisories, apply security releases promptly."],["Lock down backend access","Personal accounts, enforce MFA with BE.requireMfa, least-privilege groups, disable stale accounts."],["Lock Install Tool and config","Remove ENABLE_INSTALL_TOOL, exact trustedHostsPattern, debug off, secrets out of git."],["Audit extensions and headers","Remove unused extensions, composer audit, HTTPS with HSTS and an enforced Content Security Policy."]] },
    "/lab/typo3-performance-core-web-vitals/": { de:false, date:"2026-12-31", title:"TYPO3 Performance & Core Web Vitals: Cache, Images, TTFB", desc:"TYPO3 performance and Core Web Vitals checklist: measure field data, fix page cache and TTFB, right-size LCP images, stop CLS, cut INP JavaScript, CDN headers.", crumb:"TYPO3 Performance & Core Web Vitals", kw:"TYPO3 performance, TYPO3 Core Web Vitals, TYPO3 cache, TYPO3 TTFB, TYPO3 LCP, TYPO3 image optimization, CLS, INP, TYPO3 speed", how:"How to improve TYPO3 performance and Core Web Vitals", faqs:performanceFaqs, steps:[["Measure field and lab data","Search Console Core Web Vitals by template, Lighthouse for causes, cached vs uncached TTFB."],["Fix page cache and TTFB","Audit no_cache and USER_INT, OPcache on, cache tags flushed on publish."],["Optimise LCP images","Right-sized srcset, WebP/AVIF, hero eager with fetchpriority, below-fold lazy."],["Stop CLS and cut INP","Image dimensions, aspect-ratio embeds, font-display swap, component JS only where used."]] },
    "/lab/typo3-schema-json-ld/": { de:false, title:"TYPO3 Schema JSON-LD Guide with EXT:schema", desc:"TYPO3 schema JSON-LD step by step with EXT:schema (brotkrueml/schema): Organization, Article, FAQ and Breadcrumb structured data, testing and common mistakes.", crumb:"TYPO3 Schema JSON-LD", kw:"TYPO3 schema, TYPO3 JSON-LD, EXT:schema, brotkrueml/schema, structured data, schema.org", how:"How to add schema JSON-LD to TYPO3", faqs:schemaFaqs, steps:[["Install EXT:schema","composer req brotkrueml/schema and activate the extension."],["Add core types","Organization, WebSite and BreadcrumbList first, then Article or FAQ where real."],["Source values from fields","Use the same fields editors maintain so markup matches visible content."],["Validate","Check Admin Panel output, Rich Results Test and Schema Markup Validator."]] },
    "/de/typo3-schema-json-ld/": { de:true, title:"TYPO3 Schema JSON-LD Anleitung mit EXT:schema", desc:"TYPO3 Schema JSON-LD Schritt für Schritt mit EXT:schema (brotkrueml/schema): Organization, Article, FAQ und Breadcrumb, Testen und typische Fehler vermeiden.", crumb:"TYPO3 Schema JSON-LD", kw:"TYPO3 Schema, TYPO3 JSON-LD, EXT:schema, brotkrueml/schema, strukturierte Daten, schema.org", how:"Schema JSON-LD zu TYPO3 hinzufügen", faqs:schemaFaqsDe, steps:[["EXT:schema installieren","composer req brotkrueml/schema und Extension aktivieren."],["Kerntypen ergänzen","Zuerst Organization, WebSite und BreadcrumbList, dann Article oder FAQ wo echt."],["Werte aus Feldern","Dieselben Felder nutzen, die Redakteure pflegen."],["Validieren","Admin Panel, Rich Results Test und Schema Markup Validator prüfen."]] },
    "/lab/typo3-seo-aeo-geo/": { de:false, title:"TYPO3 SEO, AEO & GEO Guide: Rank and Get Cited", desc:"TYPO3 SEO, AEO and GEO step by step: EXT:seo, sitemap, hreflang, canonicals, structured data, llms.txt and content that search and AI engines can cite.", crumb:"TYPO3 SEO, AEO & GEO", kw:"TYPO3 SEO, TYPO3 AEO, TYPO3 GEO, EXT:seo, sitemap, hreflang, llms.txt", how:"How to optimise TYPO3 for SEO, AEO and GEO", faqs:seoFaqs, steps:[["Install EXT:seo","composer require typo3/cms-seo and include the sitemap site set."],["Verify technical base","Canonicals, hreflang, sitemap, robots and internal links on the live site."],["Add structured data","EXT:schema for Organization, Article, FAQ and Breadcrumb markup."],["Make content citable","Direct answers, question headings, FAQ blocks and llms.txt."]] },
    "/de/typo3-seo-aeo-geo/": { de:true, title:"TYPO3 SEO, AEO & GEO Anleitung für Sichtbarkeit", desc:"TYPO3 SEO, AEO und GEO Schritt für Schritt: EXT:seo, Sitemap, hreflang, Canonicals, strukturierte Daten, llms.txt und Inhalte, die KI-Systeme zitieren.", crumb:"TYPO3 SEO, AEO & GEO", kw:"TYPO3 SEO, TYPO3 AEO, TYPO3 GEO, EXT:seo, Sitemap, hreflang, llms.txt", how:"TYPO3 für SEO, AEO und GEO optimieren", faqs:seoFaqsDe, steps:[["EXT:seo installieren","composer require typo3/cms-seo und Sitemap-Site-Set einbinden."],["Technische Basis prüfen","Canonicals, hreflang, Sitemap, Robots und interne Links live prüfen."],["Strukturierte Daten ergänzen","EXT:schema für Organization, Article, FAQ und Breadcrumb."],["Inhalte zitierfähig machen","Direkte Antworten, Fragen-Überschriften, FAQ-Blöcke und llms.txt."]] },
    "/lab/typo3-search-console-indexnow/": { de:false, title:"TYPO3 Search Console, Bing, Yandex & IndexNow", desc:"Connect TYPO3 to Google Search Console, Bing and Yandex Webmaster, IndexNow and Google Analytics: sitemap submission, verification, consent and monitoring.", crumb:"TYPO3 Search Console & IndexNow", kw:"TYPO3 Search Console, Bing Webmaster, Yandex Webmaster, IndexNow, Google Analytics, sitemap", how:"How to connect TYPO3 to search tools and IndexNow", faqs:searchFaqs, steps:[["Verify and submit sitemap","Google Search Console Sitemaps report with /sitemap.xml."],["Add Bing and Yandex","Import from Search Console or verify, submit the same sitemap."],["Set up IndexNow","Host the key file and ping changed URLs on publish."],["Analytics with consent","Load Google Analytics only after consent, verify realtime."]] },
    "/de/typo3-search-console-indexnow/": { de:true, title:"TYPO3 Search Console Anleitung: Bing, Yandex, IndexNow", desc:"TYPO3 mit Google Search Console, Bing und Yandex Webmaster, IndexNow und Google Analytics verbinden: Sitemap einreichen, Verifizierung, Consent und Monitoring.", crumb:"TYPO3 Search Console & IndexNow", kw:"TYPO3 Search Console, Bing Webmaster, Yandex Webmaster, IndexNow, Google Analytics, Sitemap", how:"TYPO3 mit Suchwerkzeugen und IndexNow verbinden", faqs:searchFaqsDe, steps:[["Verifizieren und Sitemap einreichen","Google Search Console Sitemaps-Bericht mit /sitemap.xml."],["Bing und Yandex ergänzen","Aus Search Console importieren oder verifizieren, gleiche Sitemap einreichen."],["IndexNow einrichten","Key-Datei hosten und geänderte URLs beim Veröffentlichen melden."],["Analytics mit Consent","Google Analytics erst nach Einwilligung laden, Echtzeit prüfen."]] },
    "/lab/typo3-extension-testing-automation/": { de:false, date:"2026-12-31", title:"Automate TYPO3 Extension Testing: Framework + CI", desc:"Automate TYPO3 extension testing: official Testing Framework, unit and functional tests with CSV fixtures, mocked APIs and a GitHub Actions CI matrix.", crumb:"TYPO3 Extension Testing Automation", kw:"TYPO3 make:testenv, friendsoftypo3/kickstarter, TYPO3 testing framework, typo3/testing-framework, TYPO3 unit tests, TYPO3 functional tests, PHPUnit TYPO3, CSV fixtures, TYPO3 CI, GitHub Actions TYPO3, DDEV testing", how:"How to automate TYPO3 extension testing with the Testing Framework and CI", faqs:testingFaqs, steps:[["Scaffold the test environment","Inside a Composer-mode project: composer require --dev friendsoftypo3/kickstarter, then vendor/bin/typo3 make:testenv [extension_key]; standalone repo: composer require --dev typo3/testing-framework with the major matching your TYPO3 version (9.x v13/v14, 8.x v12/v13)."],["Add static checks","PHPStan, code style, Extension Scanner and composer audit on every push."],["Write unit tests for logic","Validators, mappers and payload builders with data providers, no TYPO3 boot."],["Add functional tests with fixtures","FunctionalTestCase, testExtensionsToLoad, importCSVDataSet and assertCSVDataSet against a real database."],["Mock external APIs","Fake HTTP client in unit tests, local mock server with recorded fixtures in functional tests."],["Run a CI version matrix","GitHub Actions per TYPO3/PHP combination, matching testing-framework major, SQLite functional tests."]] },
    "/de/typo3-extension-tests-automatisieren/": { de:true, date:"2026-12-31", title:"TYPO3-Extension-Tests automatisieren: Framework + CI", desc:"TYPO3-Extension-Tests automatisieren: offizielles Testing Framework, Unit- und Functional-Tests mit CSV-Fixtures, gemockte APIs und CI-Matrix.", crumb:"TYPO3-Extension-Tests automatisieren", kw:"TYPO3 make:testenv, friendsoftypo3/kickstarter, TYPO3 Testing Framework, typo3/testing-framework, TYPO3 Unit-Tests, TYPO3 Functional-Tests, PHPUnit TYPO3, CSV-Fixtures, TYPO3 CI, GitHub Actions TYPO3, DDEV Tests", how:"TYPO3-Extension-Tests mit Testing Framework und CI automatisieren", faqs:testingFaqsDe, steps:[["Testumgebung erstellen","In einem Projekt im Composer-Modus: composer require --dev friendsoftypo3/kickstarter, dann vendor/bin/typo3 make:testenv [extension_key]; eigenständiges Repository: composer require --dev typo3/testing-framework mit der zur TYPO3-Version passenden Hauptversion (9.x v13/v14, 8.x v12/v13)."],["Statische Checks ergänzen","PHPStan, Code-Style, Extension Scanner und composer audit bei jedem Push."],["Unit-Tests für Logik schreiben","Validatoren, Mapper und Payload-Builder mit Data-Providern, ohne TYPO3-Boot."],["Functional-Tests mit Fixtures","FunctionalTestCase, testExtensionsToLoad, importCSVDataSet und assertCSVDataSet gegen echte Datenbank."],["Externe APIs mocken","Fake-HTTP-Client in Unit-Tests, lokaler Mock-Server mit aufgezeichneten Fixtures in Functional-Tests."],["CI-Versionsmatrix ausführen","GitHub Actions pro TYPO3-/PHP-Kombination, passende testing-framework-Version, SQLite-Functional-Tests."]] },
    "/lab/typo3-accessibility-bfsg-guide/": { de:false, date:"2027-01-01", title:"TYPO3 Accessibility & BFSG Guide: WCAG AA Checklist", desc:"TYPO3 accessibility and BFSG/EAA guide: who is in scope since 28 June 2025, WCAG 2.1/2.2 AA templates, checker tools and the accessibility statement.", crumb:"TYPO3 Accessibility & BFSG", kw:"TYPO3 accessibility, BFSG TYPO3, European Accessibility Act, EAA, WCAG 2.2 AA, EN 301 549, Barrierefreiheit TYPO3, accessibility statement, Anlage 3 BFSG, axe-core TYPO3, pa11y", how:"How to make a TYPO3 website accessible for BFSG/EAA", faqs:a11yFaqs, steps:[["Check BFSG scope","Consumer contract via website/app since 28 June 2025; microenterprise services under 10 staff and EUR 2 million exempt; pure info/B2B generally out."],["Fix the template frame","Skip link, landmarks, heading order, lang, visible focus, contrast at least 4.5:1 in Fluid/CSS."],["Make components keyboard-operable","Menus, sliders, accordions, consent banner and checkout with keyboard alone, no traps."],["Label forms and content","Visible labels, error summary, alt text, descriptive links, captions, tagged new PDFs."],["Test with existing tools","axe/WAVE and Lighthouse per template, pa11y in CI, plus manual keyboard and screen-reader tests."],["Publish Annex 3 information","Accessibility statement with service description, how requirements are met, known barriers and MLBF authority."]] },
    "/de/typo3-barrierefreiheit-bfsg/": { de:true, date:"2027-01-01", title:"TYPO3 Barrierefreiheit & BFSG: WCAG-AA-Checkliste", desc:"TYPO3 Barrierefreiheit und BFSG/EAA Anleitung: Geltung seit 28. Juni 2025, WCAG 2.1/2.2 AA Templates, Checker-Tools und Erklärung zur Barrierefreiheit.", crumb:"TYPO3 Barrierefreiheit & BFSG", kw:"TYPO3 Barrierefreiheit, BFSG TYPO3, Barrierefreiheitsstärkungsgesetz, European Accessibility Act, WCAG 2.2 AA, EN 301 549, Erklärung zur Barrierefreiheit, Anlage 3 BFSG, axe-core, pa11y", how:"TYPO3-Website für BFSG/EAA barrierefrei machen", faqs:a11yFaqsDe, steps:[["BFSG-Geltung prüfen","Verbrauchervertrag über Website/App seit 28. Juni 2025; Kleinstunternehmen unter 10 Beschäftigten und 2 Mio. Euro ausgenommen; reine Info/B2B meist draußen."],["Template-Rahmen beheben","Skip-Link, Landmarks, Überschriften, lang, sichtbarer Fokus, Kontrast mindestens 4,5:1 in Fluid/CSS."],["Komponenten tastaturbedienbar machen","Menüs, Slider, Akkordeons, Consent-Banner und Checkout allein per Tastatur, keine Fallen."],["Formulare und Inhalte beschriften","Sichtbare Labels, Fehlerzusammenfassung, Alternativtexte, beschreibende Links, Untertitel, getaggte neue PDFs."],["Mit vorhandenen Tools testen","axe/WAVE und Lighthouse pro Template, pa11y in der CI, plus manuelle Tastatur- und Screenreader-Tests."],["Anlage-3-Informationen veröffentlichen","Erklärung mit Leistungsbeschreibung, Erfüllung der Anforderungen, bekannten Barrieren und MLBF-Behörde."]] },
    "/lab/antigravity-limit-free-llm-alternatives/": { de:false, date:"2027-01-01", title:"Antigravity Limit Over? Free LLM API Alternatives", desc:"Antigravity limit finished? Best free LLM APIs for coding in 2027: Gemini, OpenRouter, Groq, Cerebras and GitHub Models, with limits and setup.", crumb:"Antigravity Free LLM Alternatives", kw:"Antigravity limit, free LLM API, Gemini API free tier, OpenRouter free models, Groq free tier, Cerebras free trial, GitHub Models retired, OpenCode, Cline, Continue", how:"How to keep coding free when Antigravity limit is over", faqs:altFaqs, steps:[["Add Gemini key", "Free AI Studio key, official route."], ["Add OpenRouter :free", "20 req/min, 50/day or 1000/day after $10 credits."], ["Add Groq key", "Fast, 10 req/min 100/day free plan Dec 2026."], ["Configure fallback", "Router retries next provider on 429."], ["Verify limits", "Test each provider, keys in env vars only."]] },
    "/lab/typo3-ai-agent-skills/": { de:false, date:"2027-01-01", title:"TYPO3 AI Agent Skills: AGENTS.md & SKILL.md Guide", desc:"TYPO3 skills for AI coding agents: AGENTS.md and SKILL.md examples for upgrades, extensions, TCA, Fluid and testing, plus MCP context that works.", crumb:"TYPO3 AI Agent Skills", kw:"TYPO3 AI agent skills, AGENTS.md TYPO3, SKILL.md, Claude Code skills TYPO3, Cursor rules TYPO3, TYPO3 MCP, AI coding agent TYPO3", how:"How to create TYPO3 AI agent skills with AGENTS.md and SKILL.md", faqs:skillsFaqs, steps:[["Write AGENTS.md", "Versions, commands, conventions, guardrails."], ["Add CLAUDE.md pointer", "One source of truth for all tools."], ["Create SKILL.md playbooks", "Upgrade, extension, TCA/Fluid, testing."], ["Connect MCP", "Least-privilege TYPO3 MCP, workspace drafts."], ["Test on staging", "Real task, fix skill where agent guesses."]] },
    "/de/typo3-ki-agent-skills/": { de:true, date:"2027-01-01", title:"TYPO3-KI-Agent-Skills: AGENTS.md & SKILL.md", desc:"TYPO3-Skills für KI-Coding-Agenten: AGENTS.md- und SKILL.md-Beispiele für Updates, Extensions, TCA, Fluid und Tests, plus MCP-Kontext, der funktioniert.", crumb:"TYPO3-KI-Agent-Skills", kw:"TYPO3 KI Agent Skills, AGENTS.md TYPO3, SKILL.md, Claude Code Skills TYPO3, TYPO3 MCP, KI Coding Agent TYPO3", how:"TYPO3-KI-Agent-Skills mit AGENTS.md und SKILL.md erstellen", faqs:skillsFaqsDe, steps:[["AGENTS.md schreiben", "Versionen, Befehle, Konventionen, Guardrails."], ["CLAUDE.md-Zeiger", "Eine Quelle der Wahrheit für alle Tools."], ["SKILL.md-Playbooks", "Upgrade, Extension, TCA/Fluid, Testing."], ["MCP verbinden", "TYPO3-MCP minimale Rechte, Workspace-Entwürfe."], ["Staging-Test", "Echte Aufgabe, Skill korrigieren."]] },
    "/lab/typo3-ai-extensions-plugins/": { de:false, date:"2027-01-01", title:"TYPO3 AI Extensions & Plugins: The Real List 2027", desc:"Real TYPO3 AI extensions and plugins in 2027: MCP, chatbot/RAG, translation, alt text and content tools with install commands, costs and cautions.", crumb:"TYPO3 AI Extensions & Plugins", kw:"TYPO3 AI extensions, TYPO3 AI plugins, TYPO3 MCP extension, TYPO3 chatbot RAG, TYPO3 DeepL translation, TYPO3 alt text AI, ai-suite TYPO3, nr-llm", how:"How to choose and install TYPO3 AI extensions safely", faqs:extFaqs, steps:[["Job first", "MCP, editorial, chatbot, translation or foundation."], ["Verify package", "Packagist/TER versions, licence, last release."], ["Staging install", "Composer, limited backend user, workspace drafts."], ["Provider keys", "Env vars, spend cap, GDPR data flow."], ["Editor review", "AI output approved before Live."]] },
    "/de/typo3-ki-extensions-plugins/": { de:true, date:"2027-01-01", title:"TYPO3-KI-Extensions & Plugins: Die echte Liste 2027", desc:"Echte TYPO3-KI-Extensions und Plugins 2027: MCP, Chatbot/RAG, Übersetzung, Alt-Text und Content-Tools mit Install-Befehlen, Kosten und Warnungen.", crumb:"TYPO3-KI-Extensions & Plugins", kw:"TYPO3 KI Extensions, TYPO3 KI Plugins, TYPO3 MCP Extension, TYPO3 Chatbot RAG, TYPO3 DeepL Übersetzung, TYPO3 Alt-Text KI, ai-suite TYPO3", how:"TYPO3-KI-Extensions sicher auswählen und installieren", faqs:extFaqsDe, steps:[["Aufgabe zuerst", "MCP, Redaktion, Chatbot, Übersetzung oder Basis."], ["Paket verifizieren", "Packagist/TER Versionen, Lizenz, letztes Release."], ["Staging-Installation", "Composer, begrenzter Benutzer, Workspace-Entwürfe."], ["Provider-Keys", "Umgebungsvariablen, Kosten-Cap, DSGVO-Datenfluss."], ["Redaktions-Review", "KI-Output vor Live freigeben."]] },
    "/lab/deepseek-harness-guide/": { de:false, date:"2027-01-01", title:"DeepSeek Harness (dsh): Setup, Cost & TYPO3 Use", desc:"DeepSeek Harness (dsh) guide: what DeepSeek AI open-source agent harness is, npx setup, API cost, MCP import, safety and TYPO3 use with skills.", crumb:"DeepSeek Harness (dsh)", kw:"DeepSeek Harness, dsh, DeepSeek agent harness, deepseek-ai deepseek-harness, Cordis plugins, DeepSeek API cost, MCP import, TYPO3 AI agent", how:"How to set up DeepSeek Harness (dsh) safely", faqs:dshFaqs, steps:[["Read SAFETY.md", "Developer preview, can run commands."], ["Start Web UI", "npx @deepseek-ai/dsh web, localhost 3080."], ["Add API key", "Env var only, deepseek-flash default, balance cap."], ["Permissions", "Workspace-write with approvals, staging folder."], ["TYPO3 context", "AGENTS.md, skills, least-privilege MCP drafts."]] },
    "/lab/tinyasr-vs-whisper-guide/": { de:false, date:"2027-01-01", title:"TinyASR vs Whisper: 35 MB Offline Speech Model Guide", desc:"TinyASR vs Whisper compared: Telegram 35 MB offline speech packs for 75 languages incl Hindi, size, speed, WER, licence, self-hosting and TYPO3 use.", crumb:"TinyASR vs Whisper", kw:"TinyASR, Telegram TinyASR, TinyASR vs Whisper, offline speech recognition, Hindi speech to text, Whisper tiny base small medium large, self-hosted ASR, TYPO3 transcription", how:"How to self-host TinyASR and compare it with Whisper", faqs:tinyFaqs, steps:[["Pick language pack", "One 30-38 MiB pack, e.g. hi-mr-ur for Hindi."], ["Build library", "cargo build --release --features c-api."], ["Convert audio", "FFmpeg mono 16 kHz PCM."], ["Benchmark own files", "TinyASR vs Whisper small, real WER and timing."], ["TYPO3 queue worker", "Transcribe uploads on CPU, editor review."]] },
    "/lab/seo-aeo-geo-complete-setup/": { de:false, date:"2027-01-01", title:"SEO/AEO/GEO Setup: Search Console, Bing, Yandex, IndexNow", desc:"Add your site to Google Search Console, Analytics, Microsoft Clarity, Bing and Yandex Webmaster and IndexNow, step by step from my own ayush404.in setup.", crumb:"SEO, AEO & GEO Complete Setup", kw:"add site to Google Search Console, Bing Webmaster Tools import, Yandex Webmaster verification, IndexNow setup, Microsoft Clarity setup, Google Analytics consent, AEO GEO setup", how:"How to add a site to Search Console, Analytics, Clarity, Bing, Yandex and IndexNow", faqs:setupFaqs, steps:[["Search Console first","Domain property via DNS TXT, submit sitemap.xml, read 16-month queries."],["Analytics and Clarity","GA4 and Clarity IDs, loaded only after consent."],["Bing and Yandex","Bing imports from Search Console; Yandex via verification meta tag."],["IndexNow","Host the key file, ping changed URLs on publish."]] },
    "/de/seo-aeo-geo-komplett-setup/": { de:true, date:"2027-01-01", title:"SEO/AEO/GEO-Setup: Search Console, Bing, Yandex, IndexNow", desc:"Website bei Google Search Console, Analytics, Microsoft Clarity, Bing und Yandex Webmaster und IndexNow anmelden, Schritt für Schritt aus meinem Setup.", crumb:"SEO, AEO & GEO Komplett-Setup", kw:"Website Google Search Console anmelden, Bing Webmaster Tools Import, Yandex Webmaster Verifizierung, IndexNow einrichten, Microsoft Clarity, Google Analytics Consent", how:"Website bei Search Console, Analytics, Clarity, Bing, Yandex und IndexNow anmelden", faqs:setupFaqsDe, steps:[["Search Console zuerst","Domain-Property per DNS-TXT, sitemap.xml einreichen, Suchanfragen lesen."],["Analytics und Clarity","GA4- und Clarity-IDs, nur nach Consent laden."],["Bing und Yandex","Bing importiert aus der Search Console; Yandex per Meta-Tag."],["IndexNow","Key-Datei hosten, geänderte URLs beim Veröffentlichen melden."]] },
    "/lab/google-search-console-regex-long-tail-hack/": { de:false, date:"2027-01-01", title:"Search Console Regex: Find Unanswered Long-Tail Questions", desc:"Use one regex on 16 months of Google Search Console data to find eight-plus-word questions your page already shows for, then add the missing answer.", crumb:"Search Console Regex Hack", kw:"Search Console regex, long tail queries regex, Google Search Console hack, 16 months queries, unanswered questions SEO, regex 8 words", how:"How to find unanswered long-tail questions in Google Search Console with regex", faqs:regexFaqs, steps:[["Set 16 months","Performance report, longest range Search Console offers."],["Apply the regex","Query custom regex filter for eight-plus-word queries."],["Check the page","Pages tab shows where Google thinks the answer belongs."],["Add the answer","Plain answer first, your own experience after, then request indexing."]] },
    "/de/google-search-console-regex-long-tail/": { de:true, date:"2027-01-01", title:"Search-Console-Regex: Unbeantwortete Long-Tail-Fragen finden", desc:"Mit einer Regex 16 Monate Search-Console-Daten nach Fragen mit acht plus Wörtern filtern, für die Ihre Seite schon erscheint, und die Antwort ergänzen.", crumb:"Search-Console-Regex", kw:"Search Console Regex, Long Tail Suchanfragen, Google Search Console Hack, 16 Monate Suchanfragen, unbeantwortete Fragen SEO", how:"Unbeantwortete Long-Tail-Fragen in der Google Search Console mit Regex finden", faqs:regexFaqsDe, steps:[["16 Monate einstellen","Leistungsbericht, längster Zeitraum der Search Console."],["Regex anwenden","Benutzerdefinierter Regex-Filter für Anfragen mit acht plus Wörtern."],["Seite prüfen","Tab Seiten zeigt, wohin die Antwort laut Google gehört."],["Antwort ergänzen","Klare Antwort zuerst, eigene Erfahrung danach, Indexierung anfordern."]] },
    "/lab/as-freelancer-theme-typo3/": { de:false, date:"2027-01-02", title:"AS Freelancer Theme: TYPO3 v14 Portfolio Theme + Demo Import", desc:"AS Freelancer Theme (as_freelancer_theme) for TYPO3 v14: demo import, 7 pages, 35 elements, dark mode, local GSAP, no CDN. Free on TER and Packagist.", crumb:"AS Freelancer Theme for TYPO3 v14", kw:"TYPO3 theme, TYPO3 freelancer theme, as_freelancer_theme, AS Freelancer Theme, TYPO3 v14 theme, TYPO3 portfolio theme, TYPO3 site set, TYPO3 demo content, Camino theme", how:"How to install the AS Freelancer Theme in TYPO3 v14", faqs:freelancerFaqs, steps:[["Install the extension","composer require as-labs/as-freelancer-theme, or download as_freelancer_theme from TER, then run vendor/bin/typo3 extension:setup."],["Check the demo import","First activation imports 7 pages with 35 content elements plus a site configuration with the as/as-freelancer-theme set assigned."],["Replace the dummy content","Edit name, role, email, socials and SEO defaults in Site Settings, then swap the placeholder pages and elements for your own."],["Test before go-live","Check the Sites module for duplicate site configurations and test MySQL/MariaDB, the German frontend and the contact form on staging."]] },
    "/de/as-freelancer-theme-typo3/": { de:true, date:"2027-01-02", title:"AS Freelancer Theme: TYPO3-v14-Portfolio-Theme + Demo-Import", desc:"AS Freelancer Theme (as_freelancer_theme) für TYPO3 v14: Demo-Import im Camino-Stil, 7 Seiten, 35 Elemente, Dark Mode, lokales GSAP, kein CDN. Gratis im TER.", crumb:"AS Freelancer Theme für TYPO3 v14", kw:"TYPO3 Theme, TYPO3 Freelancer Theme, as_freelancer_theme, AS Freelancer Theme, TYPO3 v14 Theme, TYPO3 Portfolio Theme, TYPO3 Site-Set, TYPO3 Demo-Inhalte, Camino Theme", how:"AS Freelancer Theme in TYPO3 v14 installieren", faqs:freelancerFaqsDe, steps:[["Extension installieren","composer require as-labs/as-freelancer-theme oder as_freelancer_theme aus dem TER laden, dann vendor/bin/typo3 extension:setup ausführen."],["Demo-Import prüfen","Die erste Aktivierung importiert 7 Seiten mit 35 Inhaltselementen plus eine Site-Konfiguration mit zugewiesenem Set as/as-freelancer-theme."],["Dummy-Inhalte ersetzen","Name, Rolle, E-Mail, Socials und SEO-Standards in den Site Settings ändern, dann Platzhalter-Seiten und -Elemente durch eigene ersetzen."],["Vor Go-live testen","Sites-Modul auf doppelte Site-Konfigurationen prüfen und MySQL/MariaDB, deutsches Frontend und Kontaktformular auf Staging testen."]] },
    "/lab/bing-webmaster-tools-ai-visibility/": { de:false, date:"2027-01-02", title:"Bing Webmaster Tools Setup: AI Citations & IndexNow", desc:"Set up Bing Webmaster Tools: import from Google Search Console, fix Recommendations, turn on IndexNow and read the AI Performance citation report.", crumb:"Bing Webmaster Tools & AI Visibility", kw:"Bing Webmaster Tools setup, import Google Search Console to Bing, Bing Recommendations, IndexNow setup, Bing AI Performance report, AI citations, ChatGPT search Bing, OAI-SearchBot, Bingbot", how:"How to set up Bing Webmaster Tools for AI search visibility", faqs:bingFaqs, steps:[["Import from Search Console","Sign in at bing.com/webmasters, import the verified site, sitemaps come with it, data in about 48 hours."],["Fix Recommendations","Long titles, missing meta descriptions, H1 problems and missing alt text, in severity order."],["Turn on IndexNow","Host the key file at the root and ping changed URLs on publish; 200 means received, not indexed."],["Read AI Performance","Citations in Copilot and Bing AI summaries per page, grounding queries; citations, not clicks."]] },
    "/de/bing-webmaster-tools-ki-sichtbarkeit/": { de:true, date:"2027-01-02", title:"Bing Webmaster Tools einrichten: KI-Zitierungen, IndexNow", desc:"Bing Webmaster Tools einrichten: Import aus der Google Search Console, Empfehlungen beheben, IndexNow aktivieren und AI-Performance-Bericht lesen.", crumb:"Bing Webmaster Tools & KI-Sichtbarkeit", kw:"Bing Webmaster Tools einrichten, Google Search Console Bing Import, Bing Empfehlungen, IndexNow einrichten, Bing AI Performance Bericht, KI Zitierungen, ChatGPT Suche Bing, OAI-SearchBot, Bingbot", how:"Bing Webmaster Tools für KI-Sichtbarkeit einrichten", faqs:bingFaqsDe, steps:[["Aus Search Console importieren","Bei bing.com/webmasters anmelden, verifizierte Website importieren, Sitemaps kommen mit, Daten in etwa 48 Stunden."],["Empfehlungen beheben","Lange Titel, fehlende Meta-Descriptions, H1-Probleme und fehlende Alt-Texte nach Schweregrad."],["IndexNow einschalten","Key-Datei im Root ablegen und geänderte URLs beim Veröffentlichen melden; 200 heißt angekommen, nicht indexiert."],["AI Performance lesen","Zitierungen in Copilot und Bing-KI-Zusammenfassungen pro Seite, Grounding Queries; Zitierungen, keine Klicks."]] },
  }[path];
  const isWorkHub = path === "/work/";
  const isLabHub = path === "/lab/";
  const isHire = path === "/hire-typo3-developer/";
  const isDeHome = path === "/de/";
  const isDeHire = path === "/de/typo3-entwickler/";
  const isPrivacy = path === "/privacy/";
  const isDatenschutz = path === "/de/datenschutz/";
  const isImpressum = path === "/impressum/";
  const isGerman = path.startsWith("/de/") || path === "/impressum/";
  const title = series ? series.title : project
    ? `${project.title} — Ayush Singh`
    : isWorkHub
      ? "Selected Work — Ayush Singh, Web Platform Engineer"
      : isLabHub
        ? "Lab & Guides — Ayush Singh, Web Platform Engineer"
        : isMascot
          ? "Animated Mascot in 20 Minutes — Ayush Singh Lab"
      : isCrmGuide
        ? "TYPO3 CRM, ERP & DAM Integration Guide + Example"
      : isCrmGuideDe
        ? "TYPO3 CRM-, ERP- & DAM-Schnittstelle: Anleitung"
      : isUpgradeGuide
        ? "TYPO3 Upgrade Guide: v11/v12 to v13/v14"
      : isUpgradeGuideDe
        ? "TYPO3 Update: Migration von v11/v12 auf v14"
      : isAntigravityGuide
        ? "Free LLM Models in Antigravity: Complete Setup Guide"
      : isEmailGuide
        ? "Free Custom Domain Email with Cloudflare & Gmail ($0/mo)"
        : isHire
          ? "Hire a TYPO3 Developer — Ayush Singh, PHP Developer India"
          : isDeHome
          ? "Ayush Singh — TYPO3- & PHP-Entwickler aus Indien"
          : isDeHire
            ? "TYPO3-Freelancer beauftragen — Ayush Singh, PHP-Entwickler"
            : isPrivacy
              ? "Privacy Policy | ayush404.in — Ayush Singh"
              : isDatenschutz
                ? "Datenschutzerklärung — Ayush Singh"
                : isImpressum
                  ? "Impressum | Ayush Singh, TYPO3-Entwickler"
                  : path === "/404.html"
          ? "Page not found — Ayush404"
          : "Ayush Singh — TYPO3 & PHP Developer in India";
  const description = series ? series.desc :
    project?.seoDescription ||
    project?.description ||
    (isWorkHub
      ? "Selected engineering case studies by Ayush Singh: TYPO3 platforms, Nuxt frontends, AI/RAG tools, CRM systems and an end-to-end Next.js practitioner platform."
      : isLabHub
        ? "Hands-on lab guides by Ayush Singh: TYPO3 CRM integration, animated mascot, free custom-domain email, and free LLM models in Google Antigravity, step by step."
        : isHire
          ? "Hire Ayush Singh, TYPO3 freelancer & PHP developer in India. TYPO3 v11-v14 extensions, migrations, CRM integration, remote for Germany/Europe."
        : isMascot
      ? "Step-by-step guide to building interactive, procedural SVG animated mascots for web platforms with Cloudflare Workers AI companion integration."
      : isCrmGuide
        ? "TYPO3 CRM, ERP, DAM & SAP integration step by step: cloneable example extension, queue-and-retry sync, webhooks, field mapping and GDPR notes."
      : isCrmGuideDe
        ? "TYPO3-Schnittstelle zu CRM, ERP, DAM & SAP Schritt für Schritt: klonbare Beispiel-Extension, Warteschlange, Webhooks, Feld-Mapping und DSGVO-Hinweise."
      : isUpgradeGuide
        ? "TYPO3 upgrade v11/v12 to v13/v14 LTS step by step: PHP requirements, Composer update, upgrade wizards, extension audit, testing and go-live checklist."
      : isUpgradeGuideDe
        ? "TYPO3 Update von v11/v12 auf v13/v14 LTS: PHP-Anforderungen, Composer-Update, Upgrade-Wizards, Extension-Audit, Tests und Go-live-Checkliste."
      : isAntigravityGuide
        ? "Add free LLM models to Google Antigravity step by step: Gemini API key route plus FreeLLMAPI + agy-byom setup with copy-paste commands and free-tier limits."
      : isEmailGuide
        ? "Free custom domain email with Cloudflare & Gmail: routing vs hosting, Zoho alternative, DNS, SPF, DMARC and Send mail as setup, all for $0/mo total."
        : isDeHome
          ? "Ayush Singh, TYPO3- & PHP-Entwickler in Indien, remote für Deutschland und Europa: TYPO3 v11–v14, Extensions, Migrationen, CRM-Schnittstellen."
          : isDeHire
            ? "TYPO3-Freelancer Ayush Singh: TYPO3 v11–v14 Extensions, Upgrades, CRM-Schnittstellen, PHP-Entwicklung aus Indien, remote für Deutschland/Europa."
            : isPrivacy
              ? "Privacy policy for ayush404.in: consent-based Google Analytics and Microsoft Clarity, essential local storage, self-hosted fonts, hosting and your rights."
              : isDatenschutz
                ? "Datenschutzerklärung für ayush404.in: Google Analytics und Microsoft Clarity nur mit Einwilligung, notwendige Speicherung, eigene Schriften, Ihre Rechte."
                : isImpressum
                  ? "Impressum von Ayush Singh, TYPO3- und PHP-Entwickler in Bhavnagar, Gujarat, Indien — Kontakt, Verantwortlichkeit und Angaben zum Portfolio ayush404.in."
                  : "Ayush Singh, TYPO3 & PHP developer in Bhavnagar, India, remote for Germany and Europe: TYPO3 v11-v14, Vue/Nuxt, SEO, AEO, GEO, AI automation.");
  // SEO length guard (reel SEO checklists): fail the build rather than
  // ship a truncated title/meta. Titles <=60, descriptions 140-160 chars.
  if (path !== "/404.html" && (title.length > 60 || description.length < 140 || description.length > 160))
    throw new Error(
      `SEO length guard: ${path} title=${title.length} (max 60), description=${description.length} (140-160): "${title}"`,
    );
  const graph = [
    person,
    {
      "@type": "WebSite",
      "@id": `${identity.url}/#website`,
      url: identity.url,
      name: "AYUSH404 — Ayush Singh",
      publisher: { "@id": person["@id"] },
    },
  ];
  if (path !== "/404.html")
    graph.push({
      "@type": "WebPage",
      "@id": identity.url + path + "#webpage",
      url: identity.url + path,
      name: title,
      description,
      isPartOf: { "@id": identity.url + "/#website" },
      about: { "@id": person["@id"] },
    });
  if (project)
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: identity.url + "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Work",
          item: identity.url + "/work/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: identity.url + path,
        },
      ],
    });
  if (isWorkHub || isLabHub)
    graph.push({
      "@type": "CollectionPage",
      "@id": identity.url + path + "#collection",
      url: identity.url + path,
      name: title,
      description,
      isPartOf: { "@id": identity.url + "/#website" },
      about: { "@id": person["@id"] },
    });
  if (isWorkHub)
    graph.push({
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: `${identity.url}/work/${p.slug}/`,
      })),
    });
  if (isLabHub)
    graph.push({
      "@type": "ItemList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Animated Mascot Guide", url: identity.url + "/lab/mascot/" },
        { "@type": "ListItem", position: 2, name: "Free Custom Domain Email Guide", url: identity.url + "/lab/custom-domain-email/" },
        { "@type": "ListItem", position: 3, name: "Free LLM Models in Antigravity: Complete Setup Guide", url: identity.url + "/lab/antigravity-free-llm-models/" },
        { "@type": "ListItem", position: 4, name: "TYPO3 CRM Integration Guide", url: identity.url + "/lab/typo3-crm-integration/" },
        { "@type": "ListItem", position: 5, name: "TYPO3-CRM-Schnittstelle Anleitung", url: identity.url + "/de/typo3-crm-schnittstelle/" },
        { "@type": "ListItem", position: 6, name: "TYPO3 Performance and Core Web Vitals Guide", url: identity.url + "/lab/typo3-performance-core-web-vitals/" },
        { "@type": "ListItem", position: 7, name: "TYPO3 Security Hardening Checklist for 2027", url: identity.url + "/lab/typo3-security-hardening-checklist/" },
        { "@type": "ListItem", position: 8, name: "TYPO3 Forms Spam Protection and GDPR", url: identity.url + "/lab/typo3-forms-spam-protection-gdpr/" },
        { "@type": "ListItem", position: 9, name: "TYPO3 Multilingual and hreflang Guide", url: identity.url + "/lab/typo3-multilingual-hreflang-guide/" },
        { "@type": "ListItem", position: 10, name: "TYPO3 MCP Server Guide", url: identity.url + "/lab/typo3-mcp-server/" },
        { "@type": "ListItem", position: 11, name: "TYPO3 AI Chatbot with RAG and Citations Guide", url: identity.url + "/lab/typo3-ai-chatbot-rag-citations/" },
        { "@type": "ListItem", position: 12, name: "TYPO3 llms.txt Guide", url: identity.url + "/lab/typo3-llms-txt-guide/" },
        { "@type": "ListItem", position: 13, name: "TYPO3 Content Blocks Guide", url: identity.url + "/lab/typo3-content-blocks-guide/" },
        { "@type": "ListItem", position: 14, name: "Headless TYPO3 with Nuxt/Vue Guide", url: identity.url + "/lab/headless-typo3-nuxt-vue/" },
        { "@type": "ListItem", position: 15, name: "PHP AI Agents in Production Guide", url: identity.url + "/lab/php-ai-agents-in-production/" },
        { "@type": "ListItem", position: 16, name: "Automate TYPO3 Extension Testing Guide", url: identity.url + "/lab/typo3-extension-testing-automation/" },
        { "@type": "ListItem", position: 17, name: "TYPO3-Extension-Tests automatisieren Anleitung", url: identity.url + "/de/typo3-extension-tests-automatisieren/" },
        { "@type": "ListItem", position: 18, name: "TYPO3 Accessibility & BFSG Guide", url: identity.url + "/lab/typo3-accessibility-bfsg-guide/" },
        { "@type": "ListItem", position: 19, name: "TYPO3 Barrierefreiheit & BFSG Anleitung", url: identity.url + "/de/typo3-barrierefreiheit-bfsg/" },
        { "@type": "ListItem", position: 20, name: "Antigravity Limit Over? Free LLM API Alternatives", url: identity.url + "/lab/antigravity-limit-free-llm-alternatives/" },
        { "@type": "ListItem", position: 21, name: "TYPO3 AI Agent Skills: AGENTS.md & SKILL.md Guide", url: identity.url + "/lab/typo3-ai-agent-skills/" },
        { "@type": "ListItem", position: 22, name: "TYPO3-KI-Agent-Skills: AGENTS.md & SKILL.md", url: identity.url + "/de/typo3-ki-agent-skills/" },
        { "@type": "ListItem", position: 23, name: "TYPO3 AI Extensions & Plugins: The Real List 2027", url: identity.url + "/lab/typo3-ai-extensions-plugins/" },
        { "@type": "ListItem", position: 24, name: "TYPO3-KI-Extensions & Plugins: Die echte Liste 2027", url: identity.url + "/de/typo3-ki-extensions-plugins/" },
        { "@type": "ListItem", position: 25, name: "DeepSeek Harness (dsh): Setup, Cost & TYPO3 Use", url: identity.url + "/lab/deepseek-harness-guide/" },
        { "@type": "ListItem", position: 26, name: "TinyASR vs Whisper: 35 MB Offline Speech Model Guide", url: identity.url + "/lab/tinyasr-vs-whisper-guide/" },
        { "@type": "ListItem", position: 27, name: "SEO, AEO & GEO Complete Setup Guide", url: identity.url + "/lab/seo-aeo-geo-complete-setup/" },
        { "@type": "ListItem", position: 28, name: "SEO, AEO & GEO Komplett-Setup Anleitung", url: identity.url + "/de/seo-aeo-geo-komplett-setup/" },
        { "@type": "ListItem", position: 29, name: "Search Console Regex Long-Tail Hack", url: identity.url + "/lab/google-search-console-regex-long-tail-hack/" },
        { "@type": "ListItem", position: 30, name: "Search-Console-Regex Long-Tail Anleitung", url: identity.url + "/de/google-search-console-regex-long-tail/" },
        { "@type": "ListItem", position: 31, name: "AS Freelancer Theme for TYPO3 v14", url: identity.url + "/lab/as-freelancer-theme-typo3/" },
        { "@type": "ListItem", position: 32, name: "AS Freelancer Theme für TYPO3 v14 Anleitung", url: identity.url + "/de/as-freelancer-theme-typo3/" },
        { "@type": "ListItem", position: 33, name: "Bing Webmaster Tools and AI Visibility Guide", url: identity.url + "/lab/bing-webmaster-tools-ai-visibility/" },
        { "@type": "ListItem", position: 34, name: "Bing Webmaster Tools und KI-Sichtbarkeit Anleitung", url: identity.url + "/de/bing-webmaster-tools-ki-sichtbarkeit/" },
      ],
    });
  if (project)
    graph.push({
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      url: identity.url + path,
      author: { "@id": person["@id"] },
      keywords: project.technologies.join(", "),
    });
  else if (path === "/") {
    graph.push(
      ...projects.map((p) => ({
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        url: `${identity.url}/work/${p.slug}/`,
        author: { "@id": person["@id"] },
      })),
    );
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  } else if (isMascot) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: identity.url + "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Lab",
          item: identity.url + "/lab/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Animated Mascot Guide",
          item: identity.url + path,
        },
      ],
    });
    graph.push({
      "@type": "TechArticle",
      headline: title,
      description,
      url: identity.url + path,
      author: { "@id": person["@id"] },
      datePublished: "2026-10-10", dateModified: "2026-10-10",
      proficiencyLevel: "Beginner",
      dependencies: "React, SVG",
      keywords: "Animated Mascot, Procedural SVG, React Animation, Character Design",
    });
    graph.push({
      "@type": "HowTo",
      name: "Make Your Own Animated Mascot in 20 Minutes",
      description,
      totalTime: "PT20M",
      tool: [
        {
          "@type": "HowToTool",
          name: "Avatar Lab Studio",
        },
      ],
      supply: [
        {
          "@type": "HowToSupply",
          name: "React",
        },
        {
          "@type": "HowToSupply",
          name: "SVG",
        },
      ],
      step: [
        {
          "@type": "HowToStep",
          name: "Step 1: Choose Starter Shape",
          text: "Select a starter body shape such as Strobi (round ball), Freddy (block with ears), Citrus (drop), Nova (bean), or Grok bot in the Avatar Lab Studio canvas.",
          url: `${identity.url}${path}#step-1`,
        },
        {
          "@type": "HowToStep",
          name: "Step 2: Customize Eyes & Geometry",
          text: "Configure body colors, eye shapes, width, height, spacing, and tilt to give the mascot unique facial expressions and personality.",
          url: `${identity.url}${path}#step-2`,
        },
        {
          "@type": "HowToStep",
          name: "Step 3: Export SVG or JSON Definition",
          text: "Export the designed character definition as clean, lightweight SVG markup or an avatar JSON definition bundle.",
          url: `${identity.url}${path}#step-3`,
        },
        {
          "@type": "HowToStep",
          name: "Step 4: Integrate in React with Animation States",
          text: "Mount the procedural mascot component in React and bind interaction states, blinking intervals, and mood reaction controller hooks.",
          url: `${identity.url}${path}#step-4`,
        },
        {
          "@type": "HowToStep",
          name: "Step 5: Connect Free Cloudflare Workers AI Companion with Rate Limiting",
          text: "Connect your mascot to Cloudflare Workers AI (@cf/meta/llama-3.1-8b-instruct) with dual-layer IP rate limiting, mood synchronization (thinking, excited, happy), and streaming SSE.",
          url: `${identity.url}${path}#step-5`,
        },
      ],
    });
  } else if (isEmailGuide) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: identity.url + "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Lab",
          item: identity.url + "/lab/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Free Custom Domain Email Guide",
          item: identity.url + path,
        },
      ],
    });
    graph.push({
      "@type": "TechArticle",
      headline: title,
      description,
      url: identity.url + path,
      author: { "@id": person["@id"] },
      datePublished: "2026-12-26", dateModified: "2026-12-26",
      proficiencyLevel: "Beginner",
      dependencies: "Cloudflare Email Routing, Gmail, DNS, SPF, DKIM, DMARC",
      keywords: "Cloudflare Email Routing, Free Custom Domain Email, Gmail SMTP, Professional Email, SPF DMARC",
    });
    graph.push({
      "@type": "HowTo",
      name: "How to Get Free Custom Domain Email with Cloudflare & Gmail",
      description,
      totalTime: "PT10M",
      tool: [
        {
          "@type": "HowToTool",
          name: "Cloudflare Dashboard",
        },
        {
          "@type": "HowToTool",
          name: "Google Account & Gmail",
        },
      ],
      supply: [
        {
          "@type": "HowToSupply",
          name: "Custom Domain",
        },
        {
          "@type": "HowToSupply",
          name: "Free Personal Gmail Account",
        },
      ],
      step: [
        {
          "@type": "HowToStep",
          name: "Step 1: Enable Cloudflare Email Routing & Apply DNS Records",
          text: "Open Cloudflare Dashboard -> Email -> Email Routing, auto-apply the 3 MX records (route1/2/3.mx.cloudflare.net) and SPF TXT record.",
          url: `${identity.url}${path}#step-1`,
        },
        {
          "@type": "HowToStep",
          name: "Step 2: Configure Custom Address & Verify Gmail Destination",
          text: "Create custom addresses (e.g. hello@yourdomain.com) and forward them to your personal Gmail inbox after clicking the verification email.",
          url: `${identity.url}${path}#step-2`,
        },
        {
          "@type": "HowToStep",
          name: "Step 3: Generate Google 16-Character App Password",
          text: "In Google Account Security (with 2-Step Verification enabled), generate a dedicated 16-character App Password for SMTP authentication.",
          url: `${identity.url}${path}#step-3`,
        },
        {
          "@type": "HowToStep",
          name: "Step 4: Configure Gmail 'Send Mail As' via SMTP",
          text: "In Gmail Settings -> Accounts and Import, add your custom domain email with host smtp.gmail.com, port 587 (TLS), and your App Password for free two-way sending.",
          url: `${identity.url}${path}#step-4`,
        },
        {
          "@type": "HowToStep",
          name: "Step 5: Enforce Combined SPF & DMARC DNS Records",
          text: "Publish combined SPF TXT record allowing both Cloudflare routing and Google SMTP, plus a DMARC policy record for 10/10 inbox deliverability.",
          url: `${identity.url}${path}#step-5`,
        },
      ],
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Cloudflare offer free email hosting?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cloudflare does not offer traditional mailbox hosting, but it provides Cloudflare Email Routing for free. It receives emails at your custom domain and forwards them to your existing Gmail inbox.",
          },
        },
        {
          "@type": "Question",
          name: "How can I send email from a custom domain with Gmail for free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Enable 2-Step Verification on your Google account, generate a 16-character App Password, and add your custom domain address in Gmail Settings -> Accounts and Import -> Send mail as using smtp.gmail.com on port 587.",
          },
        },
        {
          "@type": "Question",
          name: "Will my personal Gmail address leak?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "When sending via Google SMTP with App Passwords, the From: header displays your custom domain (e.g. hello@yourdomain.com), so recipients see your professional domain address.",
          },
        },
        {
          "@type": "Question",
          name: "Can I have multiple custom email aliases?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can configure unlimited aliases in Cloudflare Email Routing (such as contact@, billing@, or jobs@) or enable a Catch-all rule to route all incoming mail to your Gmail.",
          },
        },
      ],
    });
  }
  else if (isAntigravityGuide) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: identity.url + "/" },
        { "@type": "ListItem", position: 2, name: "Lab", item: identity.url + "/lab/" },
        { "@type": "ListItem", position: 3, name: "Free LLM Models in Antigravity", item: identity.url + path },
      ],
    });
    graph.push({
      "@type": "TechArticle",
      headline: title,
      description,
      url: identity.url + path,
      author: { "@id": person["@id"] },
      datePublished: "2026-12-28",
      dateModified: "2027-01-01",
      proficiencyLevel: "Intermediate",
      dependencies: "Google Antigravity, Google AI Studio, FreeLLMAPI, agy-byom, Node.js 18+",
      keywords: "Google Antigravity, free LLM API, FreeLLMAPI, agy-byom, BYOK, Gemini API key, OpenRouter free models, model picker",
    });
    graph.push({
      "@type": "HowTo",
      name: "How to add free LLM models to Google Antigravity",
      description,
      totalTime: "PT20M",
      tool: [
        { "@type": "HowToTool", name: "Google Antigravity desktop app" },
        { "@type": "HowToTool", name: "FreeLLMAPI" },
        { "@type": "HowToTool", name: "agy-byom" },
      ],
      supply: [
        { "@type": "HowToSupply", name: "Free provider API keys (Google AI Studio, Groq, OpenRouter)" },
        { "@type": "HowToSupply", name: "Node.js 18+" },
      ],
      step: [
        { "@type": "HowToStep", name: "Step 1: Official route - add your Gemini API key", text: "Create a Gemini API key in Google AI Studio, sign in to the desktop Antigravity App with a personal Google Account, open Settings > Models > API Keys, paste the key, press Enter and relaunch.", url: `${identity.url}${path}#step-1` },
        { "@type": "HowToStep", name: "Step 2: Install FreeLLMAPI and add provider keys", text: "Install FreeLLMAPI from its official release, add two or three free provider keys on the Keys page, wait for health checks, and copy the unified API key.", url: `${identity.url}${path}#step-2` },
        { "@type": "HowToStep", name: "Step 3: Verify the local endpoint", text: "Call GET http://127.0.0.1:31415/v1/models with the unified key as a Bearer token (desktop app) or http://localhost:3001/v1/models for Docker, and confirm a JSON model list returns.", url: `${identity.url}${path}#step-3` },
        { "@type": "HowToStep", name: "Step 4: Install agy-byom", text: "Run npx -y agy-byom@latest install, then agy-byom doctor and agy-byom verify to confirm the local gateway on 127.0.0.1:24180 is healthy.", url: `${identity.url}${path}#step-4` },
        { "@type": "HowToStep", name: "Step 5: Connect FreeLLMAPI in BYOM Studio", text: "In BYOM Studio Connect, add a custom OpenAI-compatible provider with base URL http://127.0.0.1:31415/v1 and the unified key, fetch models, test tool calling, then Save & Apply.", url: `${identity.url}${path}#step-5` },
        { "@type": "HowToStep", name: "Step 6: Restart Antigravity and pick a byom model", text: "Quit Antigravity completely, reopen it, choose a byom/... model in the picker, and run a small test task. Free models remain limited by each provider's free-tier quotas.", url: `${identity.url}${path}#step-6` },
      ],
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "Can I add Qwen, Llama or Nemotron to Antigravity?", acceptedAnswer: { "@type": "Answer", text: "Yes, with the agy-byom gateway: free models from your providers appear directly in Antigravity's model picker. For Gemini only, use Antigravity's built-in API key setting." } },
        { "@type": "Question", name: "How much free usage do I get?", acceptedAnswer: { "@type": "Answer", text: "It depends on the providers you add. Each free tier has per-minute and per-day limits, and FreeLLMAPI fallback routing spreads requests across them." } },
        { "@type": "Question", name: "Can I switch back to Antigravity's built-in models?", acceptedAnswer: { "@type": "Answer", text: "Anytime. Pick a built-in model, delete your Gemini API key in Settings to return to plan quota, or run agy-byom uninstall to remove the gateway." } },
        { "@type": "Question", name: "Why does the free model only chat and not edit files?", acceptedAnswer: { "@type": "Answer", text: "Antigravity's agent needs reliable tool calling. Some free models lack it or implement it poorly. Pick a tool-capable model and run BYOM Studio's Test tools." } },
      ],
    });
  }

  if (isCrmGuide || isCrmGuideDe) {
    const de = isCrmGuideDe;
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: de ? "Start" : "Home", item: identity.url + (de ? "/de/" : "/") },
        { "@type": "ListItem", position: 2, name: "Lab", item: identity.url + "/lab/" },
        { "@type": "ListItem", position: 3, name: de ? "TYPO3-CRM-Schnittstelle" : "TYPO3 CRM Integration", item: identity.url + path },
      ],
    });
    graph.push({
      "@type": "TechArticle",
      headline: title, description, url: identity.url + path,
      author: { "@id": person["@id"] },
      datePublished: "2026-12-30", dateModified: "2026-12-30",
      inLanguage: de ? "de" : "en",
      proficiencyLevel: "Intermediate",
      dependencies: "TYPO3 v11-v14, PHP, Composer, CRM REST API",
      keywords: de ? "TYPO3 CRM Schnittstelle, TYPO3 CRM Integration, TYPO3 ERP DAM Schnittstelle, HubSpot, Salesforce, Webhooks, Scheduler, DSGVO" : "TYPO3 CRM integration, TYPO3 CRM, TYPO3 integration CRM ERP DAM, HubSpot, Salesforce, webhooks, scheduler, GDPR",
    });
    graph.push({
      "@type": "HowTo",
      name: de ? "TYPO3 mit einem CRM verbinden" : "How to integrate TYPO3 with a CRM",
      description, totalTime: "PT45M", inLanguage: de ? "de" : "en",
      tool: [
        { "@type": "HowToTool", name: "TYPO3 v11-v14" },
        { "@type": "HowToTool", name: "Composer" },
        { "@type": "HowToTool", name: "Example extension: github.com/70ayush-dev/typo3-crm-integration" },
      ],
      supply: [{ "@type": "HowToSupply", name: de ? "CRM-API-Key" : "CRM API key" }],
      step: (de ? [
        ["CRM-API-Key erstellen", "Private App oder API-Token mit kleinstem Scope im CRM erstellen."],
        ["Extension installieren", "git clone https://github.com/70ayush-dev/typo3-crm-integration.git, per Composer requiren und aktivieren."],
        ["Umgebungsvariablen setzen", "CRM_API_BASE_URL, CRM_API_KEY und CRM_WEBHOOK_SECRET in der Serverumgebung setzen."],
        ["Felder mappen", "Lead-Mapper an die Property-Namen des CRM anpassen."],
        ["Scheduler-Task aktivieren", "Wiederholungs-Task im TYPO3-Scheduler alle fünf Minuten laufen lassen."],
        ["Ende-zu-Ende testen", "Test-Lead senden, Eingang im CRM prüfen, Fehlerfall und Webhook-Signatur testen."],
      ] : [
        ["Create the CRM API key", "Create a private app or API token with the smallest scope in your CRM."],
        ["Install the extension", "git clone https://github.com/70ayush-dev/typo3-crm-integration.git, require it with Composer and activate it."],
        ["Configure environment variables", "Set CRM_API_BASE_URL, CRM_API_KEY and CRM_WEBHOOK_SECRET in the server environment."],
        ["Map your fields", "Adapt the lead mapper to your CRM property names."],
        ["Enable the scheduler task", "Run the retry task in the TYPO3 Scheduler every five minutes."],
        ["Test end to end", "Send a test lead, confirm CRM arrival, test failure retry and webhook signature."],
      ]).map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text, url: `${identity.url}${path}#manual` })),
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: (de ? crmFaqsDe : crmFaqs).map(([q, a]) => ({
        "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  if (isUpgradeGuide || isUpgradeGuideDe) {
    const de = isUpgradeGuideDe;
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: de ? "Start" : "Home", item: identity.url + (de ? "/de/" : "/") },
        { "@type": "ListItem", position: 2, name: "Lab", item: identity.url + "/lab/" },
        { "@type": "ListItem", position: 3, name: de ? "TYPO3 Update & Migration" : "TYPO3 Upgrade & Migration", item: identity.url + path },
      ],
    });
    graph.push({
      "@type": "TechArticle",
      headline: title, description, url: identity.url + path,
      author: { "@id": person["@id"] },
      datePublished: "2026-12-30", dateModified: "2026-12-30",
      inLanguage: de ? "de" : "en",
      proficiencyLevel: "Intermediate",
      dependencies: "TYPO3 v11-v14, PHP 8.2-8.5, Composer",
      keywords: de ? "TYPO3 Update, TYPO3 Migration, TYPO3 Upgrade v11 v12 v13 v14, PHP, Composer, Upgrade Wizard" : "TYPO3 upgrade, TYPO3 migration, TYPO3 v11 v12 to v13 v14, PHP, Composer, upgrade wizards",
    });
    graph.push({
      "@type": "HowTo",
      name: de ? "TYPO3 von v11/v12 auf v13/v14 upgraden" : "How to upgrade TYPO3 from v11/v12 to v13/v14",
      description, inLanguage: de ? "de" : "en",
      tool: [
        { "@type": "HowToTool", name: "TYPO3 v11-v14" },
        { "@type": "HowToTool", name: "Composer" },
        { "@type": "HowToTool", name: "Staging environment" },
      ],
      supply: [{ "@type": "HowToSupply", name: de ? "Datenbank- und Datei-Backup" : "Database and file backup" }],
      step: (de ? [
        ["Backup und Staging", "Vollständiges Backup ziehen und das Update auf einer Staging-Kopie proben."],
        ["Extension-Audit", "Prüfen, welche Extensions die Zielversion unterstützen, z. B. mit composer why-not."],
        ["PHP zuerst aktualisieren", "PHP auf 8.2 oder 8.3 anheben, die Überlappung von alter und neuer TYPO3-Version."],
        ["TYPO3 per Composer updaten", "typo3/cms-*-Constraints auf das Ziel-LTS anheben und composer update ausführen."],
        ["Wizards und Schema", "vendor/bin/typo3 upgrade:run und database:updateschema ausführen, Caches leeren."],
        ["Testen und Go-live", "Frontend, Backend, Formulare und Scheduler testen, dann geprobte Schritte deployen."],
      ] : [
        ["Back up and stage", "Take a full backup and rehearse the upgrade on a staging copy."],
        ["Audit extensions", "Check which extensions support the target version, e.g. with composer why-not."],
        ["Update PHP first", "Move PHP to 8.2 or 8.3, the overlap between old and new TYPO3 versions."],
        ["Update TYPO3 with Composer", "Raise typo3/cms-* constraints to the target LTS and run composer update."],
        ["Wizards and schema", "Run vendor/bin/typo3 upgrade:run and database:updateschema, clear caches."],
        ["Test and go live", "Test frontend, backend, forms and scheduler, then deploy the rehearsed steps."],
      ]).map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text, url: `${identity.url}${path}#manual` })),
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: (de ? upgradeFaqsDe : upgradeFaqs).map(([q, a]) => ({
        "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  if (series) {
    graph.push({ "@type":"BreadcrumbList", itemListElement:[
      { "@type":"ListItem", position:1, name: series.de ? "Start" : "Home", item: identity.url + (series.de ? "/de/" : "/") },
      { "@type":"ListItem", position:2, name:"Lab", item: identity.url + "/lab/" },
      { "@type":"ListItem", position:3, name: series.crumb, item: identity.url + path } ] });
    graph.push({ "@type":"TechArticle", headline:title, description, url:identity.url+path, author:{ "@id":person["@id"] }, datePublished: series.date ?? "2026-12-30", dateModified: series.date ?? "2026-12-30", inLanguage: series.de ? "de" : "en", proficiencyLevel:"Intermediate", dependencies:"TYPO3 v11-v14, PHP, Composer", keywords: series.kw });
    graph.push({ "@type":"HowTo", name: series.how, description, inLanguage: series.de ? "de" : "en",
      tool:[{ "@type":"HowToTool", name:"TYPO3 v11-v14" },{ "@type":"HowToTool", name:"Composer" }],
      step: series.steps.map(([name,text],i)=>({ "@type":"HowToStep", position:i+1, name, text, url:`${identity.url}${path}#ai-prompt` })) });
    graph.push({ "@type":"FAQPage", mainEntity: series.faqs.map(([q,a])=>({ "@type":"Question", name:q, acceptedAnswer:{ "@type":"Answer", text:a } })) });
  }
  if (isHire || isDeHire) {
    graph.push(
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: identity.url + "/" },
          { "@type": "ListItem", position: 2, name: isDeHire ? "TYPO3-Freelancer beauftragen" : "Hire a TYPO3 Developer", item: identity.url + path },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": identity.url + path + "#service",
        name: "Ayush Singh — TYPO3 & PHP Development",
        url: identity.url + path,
        email: identity.email,
        provider: { "@id": person["@id"] },
        areaServed: ["Bhavnagar", "Gujarat", "India", "Germany", "Europe", "Remote"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bhavnagar",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        knowsAbout: ["TYPO3", "PHP", "TYPO3 extensions", "TYPO3 migration", "TYPO3 CRM integration", "RAG", "Technical SEO", "AEO", "GEO"],
        makesOffer: [
          "TYPO3 extension development",
          "TYPO3 upgrades and migrations",
          "TYPO3 CRM and system integrations",
          "PHP development",
          "AI/RAG automation",
          "Technical SEO, AEO and GEO",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
      {
        "@type": "FAQPage",
        mainEntity: (isDeHire ? hireFaqsDe : hireFaqs).map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    );
  }
  const ogImage = project?.image
    ? identity.url + project.image
    : identity.url + "/og-image.png";
  const ogImageMeta = project?.image
    ? ""
    : `<meta property="og:image:width" content="1200" />\n<meta property="og:image:height" content="630" />\n<meta property="og:image:type" content="image/png" />\n`;
  const alternates = {
    "/": [["en", "/"], ["de", "/de/"], ["x-default", "/"]],
    "/de/": [["en", "/"], ["de", "/de/"], ["x-default", "/"]],
    "/hire-typo3-developer/": [["en", "/hire-typo3-developer/"], ["de", "/de/typo3-entwickler/"], ["x-default", "/hire-typo3-developer/"]],
    "/de/typo3-entwickler/": [["en", "/hire-typo3-developer/"], ["de", "/de/typo3-entwickler/"], ["x-default", "/hire-typo3-developer/"]],
    "/lab/typo3-crm-integration/": [["en", "/lab/typo3-crm-integration/"], ["de", "/de/typo3-crm-schnittstelle/"], ["x-default", "/lab/typo3-crm-integration/"]],
    "/de/typo3-crm-schnittstelle/": [["en", "/lab/typo3-crm-integration/"], ["de", "/de/typo3-crm-schnittstelle/"], ["x-default", "/lab/typo3-crm-integration/"]],
    "/lab/typo3-upgrade-migration/": [["en", "/lab/typo3-upgrade-migration/"], ["de", "/de/typo3-update-migration/"], ["x-default", "/lab/typo3-upgrade-migration/"]],
    "/de/typo3-update-migration/": [["en", "/lab/typo3-upgrade-migration/"], ["de", "/de/typo3-update-migration/"], ["x-default", "/lab/typo3-upgrade-migration/"]],
    "/lab/typo3-schema-json-ld/": [["en", "/lab/typo3-schema-json-ld/"], ["de", "/de/typo3-schema-json-ld/"], ["x-default", "/lab/typo3-schema-json-ld/"]],
    "/de/typo3-schema-json-ld/": [["en", "/lab/typo3-schema-json-ld/"], ["de", "/de/typo3-schema-json-ld/"], ["x-default", "/lab/typo3-schema-json-ld/"]],
    "/lab/typo3-seo-aeo-geo/": [["en", "/lab/typo3-seo-aeo-geo/"], ["de", "/de/typo3-seo-aeo-geo/"], ["x-default", "/lab/typo3-seo-aeo-geo/"]],
    "/de/typo3-seo-aeo-geo/": [["en", "/lab/typo3-seo-aeo-geo/"], ["de", "/de/typo3-seo-aeo-geo/"], ["x-default", "/lab/typo3-seo-aeo-geo/"]],
    "/lab/typo3-search-console-indexnow/": [["en", "/lab/typo3-search-console-indexnow/"], ["de", "/de/typo3-search-console-indexnow/"], ["x-default", "/lab/typo3-search-console-indexnow/"]],
    "/de/typo3-search-console-indexnow/": [["en", "/lab/typo3-search-console-indexnow/"], ["de", "/de/typo3-search-console-indexnow/"], ["x-default", "/lab/typo3-search-console-indexnow/"]],
    "/lab/typo3-extension-testing-automation/": [["en", "/lab/typo3-extension-testing-automation/"], ["de", "/de/typo3-extension-tests-automatisieren/"], ["x-default", "/lab/typo3-extension-testing-automation/"]],
    "/de/typo3-extension-tests-automatisieren/": [["en", "/lab/typo3-extension-testing-automation/"], ["de", "/de/typo3-extension-tests-automatisieren/"], ["x-default", "/lab/typo3-extension-testing-automation/"]],
    "/lab/typo3-accessibility-bfsg-guide/": [["en", "/lab/typo3-accessibility-bfsg-guide/"], ["de", "/de/typo3-barrierefreiheit-bfsg/"], ["x-default", "/lab/typo3-accessibility-bfsg-guide/"]],
    "/de/typo3-barrierefreiheit-bfsg/": [["en", "/lab/typo3-accessibility-bfsg-guide/"], ["de", "/de/typo3-barrierefreiheit-bfsg/"], ["x-default", "/lab/typo3-accessibility-bfsg-guide/"]],
    "/lab/typo3-ai-agent-skills/": [["en", "/lab/typo3-ai-agent-skills/"], ["de", "/de/typo3-ki-agent-skills/"], ["x-default", "/lab/typo3-ai-agent-skills/"]],
    "/de/typo3-ki-agent-skills/": [["en", "/lab/typo3-ai-agent-skills/"], ["de", "/de/typo3-ki-agent-skills/"], ["x-default", "/lab/typo3-ai-agent-skills/"]],
    "/lab/typo3-ai-extensions-plugins/": [["en", "/lab/typo3-ai-extensions-plugins/"], ["de", "/de/typo3-ki-extensions-plugins/"], ["x-default", "/lab/typo3-ai-extensions-plugins/"]],
    "/de/typo3-ki-extensions-plugins/": [["en", "/lab/typo3-ai-extensions-plugins/"], ["de", "/de/typo3-ki-extensions-plugins/"], ["x-default", "/lab/typo3-ai-extensions-plugins/"]],
    "/lab/seo-aeo-geo-complete-setup/": [["en", "/lab/seo-aeo-geo-complete-setup/"], ["de", "/de/seo-aeo-geo-komplett-setup/"], ["x-default", "/lab/seo-aeo-geo-complete-setup/"]],
    "/de/seo-aeo-geo-komplett-setup/": [["en", "/lab/seo-aeo-geo-complete-setup/"], ["de", "/de/seo-aeo-geo-komplett-setup/"], ["x-default", "/lab/seo-aeo-geo-complete-setup/"]],
    "/lab/google-search-console-regex-long-tail-hack/": [["en", "/lab/google-search-console-regex-long-tail-hack/"], ["de", "/de/google-search-console-regex-long-tail/"], ["x-default", "/lab/google-search-console-regex-long-tail-hack/"]],
    "/de/google-search-console-regex-long-tail/": [["en", "/lab/google-search-console-regex-long-tail-hack/"], ["de", "/de/google-search-console-regex-long-tail/"], ["x-default", "/lab/google-search-console-regex-long-tail-hack/"]],
    "/lab/as-freelancer-theme-typo3/": [["en", "/lab/as-freelancer-theme-typo3/"], ["de", "/de/as-freelancer-theme-typo3/"], ["x-default", "/lab/as-freelancer-theme-typo3/"]],
    "/de/as-freelancer-theme-typo3/": [["en", "/lab/as-freelancer-theme-typo3/"], ["de", "/de/as-freelancer-theme-typo3/"], ["x-default", "/lab/as-freelancer-theme-typo3/"]],
    "/lab/bing-webmaster-tools-ai-visibility/": [["en", "/lab/bing-webmaster-tools-ai-visibility/"], ["de", "/de/bing-webmaster-tools-ki-sichtbarkeit/"], ["x-default", "/lab/bing-webmaster-tools-ai-visibility/"]],
    "/de/bing-webmaster-tools-ki-sichtbarkeit/": [["en", "/lab/bing-webmaster-tools-ai-visibility/"], ["de", "/de/bing-webmaster-tools-ki-sichtbarkeit/"], ["x-default", "/lab/bing-webmaster-tools-ai-visibility/"]],
    "/privacy/": [["en", "/privacy/"], ["de", "/de/datenschutz/"], ["x-default", "/privacy/"]],
    "/de/datenschutz/": [["en", "/privacy/"], ["de", "/de/datenschutz/"], ["x-default", "/privacy/"]],
  }[path] || [];
  const hreflang = alternates.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${identity.url + u}" />`).join("\n") + (alternates.length ? "\n" : "");
  const seo = hreflang + `<title>${escape(title)}</title>\n<meta name="description" content="${escape(description)}" />\n<link rel="canonical" href="${identity.url + path}" />\n<meta name="robots" content="${path === "/404.html" ? "noindex" : "index, follow, max-image-preview:large"}" />\n<meta property="og:title" content="${escape(title)}" />\n<meta property="og:description" content="${escape(description)}" />\n<meta property="og:type" content="website" />\n<meta property="og:url" content="${identity.url + path}" />\n<meta property="og:image" content="${ogImage}" />\n${ogImageMeta}<meta property="og:image:alt" content="${escape(title)}" />\n<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:title" content="${escape(title)}" />\n<meta name="twitter:description" content="${escape(description)}" />\n<meta name="twitter:image" content="${ogImage}" />\n<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script>`;
  const html = template.replace('<html lang="en">', `<html lang="${isGerman ? "de" : "en"}">`)
    .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, seo)
    .replace(
      '<div id="root"></div>',
      `<div id="root" data-page="${path}">${render(path)}</div>`,
    );
  const output =
    path === "/"
      ? "dist/index.html"
      : path === "/404.html"
        ? "dist/404.html"
        : `dist${path}index.html`;
  await mkdir(output.slice(0, output.lastIndexOf("/")), { recursive: true });
  await writeFile(output, html);
}
// Honest per-page lastmod: last content change per route (guide/case-study
// source history), not build date. Update a route's date when its content
// actually changes.
const lastmod = {
  "/": "2027-01-02",
  "/work/": "2026-12-30",
  "/lab/": "2026-12-28",
  "/hire-typo3-developer/": "2027-01-02",
  "/de/": "2026-12-30",
  "/de/typo3-entwickler/": "2027-01-02",
  "/privacy/": "2026-12-30",
  "/de/datenschutz/": "2026-12-30",
  "/impressum/": "2026-12-30",
  "/lab/mascot/": "2026-10-10",
  "/lab/custom-domain-email/": "2027-01-01",
  "/lab/antigravity-free-llm-models/": "2027-01-01",
  "/lab/typo3-crm-integration/": "2027-01-01",
  "/de/typo3-crm-schnittstelle/": "2027-01-01",
  "/lab/typo3-upgrade-migration/": "2026-12-30",
  "/de/typo3-update-migration/": "2026-12-30",
  "/lab/typo3-schema-json-ld/": "2026-12-30",
  "/de/typo3-schema-json-ld/": "2026-12-30",
  "/lab/typo3-seo-aeo-geo/": "2026-12-30",
  "/de/typo3-seo-aeo-geo/": "2026-12-30",
  "/lab/typo3-search-console-indexnow/": "2026-12-30",
  "/de/typo3-search-console-indexnow/": "2026-12-30",
  "/lab/typo3-performance-core-web-vitals/": "2026-12-31",
  "/lab/typo3-security-hardening-checklist/": "2026-12-31",
  "/lab/typo3-forms-spam-protection-gdpr/": "2026-12-31",
  "/lab/typo3-multilingual-hreflang-guide/": "2026-12-31",
  "/lab/typo3-mcp-server/": "2026-12-31",
  "/lab/typo3-ai-chatbot-rag-citations/": "2026-12-31",
  "/lab/typo3-llms-txt-guide/": "2026-12-31",
  "/lab/typo3-content-blocks-guide/": "2026-12-31",
  "/lab/headless-typo3-nuxt-vue/": "2026-12-31",
  "/lab/php-ai-agents-in-production/": "2026-12-31",
  "/lab/typo3-extension-testing-automation/": "2026-12-31",
  "/de/typo3-extension-tests-automatisieren/": "2026-12-31",
  "/lab/typo3-accessibility-bfsg-guide/": "2027-01-01",
  "/de/typo3-barrierefreiheit-bfsg/": "2027-01-01",
  "/lab/antigravity-limit-free-llm-alternatives/": "2027-01-01",
  "/lab/typo3-ai-agent-skills/": "2027-01-01",
  "/de/typo3-ki-agent-skills/": "2027-01-01",
  "/lab/typo3-ai-extensions-plugins/": "2027-01-01",
  "/de/typo3-ki-extensions-plugins/": "2027-01-01",
  "/lab/deepseek-harness-guide/": "2027-01-01",
  "/lab/tinyasr-vs-whisper-guide/": "2027-01-01",
  "/lab/seo-aeo-geo-complete-setup/": "2027-01-01",
  "/de/seo-aeo-geo-komplett-setup/": "2027-01-01",
  "/lab/google-search-console-regex-long-tail-hack/": "2027-01-01",
  "/de/google-search-console-regex-long-tail/": "2027-01-01",
  "/lab/as-freelancer-theme-typo3/": "2027-01-02",
  "/de/as-freelancer-theme-typo3/": "2027-01-02",
  "/lab/bing-webmaster-tools-ai-visibility/": "2027-01-02",
  "/de/bing-webmaster-tools-ki-sichtbarkeit/": "2027-01-02",

  "/lab/": "2027-01-02",
  ...Object.fromEntries(projects.map((p) => [`/work/${p.slug}/`, "2026-12-30"])),
};
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
    .filter((r) => r !== "/404.html" && !["/privacy/", "/de/datenschutz/", "/impressum/"].includes(r))
    .map((r) => {
      const alts = {
        "/": [["en", "/"], ["de", "/de/"], ["x-default", "/"]],
        "/de/": [["en", "/"], ["de", "/de/"], ["x-default", "/"]],
        "/hire-typo3-developer/": [["en", "/hire-typo3-developer/"], ["de", "/de/typo3-entwickler/"], ["x-default", "/hire-typo3-developer/"]],
        "/de/typo3-entwickler/": [["en", "/hire-typo3-developer/"], ["de", "/de/typo3-entwickler/"], ["x-default", "/hire-typo3-developer/"]],
        "/lab/typo3-crm-integration/": [["en", "/lab/typo3-crm-integration/"], ["de", "/de/typo3-crm-schnittstelle/"], ["x-default", "/lab/typo3-crm-integration/"]],
        "/de/typo3-crm-schnittstelle/": [["en", "/lab/typo3-crm-integration/"], ["de", "/de/typo3-crm-schnittstelle/"], ["x-default", "/lab/typo3-crm-integration/"]],
        "/lab/typo3-upgrade-migration/": [["en", "/lab/typo3-upgrade-migration/"], ["de", "/de/typo3-update-migration/"], ["x-default", "/lab/typo3-upgrade-migration/"]],
        "/de/typo3-update-migration/": [["en", "/lab/typo3-upgrade-migration/"], ["de", "/de/typo3-update-migration/"], ["x-default", "/lab/typo3-upgrade-migration/"]],
        "/lab/typo3-schema-json-ld/": [["en", "/lab/typo3-schema-json-ld/"], ["de", "/de/typo3-schema-json-ld/"], ["x-default", "/lab/typo3-schema-json-ld/"]],
        "/de/typo3-schema-json-ld/": [["en", "/lab/typo3-schema-json-ld/"], ["de", "/de/typo3-schema-json-ld/"], ["x-default", "/lab/typo3-schema-json-ld/"]],
        "/lab/typo3-seo-aeo-geo/": [["en", "/lab/typo3-seo-aeo-geo/"], ["de", "/de/typo3-seo-aeo-geo/"], ["x-default", "/lab/typo3-seo-aeo-geo/"]],
        "/de/typo3-seo-aeo-geo/": [["en", "/lab/typo3-seo-aeo-geo/"], ["de", "/de/typo3-seo-aeo-geo/"], ["x-default", "/lab/typo3-seo-aeo-geo/"]],
        "/lab/typo3-search-console-indexnow/": [["en", "/lab/typo3-search-console-indexnow/"], ["de", "/de/typo3-search-console-indexnow/"], ["x-default", "/lab/typo3-search-console-indexnow/"]],
        "/de/typo3-search-console-indexnow/": [["en", "/lab/typo3-search-console-indexnow/"], ["de", "/de/typo3-search-console-indexnow/"], ["x-default", "/lab/typo3-search-console-indexnow/"]],
    "/lab/typo3-schema-json-ld/": [["en", "/lab/typo3-schema-json-ld/"], ["de", "/de/typo3-schema-json-ld/"], ["x-default", "/lab/typo3-schema-json-ld/"]],
    "/de/typo3-schema-json-ld/": [["en", "/lab/typo3-schema-json-ld/"], ["de", "/de/typo3-schema-json-ld/"], ["x-default", "/lab/typo3-schema-json-ld/"]],
    "/lab/typo3-seo-aeo-geo/": [["en", "/lab/typo3-seo-aeo-geo/"], ["de", "/de/typo3-seo-aeo-geo/"], ["x-default", "/lab/typo3-seo-aeo-geo/"]],
    "/de/typo3-seo-aeo-geo/": [["en", "/lab/typo3-seo-aeo-geo/"], ["de", "/de/typo3-seo-aeo-geo/"], ["x-default", "/lab/typo3-seo-aeo-geo/"]],
    "/lab/typo3-search-console-indexnow/": [["en", "/lab/typo3-search-console-indexnow/"], ["de", "/de/typo3-search-console-indexnow/"], ["x-default", "/lab/typo3-search-console-indexnow/"]],
    "/de/typo3-search-console-indexnow/": [["en", "/lab/typo3-search-console-indexnow/"], ["de", "/de/typo3-search-console-indexnow/"], ["x-default", "/lab/typo3-search-console-indexnow/"]],
    "/lab/typo3-upgrade-migration/": [["en", "/lab/typo3-upgrade-migration/"], ["de", "/de/typo3-update-migration/"], ["x-default", "/lab/typo3-upgrade-migration/"]],
    "/de/typo3-update-migration/": [["en", "/lab/typo3-upgrade-migration/"], ["de", "/de/typo3-update-migration/"], ["x-default", "/lab/typo3-upgrade-migration/"]],
    "/lab/typo3-schema-json-ld/": [["en", "/lab/typo3-schema-json-ld/"], ["de", "/de/typo3-schema-json-ld/"], ["x-default", "/lab/typo3-schema-json-ld/"]],
    "/de/typo3-schema-json-ld/": [["en", "/lab/typo3-schema-json-ld/"], ["de", "/de/typo3-schema-json-ld/"], ["x-default", "/lab/typo3-schema-json-ld/"]],
    "/lab/typo3-seo-aeo-geo/": [["en", "/lab/typo3-seo-aeo-geo/"], ["de", "/de/typo3-seo-aeo-geo/"], ["x-default", "/lab/typo3-seo-aeo-geo/"]],
    "/de/typo3-seo-aeo-geo/": [["en", "/lab/typo3-seo-aeo-geo/"], ["de", "/de/typo3-seo-aeo-geo/"], ["x-default", "/lab/typo3-seo-aeo-geo/"]],
    "/lab/typo3-search-console-indexnow/": [["en", "/lab/typo3-search-console-indexnow/"], ["de", "/de/typo3-search-console-indexnow/"], ["x-default", "/lab/typo3-search-console-indexnow/"]],
    "/de/typo3-search-console-indexnow/": [["en", "/lab/typo3-search-console-indexnow/"], ["de", "/de/typo3-search-console-indexnow/"], ["x-default", "/lab/typo3-search-console-indexnow/"]],
        "/lab/typo3-extension-testing-automation/": [["en", "/lab/typo3-extension-testing-automation/"], ["de", "/de/typo3-extension-tests-automatisieren/"], ["x-default", "/lab/typo3-extension-testing-automation/"]],
        "/de/typo3-extension-tests-automatisieren/": [["en", "/lab/typo3-extension-testing-automation/"], ["de", "/de/typo3-extension-tests-automatisieren/"], ["x-default", "/lab/typo3-extension-testing-automation/"]],
        "/lab/typo3-accessibility-bfsg-guide/": [["en", "/lab/typo3-accessibility-bfsg-guide/"], ["de", "/de/typo3-barrierefreiheit-bfsg/"], ["x-default", "/lab/typo3-accessibility-bfsg-guide/"]],
        "/de/typo3-barrierefreiheit-bfsg/": [["en", "/lab/typo3-accessibility-bfsg-guide/"], ["de", "/de/typo3-barrierefreiheit-bfsg/"], ["x-default", "/lab/typo3-accessibility-bfsg-guide/"]],
        "/lab/typo3-ai-agent-skills/": [["en", "/lab/typo3-ai-agent-skills/"], ["de", "/de/typo3-ki-agent-skills/"], ["x-default", "/lab/typo3-ai-agent-skills/"]],
        "/de/typo3-ki-agent-skills/": [["en", "/lab/typo3-ai-agent-skills/"], ["de", "/de/typo3-ki-agent-skills/"], ["x-default", "/lab/typo3-ai-agent-skills/"]],
        "/lab/typo3-ai-extensions-plugins/": [["en", "/lab/typo3-ai-extensions-plugins/"], ["de", "/de/typo3-ki-extensions-plugins/"], ["x-default", "/lab/typo3-ai-extensions-plugins/"]],
        "/de/typo3-ki-extensions-plugins/": [["en", "/lab/typo3-ai-extensions-plugins/"], ["de", "/de/typo3-ki-extensions-plugins/"], ["x-default", "/lab/typo3-ai-extensions-plugins/"]],
        "/lab/seo-aeo-geo-complete-setup/": [["en", "/lab/seo-aeo-geo-complete-setup/"], ["de", "/de/seo-aeo-geo-komplett-setup/"], ["x-default", "/lab/seo-aeo-geo-complete-setup/"]],
        "/de/seo-aeo-geo-komplett-setup/": [["en", "/lab/seo-aeo-geo-complete-setup/"], ["de", "/de/seo-aeo-geo-komplett-setup/"], ["x-default", "/lab/seo-aeo-geo-complete-setup/"]],
        "/lab/google-search-console-regex-long-tail-hack/": [["en", "/lab/google-search-console-regex-long-tail-hack/"], ["de", "/de/google-search-console-regex-long-tail/"], ["x-default", "/lab/google-search-console-regex-long-tail-hack/"]],
        "/de/google-search-console-regex-long-tail/": [["en", "/lab/google-search-console-regex-long-tail-hack/"], ["de", "/de/google-search-console-regex-long-tail/"], ["x-default", "/lab/google-search-console-regex-long-tail-hack/"]],
        "/lab/as-freelancer-theme-typo3/": [["en", "/lab/as-freelancer-theme-typo3/"], ["de", "/de/as-freelancer-theme-typo3/"], ["x-default", "/lab/as-freelancer-theme-typo3/"]],
        "/de/as-freelancer-theme-typo3/": [["en", "/lab/as-freelancer-theme-typo3/"], ["de", "/de/as-freelancer-theme-typo3/"], ["x-default", "/lab/as-freelancer-theme-typo3/"]],
        "/lab/bing-webmaster-tools-ai-visibility/": [["en", "/lab/bing-webmaster-tools-ai-visibility/"], ["de", "/de/bing-webmaster-tools-ki-sichtbarkeit/"], ["x-default", "/lab/bing-webmaster-tools-ai-visibility/"]],
        "/de/bing-webmaster-tools-ki-sichtbarkeit/": [["en", "/lab/bing-webmaster-tools-ai-visibility/"], ["de", "/de/bing-webmaster-tools-ki-sichtbarkeit/"], ["x-default", "/lab/bing-webmaster-tools-ai-visibility/"]],
        "/privacy/": [["en", "/privacy/"], ["de", "/de/datenschutz/"], ["x-default", "/privacy/"]],
        "/de/datenschutz/": [["en", "/privacy/"], ["de", "/de/datenschutz/"], ["x-default", "/privacy/"]],
      }[r] || [];
      return `  <url>\n    <loc>${identity.url + r}</loc>${lastmod[r] ? `\n    <lastmod>${lastmod[r]}</lastmod>` : ""}${alts.map(([l, u]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${identity.url + u}"/>`).join("")}\n  </url>`;
    })
    .join("\n")}
</urlset>
`,
);
await writeFile(
  "dist/llms.txt",
  `# Ayush Singh — TYPO3 Developer & PHP Developer in India

> Ayush Singh is a TYPO3 developer and PHP developer based in Bhavnagar, Gujarat, India, working remotely with teams in Germany, Europe and globally. He builds modern web platforms, CMS architectures and search-ready, AI-visible digital experiences around TYPO3, PHP, Vue/Nuxt, SEO, AEO, GEO, AI integrations and automation.

Ayush Singh currently works as a PHP & TYPO3 Developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from his employer.

This is Ayush's professional portfolio. Project pages describe engineering work and distinguish implemented work from considerations or experiments. Search and AI visibility are architectural capabilities; no rankings, traffic gains or AI citations are guaranteed.

## Portfolio

- [Homepage](${identity.url}/): Professional identity, capabilities, selected work and contact information.
- [Selected Work](${identity.url}/work/): Engineering case studies index.
- [Hire a TYPO3 Developer](${identity.url}/hire-typo3-developer/): Ayush Singh, TYPO3 freelancer and PHP developer in Bhavnagar, Gujarat, India, remote for Germany/Europe — services, experience, FAQs and contact.
- [Lab & Guides](${identity.url}/lab/): Hands-on guides and experiments index.
- [Deutsche Version](${identity.url}/de/): TYPO3-Entwickler und PHP-Entwickler Ayush Singh aus Indien, remote für Deutschland und Europa.
- [TYPO3-Freelancer beauftragen](${identity.url}/de/typo3-entwickler/): Leistungen, Erfahrung, FAQ und Kontakt auf Deutsch.
- [Engineering](${identity.url}/#engineering): Technical skills and platform engineering expertise.
- [Search & AI Visibility](${identity.url}/#search): Technical SEO, AEO and GEO capabilities and services.
- [Animated Mascot Lab](${identity.url}/lab/mascot/): Step-by-step 20-minute guide, procedural SVG character engine with 23 animated moods, and free Cloudflare Workers AI companion integration.
- [Free Custom Domain Email Guide](${identity.url}/lab/custom-domain-email/): Step-by-step 10-minute fieldguide to receiving and sending custom domain email (hello@yourdomain.com) for $0/mo forever using Cloudflare Email Routing and Gmail; routing vs hosting and Zoho alternative explained.
- [Free LLM Models in Antigravity](${identity.url}/lab/antigravity-free-llm-models/): Complete step-by-step guide — Gemini API key route plus FreeLLMAPI + agy-byom free models in the picker, with copy-paste commands, troubleshooting and free-tier limits.
- [TYPO3 CRM Integration Guide](${identity.url}/lab/typo3-crm-integration/): TYPO3 CRM integration step by step with cloneable example extension (github.com/70ayush-dev/typo3-crm-integration), queue-and-retry sync, webhooks, ERP/DAM/SAP patterns and GDPR notes.
- [TYPO3-CRM-Schnittstelle Anleitung](${identity.url}/de/typo3-crm-schnittstelle/): Deutsche Anleitung zur TYPO3-CRM-Schnittstelle mit Beispiel-Extension, Warteschlange, Webhooks und DSGVO-Hinweisen.
- [TYPO3 Upgrade & Migration Guide](${identity.url}/lab/typo3-upgrade-migration/): TYPO3 upgrade from v11/v12 to v13/v14 LTS step by step — PHP 8.2-8.5 requirements, extension audit, Composer update, upgrade wizards, testing and go-live.
- [TYPO3 Update & Migration Anleitung](${identity.url}/de/typo3-update-migration/): Deutsche Anleitung zum TYPO3-Update von v11/v12 auf v13/v14 LTS mit PHP-Anforderungen, Extension-Audit, Composer und Upgrade-Wizards.
- [TYPO3 Schema JSON-LD Guide](${identity.url}/lab/typo3-schema-json-ld/): Structured data with EXT:schema (brotkrueml/schema), Organization/Article/FAQ/Breadcrumb, validation.
- [TYPO3 Schema JSON-LD Anleitung](${identity.url}/de/typo3-schema-json-ld/): Strukturierte Daten mit EXT:schema auf Deutsch.
- [TYPO3 SEO, AEO & GEO Guide](${identity.url}/lab/typo3-seo-aeo-geo/): EXT:seo, sitemap, hreflang, canonicals, structured data, llms.txt, citable content.
- [TYPO3 SEO, AEO & GEO Anleitung](${identity.url}/de/typo3-seo-aeo-geo/): TYPO3 SEO, AEO und GEO auf Deutsch.
- [TYPO3 Search Console, Bing, Yandex & IndexNow](${identity.url}/lab/typo3-search-console-indexnow/): Sitemap submission, verification, IndexNow pings, consent-first Google Analytics.
- [TYPO3 Search Console Anleitung: Bing, Yandex, IndexNow](${identity.url}/de/typo3-search-console-indexnow/): Sitemap einreichen, Verifizierung, IndexNow und Consent-Analytics auf Deutsch.
- [TYPO3 Performance and Core Web Vitals Guide](${identity.url}/lab/typo3-performance-core-web-vitals/): Field-data measurement, page cache and TTFB audit, LCP image optimisation, CLS and INP fixes, CSS/fonts and CDN cache headers.
- [TYPO3 Security Hardening Checklist for 2027](${identity.url}/lab/typo3-security-hardening-checklist/): Supported version and security releases, backend MFA and least privilege, Install Tool and configuration lockdown, extension and Composer audit, HTTPS/HSTS/CSP headers, uploads and file permissions, form input validation, restore-tested backups and monitoring.
- [TYPO3 Forms Spam Protection and GDPR](${identity.url}/lab/typo3-forms-spam-protection-gdpr/): Form inventory and data minimisation, honeypot with silent rejection, time trap and rate limits, captcha data-transfer and consent review (reCAPTCHA, Friendly Captcha, Turnstile), legal basis and privacy notice per form, double opt-in for marketing, submission storage retention and access control.
- [TYPO3 Multilingual & hreflang Guide: EN/DE Setup](${identity.url}/lab/typo3-multilingual-hreflang-guide/): One-tree translations, site configuration languages, bases and fallbacks (strict vs free), reciprocal hreflang with x-default, self-referencing canonicals, translated slugs, metadata and schema inLanguage, sitemap and language menu consistency, doorway-page avoidance for templated location and language variants.
- [TYPO3 MCP Server Guide](${identity.url}/lab/typo3-mcp-server/): Connect AI agents to TYPO3 safely with an MCP server — read-only first, stage-only workspace drafts, least-privilege backend users, tool allowlists and verification tests.
- [TYPO3 AI Chatbot with RAG and Citations](${identity.url}/lab/typo3-ai-chatbot-rag-citations/): Accurate answers from your own TYPO3 content — hybrid retrieval, grounded generation, citation validation in PHP, verified-question evaluation and GDPR notes.
- [TYPO3 llms.txt Guide](${identity.url}/lab/typo3-llms-txt-guide/): Add llms.txt to TYPO3 via static file, site-configuration route or extension; curated format, validation, and honest evidence on Google and AI crawler behaviour.
- [TYPO3 Content Blocks Guide](${identity.url}/lab/typo3-content-blocks-guide/): Editor-friendly content elements from one config.yaml plus Fluid — field reuse, backend previews, migration from hand-written TCA.
- [Headless TYPO3 with Nuxt/Vue Guide](${identity.url}/lab/headless-typo3-nuxt-vue/): EXT:headless JSON API, Nuxt SSR/SSG rendering, SEO metadata in first HTML, protected editor preview, layered caching and publish-time invalidation.
- [PHP AI Agents in Production](${identity.url}/lab/php-ai-agents-in-production/): Typed least-privilege tools, queued agent runs, guardrails enforced outside the model, pre-call budget checks, audit logs and evaluation sets for TYPO3/PHP developers.
- [Automate TYPO3 Extension Testing: Framework + CI](${identity.url}/lab/typo3-extension-testing-automation/): Unit tests, functional tests with the official TYPO3 Testing Framework and CSV fixtures, kickstarter make:testenv scaffolding vs manual testing-framework install, mocked external APIs, PHPStan, DDEV and a GitHub Actions TYPO3 x PHP matrix. German: /de/typo3-extension-tests-automatisieren/.
- [TYPO3-Extension-Tests automatisieren: Framework + CI](${identity.url}/de/typo3-extension-tests-automatisieren/): Unit- und Functional-Tests mit dem TYPO3 Testing Framework und CI auf Deutsch.
- [TYPO3 Accessibility & BFSG Guide: WCAG AA Checklist](${identity.url}/lab/typo3-accessibility-bfsg-guide/): BFSG/European Accessibility Act scope since 28 June 2025, microenterprise exemption, WCAG 2.1/2.2 AA and EN 301 549, semantic Fluid templates, keyboard and contrast remediation, axe/WAVE/Lighthouse/pa11y checks, Annex 3 accessibility statement, no overlay widgets. German: /de/typo3-barrierefreiheit-bfsg/.
- [TYPO3 Barrierefreiheit & BFSG: WCAG-AA-Checkliste](${identity.url}/de/typo3-barrierefreiheit-bfsg/): BFSG-Geltung, WCAG AA, Checker-Tools und Erklärung zur Barrierefreiheit auf Deutsch.
- [Antigravity Limit Over? Free LLM API Alternatives](${identity.url}/lab/antigravity-limit-free-llm-alternatives/): Antigravity limit finished? Best free LLM APIs for coding in 2027: Gemini, OpenRouter, Groq, Cerebras and GitHub Models, with limits and setup.
- [TYPO3 AI Agent Skills: AGENTS.md & SKILL.md Guide](${identity.url}/lab/typo3-ai-agent-skills/): TYPO3 skills for AI coding agents: AGENTS.md and SKILL.md examples for upgrades, extensions, TCA, Fluid and testing, plus MCP context that works.
- [TYPO3-KI-Agent-Skills: AGENTS.md & SKILL.md](${identity.url}/de/typo3-ki-agent-skills/): TYPO3-Skills für KI-Coding-Agenten: AGENTS.md- und SKILL.md-Beispiele für Updates, Extensions, TCA, Fluid und Tests, plus MCP-Kontext, der funktioniert.
- [TYPO3 AI Extensions & Plugins: The Real List 2027](${identity.url}/lab/typo3-ai-extensions-plugins/): Real TYPO3 AI extensions and plugins in 2027: MCP, chatbot/RAG, translation, alt text and content tools with install commands, costs and cautions.
- [TYPO3-KI-Extensions & Plugins: Die echte Liste 2027](${identity.url}/de/typo3-ki-extensions-plugins/): Echte TYPO3-KI-Extensions und Plugins 2027: MCP, Chatbot/RAG, Übersetzung, Alt-Text und Content-Tools mit Install-Befehlen, Kosten und Warnungen.
- [DeepSeek Harness (dsh): Setup, Cost & TYPO3 Use](${identity.url}/lab/deepseek-harness-guide/): DeepSeek Harness (dsh) guide: what DeepSeek AI open-source agent harness is, npx setup, API cost, MCP import, safety and TYPO3 use with skills.
- [TinyASR vs Whisper: 35 MB Offline Speech Model Guide](${identity.url}/lab/tinyasr-vs-whisper-guide/): TinyASR vs Whisper compared: Telegram 35 MB offline speech packs for 75 languages incl Hindi, size, speed, WER, licence, self-hosting and TYPO3 use.
- [SEO, AEO & GEO Complete Setup](${identity.url}/lab/seo-aeo-geo-complete-setup/): Add a site to Google Search Console, Analytics, Microsoft Clarity, Bing and Yandex Webmaster and IndexNow, from Ayush's own setup. German: /de/seo-aeo-geo-komplett-setup/.
- [SEO, AEO & GEO Komplett-Setup](${identity.url}/de/seo-aeo-geo-komplett-setup/): Website bei Search Console, Analytics, Clarity, Bing, Yandex und IndexNow anmelden auf Deutsch.
- [Search Console Regex Long-Tail Hack](${identity.url}/lab/google-search-console-regex-long-tail-hack/): One regex over 16 months of Search Console data finds eight-plus-word questions a page already shows for but has not answered. German: /de/google-search-console-regex-long-tail/.
- [Search-Console-Regex Long-Tail](${identity.url}/de/google-search-console-regex-long-tail/): Long-Tail-Fragen in der Search Console mit Regex finden auf Deutsch.
- [AS Freelancer Theme for TYPO3 v14](${identity.url}/lab/as-freelancer-theme-typo3/): Ayush's own open-source TYPO3 v14 freelancer portfolio theme (extension key as_freelancer_theme, Composer as-labs/as-freelancer-theme) with Camino-style demo import (7 pages, 35 elements), 8 content elements plus Section/Grid containers, dark mode, local GSAP/Lenis with no CDN, EN/DE XLF labels, schema and llms.txt. TER: https://extensions.typo3.org/extension/as_freelancer_theme Packagist: https://packagist.org/packages/as-labs/as-freelancer-theme GitHub: https://github.com/70ayush-dev/as_freelancer_theme German: /de/as-freelancer-theme-typo3/.
- [AS Freelancer Theme für TYPO3 v14](${identity.url}/de/as-freelancer-theme-typo3/): Ayushs eigenes Open-Source-TYPO3-v14-Freelancer-Portfolio-Theme (as_freelancer_theme, Composer as-labs/as-freelancer-theme) mit Demo-Import, Dark Mode und ohne CDN, auf Deutsch.
- [Bing Webmaster Tools & AI Visibility](${identity.url}/lab/bing-webmaster-tools-ai-visibility/): Import a site from Google Search Console into Bing Webmaster Tools, fix Recommendations (long titles, H1, alt text), set up IndexNow, and read the AI Performance citation report (Copilot/Bing citations, not clicks, ChatGPT not listed). German: /de/bing-webmaster-tools-ki-sichtbarkeit/.
- [Bing Webmaster Tools & KI-Sichtbarkeit](${identity.url}/de/bing-webmaster-tools-ki-sichtbarkeit/): Website aus der Google Search Console in die Bing Webmaster Tools importieren, Empfehlungen beheben, IndexNow einrichten und den AI-Performance-Bericht lesen, auf Deutsch.

## Case studies

${projects.map((p) => `- [${p.title}](${identity.url}/work/${p.slug}/): ${p.description.replaceAll("\n", " ")}`).join("\n")}

## Discovery

- [XML sitemap](${identity.url}/sitemap.xml): Canonical, indexable portfolio pages.
- [Robots directives](${identity.url}/robots.txt): Crawler access directives.

## Profiles

- [GitHub](${identity.github})
- [LinkedIn](${identity.linkedin})
- [DEV Community](https://dev.to/ayush404)
- [Hashnode](https://hashnode.com/@ayush404) — blog: https://ayush404.hashnode.dev
- [Peerlist](https://peerlist.io/ayush404)
- [Medium](https://medium.com/@ayush404)
- [HackerNoon](https://hackernoon.com/u/ayush404)
- [freelancermap](https://www.freelancermap.com/profile/ayush-singh-385273)
- [Contra](https://contra.com/ayush404)
- [Gravatar](https://gravatar.com/ayushsinghdev)
- [Freelancer.com](https://www.freelancer.com/u/ayush404dev)
- [PeoplePerHour](https://pph.me/ayush404)
- [Twine](https://www.twine.net/ayush404)
- [Malt](https://www.malt.com/profile/ayushsingh3)
- [Buy Me a Coffee](https://buymeacoffee.com/ayush404) — support Ayush's free guides

This file provides a curated site overview. It does not set crawling permissions or training policies.
`,
);

// Comprehensive Full Markdown Corpus for RAG & AI Assistants
const fullKnowledgeMarkdown = `# Ayush Singh — Web Platform Engineering Knowledge Base

## Professional Identity
- Name: ${identity.name}
- Role: ${identity.role}
- Email: ${identity.email}
- Location: ${identity.location}
- Portfolio Website: ${identity.url}
- GitHub: ${identity.github}
- LinkedIn: ${identity.linkedin}
- Buy Me a Coffee: https://buymeacoffee.com/ayush404
- DEV Community: https://dev.to/ayush404
- Hashnode: https://hashnode.com/@ayush404 (blog https://ayush404.hashnode.dev)
- Peerlist: https://peerlist.io/ayush404
- Medium: https://medium.com/@ayush404
- HackerNoon: https://hackernoon.com/u/ayush404
- freelancermap: https://www.freelancermap.com/profile/ayush-singh-385273
- Contra: https://contra.com/ayush404
- Gravatar: https://gravatar.com/ayushsinghdev
- Freelancer.com: https://www.freelancer.com/u/ayush404dev
- PeoplePerHour: https://pph.me/ayush404
- Twine: https://www.twine.net/ayush404
- Malt: https://www.malt.com/profile/ayushsingh3
- Summary: Ayush Singh is a TYPO3 developer and PHP developer based in Bhavnagar, Gujarat, India, working remotely with teams in Germany, Europe and globally. He currently works as a PHP & TYPO3 Developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from his employer. Specialisms: TYPO3 v11-v14, Vue/Nuxt, Technical SEO, AEO, GEO, AI integrations and web automation.

## Hire / Services
- Hire page: https://ayush404.in/hire-typo3-developer/
- Ayush Singh is a TYPO3 freelancer / TYPO3 developer and PHP developer in Bhavnagar, Gujarat, India, remote for Germany and Europe. Services: TYPO3 v11-v14 extension development, upgrades/migrations, TYPO3 CRM integration, Content Blocks/headless, PHP development, AI/RAG automation, technical SEO/AEO/GEO. Currently a PHP & TYPO3 Developer at NET2TYPO Web Services, with 3+ years of experience working with European clients; personal project enquiries are welcome by email, considered case by case and separate from his employer.

## Core Technical Competencies
- CMS & Backend: Deep TYPO3 expertise (v11–v14), PHP 8.x, Python, Node.js, Firebase Auth & Firestore, Laravel, WordPress.
- Frontend Architecture: Vue 3, Nuxt, React, Next.js, TypeScript, Tailwind CSS, GSAP, procedural SVG graphics.
- Search & AI Visibility: Technical SEO, AEO (Answer Engine Optimization), GEO (Generative Engine Optimization), Schema.org JSON-LD structured data, semantic HTML5, Core Web Vitals optimization.
- AI Automation & Data: Real estate AI email assistant automation, ETL data transformation pipelines (300k+ records), RAG assistants.

## Case Studies & Engineering Architecture
${projects
  .map(
    (p) => `### ${p.title}
- Subtitle: ${p.subtitle}
- URL: ${identity.url}/work/${p.slug}/
- Live Demo: ${p.liveUrl || "Client platform"}
- Role: ${p.role || "Lead Platform Engineer"}
- Technologies: ${p.technologies.join(", ")}
- Flow: ${p.flow.join(" → ")}
- Challenge: ${p.challenge}
- Approach: ${p.approach}
- Results: ${p.result}
${p.decisions ? `- Key Decisions:\n${p.decisions.map((d) => `  * ${d.title}: ${d.description}`).join("\n")}` : ""}
- Search Architecture: ${p.searchArchitecture || "Structured schema.org graph and page metadata."}
`,
  )
  .join("\n")}

## Lab Experiments
### Animated Mascot Lab (Strobi)
- URL: ${identity.url}/lab/mascot/
- Description: Procedural SVG character engine and 20-minute step-by-step implementation guide.
- Technology: 100% vector SVG and native CSS keyframes (< 4KB payload, zero external runtime libraries, zero layout shift).
- Features: 23 animated moods (idle, waking, happy, excited, curious, thinking, celebrate, drowsy, sleeping), natural periodic blinking, sleep timer, reduced-motion accessibility.
- Companion AI: Grounded RAG chatbot connected to Cloudflare Workers AI (@cf/meta/llama-3.1-8b-instruct) with streaming responses, visual mood synchronization, dual-layer sliding window IP rate limiting (10 req/min), and client cooldown.

### Free Custom Domain Email with Cloudflare & Gmail
- URL: ${identity.url}/lab/custom-domain-email/
- Description: Step-by-step fieldguide to setting up professional custom domain email (hello@yourdomain.com) for $0/mo forever without paying $72+/year for Google Workspace.
- Architecture: Cloudflare Email Routing handles inbound MX routing and anti-spam; forwards to personal Gmail. Outbound mail sends via Gmail SMTP (smtp.gmail.com:587) with a dedicated Google App Password.
- Security: Combined SPF (include:_spf.mx.cloudflare.net include:_spf.google.com) and DMARC enforcement (p=none / p=quarantine) for 10/10 deliverability.

### Free LLM Models in Google Antigravity
- URL: ${identity.url}/lab/antigravity-free-llm-models/
- Description: Complete setup guide. Option 1: personal Gemini API key in Antigravity Settings > Models > API Keys. Option 2: FreeLLMAPI (pools free provider keys behind one OpenAI-compatible endpoint, desktop 127.0.0.1:31415/v1, Docker localhost:3001/v1) plus agy-byom local gateway (127.0.0.1:24180) to add Qwen, Llama, Nemotron and other free models to the picker. Includes copy-paste commands, verification, troubleshooting and free-tier limits.

### TYPO3 CRM Integration / TYPO3-CRM-Schnittstelle
- URL: ${identity.url}/lab/typo3-crm-integration/ (English), ${identity.url}/de/typo3-crm-schnittstelle/ (Deutsch)
- Example repository: https://github.com/70ayush-dev/typo3-crm-integration — clone with: git clone https://github.com/70ayush-dev/typo3-crm-integration.git
- Description: Provider-neutral TYPO3 CRM integration pattern for HubSpot, Salesforce, Pipedrive and custom CRMs, extending to ERP and DAM systems. Save leads in TYPO3 first, sync via REST API with environment-variable API keys, retry failures with the TYPO3 Scheduler, verify inbound webhooks with HMAC signatures, and keep GDPR/DSGVO data minimisation, AVV/DPA and retention rules in the design. TYPO3 v11-v14.

### TYPO3 Upgrade & Migration / TYPO3 Update & Migration
- URL: ${identity.url}/lab/typo3-upgrade-migration/ (English), ${identity.url}/de/typo3-update-migration/ (Deutsch)
- Description: TYPO3 upgrade from v11/v12 to v13/v14 LTS: PHP 8.2-8.5 and database requirements, PHP-first overlap strategy, extension and deprecation audit with composer why-not, staged Composer update, upgrade wizards, database schema compare, editor testing and go-live checklist with rollback.

### TYPO3 Schema / SEO AEO GEO / Search Tools Series
- Schema JSON-LD: ${identity.url}/lab/typo3-schema-json-ld/ (EN), ${identity.url}/de/typo3-schema-json-ld/ (DE) — EXT:schema brotkrueml/schema, Organization/Article/FAQ/Breadcrumb, Rich Results validation.
- SEO, AEO & GEO: ${identity.url}/lab/typo3-seo-aeo-geo/ (EN), ${identity.url}/de/typo3-seo-aeo-geo/ (DE) — EXT:seo, cs_seo, sitemap, hreflang, canonicals, llms.txt, citable content.
- Search Console, Bing, Yandex, IndexNow, Analytics: ${identity.url}/lab/typo3-search-console-indexnow/ (EN), ${identity.url}/de/typo3-search-console-indexnow/ (DE) — verification, sitemap submission, IndexNow key file and pings, consent-first GA.
- TYPO3 MCP server: ${identity.url}/lab/typo3-mcp-server/ — connect AI agents to TYPO3 safely, read-only first, stage-only workspace drafts, least-privilege backend user, tool allowlist, scoped tokens, prompt-injection care.
- TYPO3 AI chatbot RAG citations: ${identity.url}/lab/typo3-ai-chatbot-rag-citations/ — hybrid retrieval, grounded answers, citation and exact-number validation in PHP, verified-question evaluation, GDPR notes.
- TYPO3 llms.txt: ${identity.url}/lab/typo3-llms-txt-guide/ — curated llms.txt via static file, site-configuration route or extension, validation, llms-full.txt, honest Google and AI crawler evidence.
- TYPO3 Content Blocks: ${identity.url}/lab/typo3-content-blocks-guide/ — editor-friendly elements from config.yaml plus Fluid, field reuse, collections, backend previews, migration from hand-written TCA.
- Headless TYPO3 Nuxt/Vue: ${identity.url}/lab/headless-typo3-nuxt-vue/ — EXT:headless JSON API, Nuxt SSR/SSG, SEO metadata, editor preview, layered caching and publish invalidation.
- PHP AI agents in production: ${identity.url}/lab/php-ai-agents-in-production/ — typed least-privilege tools, queued runs, guardrails outside the model, pre-call budget checks, audit logs, evaluation sets.
- TYPO3 accessibility BFSG: ${identity.url}/lab/typo3-accessibility-bfsg-guide/ (EN), ${identity.url}/de/typo3-barrierefreiheit-bfsg/ (DE) — BFSG/EAA since 28 June 2025, e-commerce consumer services, microenterprise exemption under 10 staff EUR 2 million, WCAG 2.1 AA EN 301 549, WCAG 2.2 AA forward target, Fluid landmarks skip link focus contrast, axe WAVE Lighthouse pa11y, a11y_by_default backend checker, Annex 3 statement MLBF, overlay widget not compliance.
- Antigravity Limit Over? Free LLM API Alternatives: ${identity.url}/lab/antigravity-limit-free-llm-alternatives/ — Antigravity limit finished? Best free LLM APIs for coding in 2027: Gemini, OpenRouter, Groq, Cerebras and GitHub Models, with limits and setup. Keywords: Antigravity limit, free LLM API, Gemini API free tier, OpenRouter free models, Groq free tier, Cerebras free trial, GitHub Models retired, OpenCode, Cline, Continue.
- TYPO3 AI Agent Skills: AGENTS.md & SKILL.md Guide: ${identity.url}/lab/typo3-ai-agent-skills/ — TYPO3 skills for AI coding agents: AGENTS.md and SKILL.md examples for upgrades, extensions, TCA, Fluid and testing, plus MCP context that works. Keywords: TYPO3 AI agent skills, AGENTS.md TYPO3, SKILL.md, Claude Code skills TYPO3, Cursor rules TYPO3, TYPO3 MCP, AI coding agent TYPO3.
- TYPO3-KI-Agent-Skills: AGENTS.md & SKILL.md: ${identity.url}/de/typo3-ki-agent-skills/ — TYPO3-Skills für KI-Coding-Agenten: AGENTS.md- und SKILL.md-Beispiele für Updates, Extensions, TCA, Fluid und Tests, plus MCP-Kontext, der funktioniert. Keywords: TYPO3 KI Agent Skills, AGENTS.md TYPO3, SKILL.md, Claude Code Skills TYPO3, TYPO3 MCP, KI Coding Agent TYPO3.
- TYPO3 AI Extensions & Plugins: The Real List 2027: ${identity.url}/lab/typo3-ai-extensions-plugins/ — Real TYPO3 AI extensions and plugins in 2027: MCP, chatbot/RAG, translation, alt text and content tools with install commands, costs and cautions. Keywords: TYPO3 AI extensions, TYPO3 AI plugins, TYPO3 MCP extension, TYPO3 chatbot RAG, TYPO3 DeepL translation, TYPO3 alt text AI, ai-suite TYPO3, nr-llm.
- TYPO3-KI-Extensions & Plugins: Die echte Liste 2027: ${identity.url}/de/typo3-ki-extensions-plugins/ — Echte TYPO3-KI-Extensions und Plugins 2027: MCP, Chatbot/RAG, Übersetzung, Alt-Text und Content-Tools mit Install-Befehlen, Kosten und Warnungen. Keywords: TYPO3 KI Extensions, TYPO3 KI Plugins, TYPO3 MCP Extension, TYPO3 Chatbot RAG, TYPO3 DeepL Übersetzung, TYPO3 Alt-Text KI, ai-suite TYPO3.
- DeepSeek Harness (dsh): Setup, Cost & TYPO3 Use: ${identity.url}/lab/deepseek-harness-guide/ — DeepSeek Harness (dsh) guide: what DeepSeek AI open-source agent harness is, npx setup, API cost, MCP import, safety and TYPO3 use with skills. Keywords: DeepSeek Harness, dsh, DeepSeek agent harness, deepseek-ai deepseek-harness, Cordis plugins, DeepSeek API cost, MCP import, TYPO3 AI agent.
- TinyASR vs Whisper: 35 MB Offline Speech Model Guide: ${identity.url}/lab/tinyasr-vs-whisper-guide/ — TinyASR vs Whisper compared: Telegram 35 MB offline speech packs for 75 languages incl Hindi, size, speed, WER, licence, self-hosting and TYPO3 use. Keywords: TinyASR, Telegram TinyASR, TinyASR vs Whisper, offline speech recognition, Hindi speech to text, Whisper tiny base small medium large, self-hosted ASR, TYPO3 transcription.
- SEO, AEO & GEO Complete Setup: ${identity.url}/lab/seo-aeo-geo-complete-setup/ — Search Console domain verification, consent-first GA4 and Clarity, Bing import, Yandex meta tag, IndexNow key file and pings. German: ${identity.url}/de/seo-aeo-geo-komplett-setup/.
- Search Console Regex Long-Tail Hack: ${identity.url}/lab/google-search-console-regex-long-tail-hack/ — regex for eight-plus-word queries over 16 months, page-choice check, adding the missing answer from first-hand experience. German: ${identity.url}/de/google-search-console-regex-long-tail/.
- AS Freelancer Theme for TYPO3 v14: ${identity.url}/lab/as-freelancer-theme-typo3/ — Ayush's open-source TYPO3 v14 freelancer portfolio theme, extension key as_freelancer_theme, Composer package as-labs/as-freelancer-theme (Packagist https://packagist.org/packages/as-labs/as-freelancer-theme), TER https://extensions.typo3.org/extension/as_freelancer_theme, GitHub https://github.com/70ayush-dev/as_freelancer_theme. Camino-style demo import 7 pages/35 elements, 8 custom elements plus Section/Grid containers, site settings, EN/DE XLF, dark mode, GSAP/ScrollTrigger/Lenis local no CDN, split minified CSS, Person/ProfessionalService/FAQ/Breadcrumb schema, llms.txt endpoint, WCAG 2.2 AA/BFSG oriented. Tested TYPO3 14.3.14 SQLite; MySQL/MariaDB, German frontend and contact form not yet fully tested. German: ${identity.url}/de/as-freelancer-theme-typo3/.
- Bing Webmaster Tools and AI visibility: ${identity.url}/lab/bing-webmaster-tools-ai-visibility/ — import from Google Search Console (auto-verified, sitemaps, ~48h data), Recommendations fixes for long titles/H1/alt text/meta descriptions, IndexNow key file and URL pings (received is not indexed, Google does not participate), AI Performance report citations in Microsoft Copilot and Bing AI summaries (citations not clicks, ChatGPT not listed), allow Bingbot and OAI-SearchBot. German: ${identity.url}/de/bing-webmaster-tools-ki-sichtbarkeit/.
- TYPO3-Freelancer beauftragen (Deutsch): ${identity.url}/de/typo3-entwickler/ — TYPO3 v11-v14 Extensions, Upgrades, CRM-Schnittstellen, PHP-Entwicklung aus Indien, remote für Deutschland/Europa, FAQ und Kontakt auf Deutsch. English: /hire-typo3-developer/.
- TYPO3 extension testing automation: ${identity.url}/lab/typo3-extension-testing-automation/ (EN), ${identity.url}/de/typo3-extension-tests-automatisieren/ (DE) — typo3/testing-framework 8.x for TYPO3 v12/v13, 9.x for v13/v14, PHPUnit unit tests, FunctionalTestCase CSV fixtures importCSVDataSet, make:testenv kickstarter scaffolding, mocked APIs, PHPStan, DDEV, GitHub Actions matrix.
- TYPO3 multilingual and hreflang: ${identity.url}/lab/typo3-multilingual-hreflang-guide/ — one page tree, site config languages en/de, languageId, base /de/, strict fallback, reciprocal hreflang x-default, self-referencing canonical, translated slugs and metadata, sitemap alternates, language menu, doorway pages location variants.
- TYPO3 forms spam protection and GDPR: ${identity.url}/lab/typo3-forms-spam-protection-gdpr/ — honeypot, time trap, rate limiting, Powermail spam shield and double opt-in, EXT:form honeypot, captcha consent and third-party transfer, consent proof timestamp and text version, privacy notice, submission retention deletion.
- TYPO3 security hardening: ${identity.url}/lab/typo3-security-hardening-checklist/ — supported version, security advisories, BE.requireMfa, least-privilege backend groups, Install Tool lockdown, trustedHostsPattern, composer audit, HTTPS HSTS CSP headers, upload and fileadmin rules, CSRF and form validation, backups and Status Report monitoring.
- TYPO3 performance and Core Web Vitals: ${identity.url}/lab/typo3-performance-core-web-vitals/ — LCP/INP/CLS thresholds at p75, page cache and TTFB, no_cache/USER_INT audit, f:image srcset and fetchpriority, layout-shift prevention, JavaScript and third-party cost, CDN headers.
- Upgrade tools: Extension Scanner (built in), TYPO3 Rector ssch/typo3-rector for PHP, TYPO3 Fractor a9f/typo3-fractor for TypoScript/Fluid/YAML — existing maintained tools, dry-run and review, never on production.

## Frequently Asked Questions (FAQs)
${faqs.map(([q, a]) => `### Q: ${q}\nA: ${a}`).join("\n\n")}
`;

await writeFile("dist/llms-full.txt", fullKnowledgeMarkdown);
await writeFile("client/public/llms-full.txt", fullKnowledgeMarkdown);

// Structured RAG Chunks JSON Index
const ragChunks = [
  {
    id: "identity",
    title: "About Ayush Singh & Contact Details",
    url: `${identity.url}/`,
    content: `Ayush Singh is a Web Platform Engineer based in ${identity.location}. Specializing in TYPO3, PHP, Vue/Nuxt, SEO, AEO, and AI workflows. Email: ${identity.email}, LinkedIn: ${identity.linkedin}, GitHub: ${identity.github}.`,
    keywords: ["ayush", "contact", "email", "location", "hire", "linkedin", "github", "bio", "about", "who"],
  },
  {
    id: "hire-typo3-developer",
    title: "Hire a TYPO3 Developer — Ayush Singh",
    url: `${identity.url}/hire-typo3-developer/`,
    content:
      "Ayush Singh is a TYPO3 freelancer and PHP developer based in Bhavnagar, Gujarat, India, working remotely for Germany, Europe and globally. TYPO3 v11-v14 extensions, migrations, CRM integration, Content Blocks, PHP development, AI/RAG automation, technical SEO/AEO/GEO. Currently a PHP & TYPO3 Developer at NET2TYPO Web Services; 3+ years of experience with European clients. Personal project enquiries are welcome by email, considered case by case and separate from his employer.",
    keywords: ["hire", "typo3", "freelancer", "developer", "php", "bhavnagar", "gujarat", "india", "remote", "germany", "europe", "ayush", "singh"],
  },
  {
    id: "skills",
    title: "Core Technical Stack & Engineering Skills",
    url: `${identity.url}/#engineering`,
    content: "Core stack includes TYPO3 (v11–v14), PHP 8.x, Vue, Nuxt, React, Next.js, TypeScript, Python, Node.js, Tailwind CSS, Firebase, Technical SEO, AEO, GEO, and automated AI data pipelines.",
    keywords: ["skills", "stack", "technologies", "tech", "tools", "typo3", "vue", "nuxt", "react", "php", "python"],
  },
  {
    id: "search-visibility",
    title: "Search & AI Visibility (SEO, AEO, GEO)",
    url: `${identity.url}/#search`,
    content: "Engineers platforms for both traditional search engines (Google, Bing) and AI answer engines (Perplexity, ChatGPT, Claude). Implements JSON-LD schema graphs, semantic HTML, and curated llms.txt.",
    keywords: ["seo", "aeo", "geo", "search", "schema", "llms", "visibility", "rankings", "google"],
  },
  ...projects.map((p) => ({
    id: p.slug,
    title: p.title,
    url: `${identity.url}/work/${p.slug}/`,
    content: `${p.title} (${p.subtitle}): ${p.description} Technologies: ${p.technologies.join(", ")}. Flow: ${p.flow.join(" → ")}. Challenge: ${p.challenge} Approach: ${p.approach} Result: ${p.result}`,
    keywords: [p.slug, ...p.title.toLowerCase().split(" "), ...p.technologies.map((t) => t.toLowerCase())],
  })),
  {
    id: "mascot-lab",
    title: "Animated Mascot Lab (Strobi) & Free Cloudflare Workers AI",
    url: `${identity.url}/lab/mascot/`,
    content: "Strobi is a procedural SVG companion with 23 animated moods, 0 external runtime libraries, 100% vector SVG, and an integrated free RAG chatbot powered by Cloudflare Workers AI with Llama 3.1 8B Instruct, mood synchronization, and dual-layer rate limiting.",
    keywords: ["mascot", "strobi", "animation", "svg", "lab", "avatar", "moods", "character", "chatbot", "ai", "cloudflare", "llama", "rate-limit"],
  },
  {
    id: "custom-domain-email",
    title: "Free Custom Domain Email with Cloudflare & Gmail Guide",
    url: `${identity.url}/lab/custom-domain-email/`,
    content: "Complete guide to getting professional custom domain email (hello@yourdomain.com) for $0/year using Cloudflare Email Routing and Gmail SMTP with App Passwords. Includes SPF, DKIM, and DMARC deliverability hardening.",
    keywords: ["email", "domain", "cloudflare", "gmail", "smtp", "free", "routing", "dmarc", "spf", "mx", "custom"],
  },
  {
    id: "antigravity-free-llm-models",
    title: "Free LLM Models in Google Antigravity: Complete Setup",
    url: `${identity.url}/lab/antigravity-free-llm-models/`,
    content: "Add free LLM models to Google Antigravity: use a personal Gemini API key from Google AI Studio, or connect FreeLLMAPI plus the agy-byom local gateway to add Qwen, Llama, Nemotron and other free provider models to the picker, with copy-paste commands and troubleshooting.",
    keywords: ["antigravity", "freellmapi", "agy-byom", "free", "llm", "api", "byok", "gemini", "openrouter", "model", "picker", "qwen", "llama"],
  },
  {
    id: "typo3-crm-integration",
    title: "TYPO3 CRM Integration Guide / TYPO3-CRM-Schnittstelle",
    url: `${identity.url}/lab/typo3-crm-integration/`,
    content: "TYPO3 CRM integration step by step: cloneable example extension at github.com/70ayush-dev/typo3-crm-integration, queue-and-retry lead sync via REST APIs for HubSpot, Salesforce and custom CRMs, HMAC-signed webhooks, scheduler retries, ERP/DAM patterns and GDPR notes. German version: /de/typo3-crm-schnittstelle/.",
    keywords: ["typo3", "crm", "integration", "schnittstelle", "erp", "dam", "hubspot", "salesforce", "webhook", "scheduler", "gdpr", "dsgvo"],
  },
  {
    id: "typo3-upgrade-migration",
    title: "TYPO3 Upgrade & Migration Guide / TYPO3 Update & Migration",
    url: `${identity.url}/lab/typo3-upgrade-migration/`,
    content: "TYPO3 upgrade from v11/v12 to v13/v14 LTS step by step: PHP 8.2-8.5 requirements, PHP-first overlap, extension audit with composer why-not, staged Composer update, upgrade wizards, database schema update, testing and go-live checklist. German version: /de/typo3-update-migration/.",
    keywords: ["typo3", "upgrade", "migration", "update", "v11", "v12", "v13", "v14", "php", "composer", "wizard"],
  },
  { id:"typo3-schema-json-ld", title:"TYPO3 Schema JSON-LD Guide", url:`${identity.url}/lab/typo3-schema-json-ld/`, content:"TYPO3 structured data with EXT:schema (brotkrueml/schema): Organization, WebSite, BreadcrumbList, Article, FAQPage JSON-LD, Admin Panel and Rich Results validation, rating markup caution. German: /de/typo3-schema-json-ld/.", keywords:["typo3","schema","json-ld","structured","data","ext:schema","faq"] },
  { id:"typo3-seo-aeo-geo", title:"TYPO3 SEO, AEO & GEO Guide", url:`${identity.url}/lab/typo3-seo-aeo-geo/`, content:"TYPO3 SEO AEO GEO: core EXT:seo fields, canonical, hreflang, XML sitemap, cs_seo editor tools, EXT:schema structured data, llms.txt and citable content for search and AI engines. German: /de/typo3-seo-aeo-geo/.", keywords:["typo3","seo","aeo","geo","sitemap","hreflang","llms"] },
  { id:"typo3-mcp-server", title:"TYPO3 MCP Server Guide", url:`${identity.url}/lab/typo3-mcp-server/`, content:"Connect AI agents to TYPO3 safely with an MCP server: read-only tools first, stage-only workspace drafts, least-privilege backend user, tool allowlist with no publish or delete tools, scoped revocable tokens, prompt-injection care and verification tests.", keywords:["typo3","mcp","model","context","protocol","ai","agent","workspace","draft"] },
  { id:"typo3-ai-chatbot-rag-citations", title:"TYPO3 AI Chatbot with RAG and Citations Guide", url:`${identity.url}/lab/typo3-ai-chatbot-rag-citations/`, content:"TYPO3 AI chatbot with RAG and citations: chunk published content with source metadata, hybrid keyword-plus-vector retrieval with reranking, grounded answers, PHP citation and exact-number validation, honest fallback, verified-question evaluation and GDPR notes.", keywords:["typo3","ai","chatbot","rag","citations","retrieval","vector","hybrid","gdpr"] },
  { id:"typo3-llms-txt-guide", title:"TYPO3 llms.txt Guide", url:`${identity.url}/lab/typo3-llms-txt-guide/`, content:"TYPO3 llms.txt guide: curated Markdown map at /llms.txt, static file or site-configuration static route or extension, validation of status content type and canonical links, llms-full.txt, honest evidence that Google Search ignores llms.txt.", keywords:["typo3","llms.txt","ai","search","visibility","llms-full","crawler"] },
  { id:"typo3-content-blocks-guide", title:"TYPO3 Content Blocks Guide", url:`${identity.url}/lab/typo3-content-blocks-guide/`, content:"TYPO3 Content Blocks: editor-friendly content elements from one config.yaml plus Fluid template, generated TCA and wizard registration, field reuse, collections, backend previews, migration from hand-written TCA or Mask.", keywords:["typo3","content","blocks","elements","tca","fluid","editor","preview"] },
  { id:"headless-typo3-nuxt-vue", title:"Headless TYPO3 with Nuxt/Vue Guide", url:`${identity.url}/lab/headless-typo3-nuxt-vue/`, content:"Headless TYPO3 with Nuxt/Vue: EXT:headless JSON API, SSR SSG rendering, SEO metadata in first HTML, protected editor workspace preview, layered caching routeRules and publish webhook invalidation.", keywords:["headless","typo3","nuxt","vue","api","json","preview","caching","seo"] },
  { id:"php-ai-agents-in-production", title:"PHP AI Agents in Production Guide", url:`${identity.url}/lab/php-ai-agents-in-production/`, content:"PHP AI agents in production for TYPO3 and PHP developers: typed least-privilege tools, queued runs with timeouts retries and idempotency, guardrails enforced outside the model, prompt injection care, pre-call budget and cost control, audit logs and evaluation sets.", keywords:["php","ai","agents","production","tools","queues","guardrails","cost","typo3"] },
  { id:"typo3-multilingual-hreflang-guide", title:"TYPO3 Multilingual and hreflang Guide", url:`${identity.url}/lab/typo3-multilingual-hreflang-guide/`, content:"TYPO3 multilingual hreflang English German EN DE site configuration languages fallback strict x-default canonical translated slugs metadata sitemap language menu doorway pages one tree translations.", keywords:["typo3","multilingual","hreflang","x-default","fallback","canonical","doorway","translation","deutsch"] },
  { id:"typo3-forms-spam-protection-gdpr", title:"TYPO3 Forms Spam Protection and GDPR", url:`${identity.url}/lab/typo3-forms-spam-protection-gdpr/`, content:"TYPO3 forms spam protection GDPR honeypot time trap rate limit Powermail spam shield double opt-in consent legal basis privacy notice reCAPTCHA Friendly Captcha Turnstile data transfer submission retention deletion data minimisation.", keywords:["typo3","forms","spam","honeypot","gdpr","consent","double opt-in","powermail","captcha","retention"] },
  { id:"typo3-security-hardening-checklist", title:"TYPO3 Security Hardening Checklist for 2027", url:`${identity.url}/lab/typo3-security-hardening-checklist/`, content:"TYPO3 security hardening checklist 2027: supported version security advisories patching, backend MFA requireMfa least privilege user groups login rate limit, Install Tool ENABLE_INSTALL_TOOL trustedHostsPattern displayErrors secrets, extensions composer audit, HTTPS HSTS CSP Content Security Policy headers, uploads fileadmin permissions, forms CSRF validation escaping, backups restore test monitoring Status Report.", keywords:["typo3","security","hardening","mfa","backend","csp","install tool","extensions","backups","checklist"] },
  { id:"typo3-performance-core-web-vitals", title:"TYPO3 Performance and Core Web Vitals Guide", url:`${identity.url}/lab/typo3-performance-core-web-vitals/`, content:"TYPO3 performance and Core Web Vitals checklist: LCP INP CLS thresholds, field data vs Lighthouse, page cache TTFB no_cache USER_INT OPcache, hero image srcset WebP AVIF fetchpriority lazy loading, CLS dimensions aspect-ratio font-display, INP JavaScript third parties, CSS fonts, CDN Cache-Control headers.", keywords:["typo3","performance","core web vitals","cache","ttfb","lcp","cls","inp","images","speed"] },
  { id:"typo3-search-console-indexnow", title:"TYPO3 Search Console, Bing, Yandex & IndexNow", url:`${identity.url}/lab/typo3-search-console-indexnow/`, content:"Connect TYPO3 to Google Search Console, Bing Webmaster, Yandex Webmaster, IndexNow key file and URL pings, and consent-first Google Analytics. German: /de/typo3-search-console-indexnow/.", keywords:["typo3","search","console","bing","yandex","indexnow","analytics"] },
  { id:"typo3-extension-testing-automation", title:"Automate TYPO3 Extension Testing Guide", url:`${identity.url}/lab/typo3-extension-testing-automation/`, content:"Automate TYPO3 extension testing: vendor/bin/typo3 make:testenv friendsoftypo3/kickstarter scaffolding vs composer require typo3/testing-framework ^9.3.0 TYPO3 v13 v14 only, 8.x v12, 8.x TYPO3 v12 v13 PHPUnit 10 11, 9.x TYPO3 v13 v14 PHPUnit 11 12 13, unit tests pure logic, functional tests FunctionalTestCase CSV fixtures importCSVDataSet assertCSVDataSet, mocked external APIs, PHPStan cs-fixer Extension Scanner, DDEV, GitHub Actions TYPO3 PHP matrix, Playwright Codeception acceptance. German: /de/typo3-extension-tests-automatisieren/.", keywords:["typo3","make:testenv","kickstarter","testing","framework","phpunit","functional","unit","fixtures","ci","github actions","ddev"] },
  { id:"typo3-accessibility-bfsg-guide", title:"TYPO3 Accessibility & BFSG Guide", url:`${identity.url}/lab/typo3-accessibility-bfsg-guide/`, content:"TYPO3 accessibility BFSG European Accessibility Act EAA since 28 June 2025 e-commerce consumer contract online shop booking microenterprise exemption fewer than 10 employees EUR 2 million WCAG 2.1 AA EN 301 549 WCAG 2.2 AA Fluid templates landmarks skip link keyboard focus contrast 4.5 form labels alt text axe WAVE Lighthouse pa11y a11y_by_default Annex 3 accessibility statement MLBF fines overlay widget not compliance. German: /de/typo3-barrierefreiheit-bfsg/.", keywords:["typo3","accessibility","bfsg","barrierefreiheit","eaa","wcag","en 301 549","axe","pa11y"] },
  { id:"antigravity-limit-free-llm-alternatives", title:"Antigravity Limit Over? Free LLM API Alternatives", url:`${identity.url}/lab/antigravity-limit-free-llm-alternatives/`, content:"Antigravity limit finished? Best free LLM APIs for coding in 2027: Gemini, OpenRouter, Groq, Cerebras and GitHub Models, with limits and setup. Antigravity limit, free LLM API, Gemini API free tier, OpenRouter free models, Groq free tier, Cerebras free trial, GitHub Models retired, OpenCode, Cline, Continue", keywords:["Antigravity limit", "free LLM API", "Gemini API free tier", "OpenRouter free models", "Groq free tier", "Cerebras free trial", "GitHub Models retired", "OpenCode"] },
  { id:"typo3-ai-agent-skills", title:"TYPO3 AI Agent Skills: AGENTS.md & SKILL.md Guide", url:`${identity.url}/lab/typo3-ai-agent-skills/`, content:"TYPO3 skills for AI coding agents: AGENTS.md and SKILL.md examples for upgrades, extensions, TCA, Fluid and testing, plus MCP context that works. TYPO3 AI agent skills, AGENTS.md TYPO3, SKILL.md, Claude Code skills TYPO3, Cursor rules TYPO3, TYPO3 MCP, AI coding agent TYPO3", keywords:["TYPO3 AI agent skills", "AGENTS.md TYPO3", "SKILL.md", "Claude Code skills TYPO3", "Cursor rules TYPO3", "TYPO3 MCP", "AI coding agent TYPO3"] },
  { id:"typo3-ki-agent-skills", title:"TYPO3-KI-Agent-Skills: AGENTS.md & SKILL.md", url:`${identity.url}/de/typo3-ki-agent-skills/`, content:"TYPO3-Skills für KI-Coding-Agenten: AGENTS.md- und SKILL.md-Beispiele für Updates, Extensions, TCA, Fluid und Tests, plus MCP-Kontext, der funktioniert. TYPO3 KI Agent Skills, AGENTS.md TYPO3, SKILL.md, Claude Code Skills TYPO3, TYPO3 MCP, KI Coding Agent TYPO3", keywords:["TYPO3 KI Agent Skills", "AGENTS.md TYPO3", "SKILL.md", "Claude Code Skills TYPO3", "TYPO3 MCP", "KI Coding Agent TYPO3"] },
  { id:"typo3-ai-extensions-plugins", title:"TYPO3 AI Extensions & Plugins: The Real List 2027", url:`${identity.url}/lab/typo3-ai-extensions-plugins/`, content:"Real TYPO3 AI extensions and plugins in 2027: MCP, chatbot/RAG, translation, alt text and content tools with install commands, costs and cautions. TYPO3 AI extensions, TYPO3 AI plugins, TYPO3 MCP extension, TYPO3 chatbot RAG, TYPO3 DeepL translation, TYPO3 alt text AI, ai-suite TYPO3, nr-llm", keywords:["TYPO3 AI extensions", "TYPO3 AI plugins", "TYPO3 MCP extension", "TYPO3 chatbot RAG", "TYPO3 DeepL translation", "TYPO3 alt text AI", "ai-suite TYPO3", "nr-llm"] },
  { id:"typo3-ki-extensions-plugins", title:"TYPO3-KI-Extensions & Plugins: Die echte Liste 2027", url:`${identity.url}/de/typo3-ki-extensions-plugins/`, content:"Echte TYPO3-KI-Extensions und Plugins 2027: MCP, Chatbot/RAG, Übersetzung, Alt-Text und Content-Tools mit Install-Befehlen, Kosten und Warnungen. TYPO3 KI Extensions, TYPO3 KI Plugins, TYPO3 MCP Extension, TYPO3 Chatbot RAG, TYPO3 DeepL Übersetzung, TYPO3 Alt-Text KI, ai-suite TYPO3", keywords:["TYPO3 KI Extensions", "TYPO3 KI Plugins", "TYPO3 MCP Extension", "TYPO3 Chatbot RAG", "TYPO3 DeepL Übersetzung", "TYPO3 Alt-Text KI", "ai-suite TYPO3"] },
  { id:"deepseek-harness-guide", title:"DeepSeek Harness (dsh): Setup, Cost & TYPO3 Use", url:`${identity.url}/lab/deepseek-harness-guide/`, content:"DeepSeek Harness (dsh) guide: what DeepSeek AI open-source agent harness is, npx setup, API cost, MCP import, safety and TYPO3 use with skills. DeepSeek Harness, dsh, DeepSeek agent harness, deepseek-ai deepseek-harness, Cordis plugins, DeepSeek API cost, MCP import, TYPO3 AI agent", keywords:["DeepSeek Harness", "dsh", "DeepSeek agent harness", "deepseek-ai deepseek-harness", "Cordis plugins", "DeepSeek API cost", "MCP import", "TYPO3 AI agent"] },
  { id:"tinyasr-vs-whisper-guide", title:"TinyASR vs Whisper: 35 MB Offline Speech Model Guide", url:`${identity.url}/lab/tinyasr-vs-whisper-guide/`, content:"TinyASR vs Whisper compared: Telegram 35 MB offline speech packs for 75 languages incl Hindi, size, speed, WER, licence, self-hosting and TYPO3 use. TinyASR, Telegram TinyASR, TinyASR vs Whisper, offline speech recognition, Hindi speech to text, Whisper tiny base small medium large, self-hosted ASR, TYPO3 transcription", keywords:["TinyASR", "Telegram TinyASR", "TinyASR vs Whisper", "offline speech recognition", "Hindi speech to text", "Whisper tiny base small medium large", "self-hosted ASR", "TYPO3 transcription"] },
  { id:"seo-aeo-geo-complete-setup", title:"SEO/AEO/GEO Setup: Search Console, Bing, Yandex, IndexNow", url:`${identity.url}/lab/seo-aeo-geo-complete-setup/`, content:"Add your site to Google Search Console, Google Analytics, Microsoft Clarity, Bing Webmaster Tools, Yandex Webmaster and IndexNow step by step, consent-first. German: /de/seo-aeo-geo-komplett-setup/.", keywords:["search console","bing webmaster","yandex","indexnow","clarity","analytics","aeo","geo"] },
  { id:"google-search-console-regex-long-tail-hack", title:"Search Console Regex: Find Unanswered Long-Tail Questions", url:`${identity.url}/lab/google-search-console-regex-long-tail-hack/`, content:"Regex filter for eight-plus-word queries in 16 months of Google Search Console data to find questions your page shows for but has not answered. German: /de/google-search-console-regex-long-tail/.", keywords:["search console regex","long tail","google seo hack","queries","16 months"] },
  { id:"as-freelancer-theme-typo3", title:"AS Freelancer Theme for TYPO3 v14", url:`${identity.url}/lab/as-freelancer-theme-typo3/`, content:"AS Freelancer Theme is Ayush Singh's open-source TYPO3 v14 freelancer portfolio theme, extension key as_freelancer_theme. Install with composer require as-labs/as-freelancer-theme (Packagist https://packagist.org/packages/as-labs/as-freelancer-theme), from TER https://extensions.typo3.org/extension/as_freelancer_theme, source https://github.com/70ayush-dev/as_freelancer_theme. Camino-style demo import: 7 pages, 35 content elements, site set as/as-freelancer-theme, 8 custom elements plus Section/Grid containers, Site Settings, EN/DE XLF labels, dark mode, GSAP ScrollTrigger Lenis bundled locally no CDN no Google Fonts, split minified CSS, schema JSON-LD, llms.txt endpoint, WCAG BFSG oriented. Tested TYPO3 14.3.14 SQLite; MySQL MariaDB, German frontend and contact form not yet fully tested. German guide: /de/as-freelancer-theme-typo3/.", keywords:["typo3","theme","freelancer","as_freelancer_theme","portfolio","site set","demo import","camino","dark mode","packagist","ter"] },
  { id:"bing-webmaster-tools-ai-visibility", title:"Bing Webmaster Tools Setup: AI Citations & IndexNow", url:`${identity.url}/lab/bing-webmaster-tools-ai-visibility/`, content:"Set up Bing Webmaster Tools for AI search visibility: import a verified site from Google Search Console (auto-verified, sitemaps included, data in about 48 hours), fix Recommendations such as long titles, missing meta descriptions, H1 problems and missing alt text, allow Bingbot and OAI-SearchBot, set up IndexNow with a key file at the site root and ping changed URLs on publish (200 means received, not indexed; Google does not participate), and read the AI Performance report: citations in Microsoft Copilot and Bing AI summaries per page with grounding queries, citations not clicks, ChatGPT not listed by Microsoft. OpenAI says ChatGPT search may share queries with Bing; placement is not guaranteed. German: /de/bing-webmaster-tools-ki-sichtbarkeit/.", keywords:["bing","webmaster tools","indexnow","ai performance","citations","copilot","chatgpt search","oai-searchbot","bingbot","search console import"] },
  ...faqs.map(([q, a], idx) => ({
    id: `faq-${idx}`,
    title: q,
    url: `${identity.url}/#faq`,
    content: `${q} Answer: ${a}`,
    keywords: q.toLowerCase().split(" ").filter((w) => w.length > 3),
  })),
];

await writeFile("dist/chatbot-corpus.json", JSON.stringify(ragChunks, null, 2));
await writeFile("client/src/data/chatbot-knowledge.json", JSON.stringify(ragChunks, null, 2));

console.log(
  `Prerendered ${routes.length} pages, generated llms-full.txt and indexed ${ragChunks.length} RAG chunks.`,
);
