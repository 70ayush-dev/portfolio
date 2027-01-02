export const identity = {
  name: "Ayush Singh",
  role: "Web Platform Engineer",
  url: "https://ayush404.in",
  email: "hello@ayush404.in",
  location: "Bhavnagar, Gujarat, India",
  github: "https://github.com/70ayush-dev",
  linkedin: "https://www.linkedin.com/in/ayush-singh-dev",
  resume: "/resume.pdf",
};
export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  seoDescription?: string;
  technologies: string[];
  flow: string[];
  challenge: string;
  approach: string;
  result: string;
  status?: string;
  searchArchitecture?: string;
  liveUrl?: string;
  image?: string;
  role?: string;
  decisions?: { title: string; description: string }[];
}
export const projects: Project[] = [
  {
    searchArchitecture:
      "Reusable TYPO3 Content Blocks and Nuxt components connect structured content with the frontend. SEO is part of the project scope. This content model supports search-friendly page architecture; project-specific metadata, routing, performance, image optimization and AEO/GEO implementation details are not yet documented here.",
    slug: "typo3-nuxt-platform-rebuild",
    seoDescription:
      "TYPO3 and Nuxt platform rebuild by Ayush Singh: reusable Content Blocks, Vue components, Tailwind layouts and search-ready architecture for a large website.",
    title: "TYPO3 + Nuxt Platform Rebuild",
    subtitle: "Modern TYPO3 + Nuxt platform rebuild",
    description:
      "A large-scale website modernization project combining TYPO3 content architecture with a modern Nuxt/Tailwind frontend.",
    technologies: ["TYPO3", "Nuxt", "Vue", "Tailwind", "Content Blocks", "SEO"],
    flow: ["TYPO3", "Content Blocks", "API / Data", "Nuxt", "Tailwind UI"],
    challenge:
      "Modernize the existing platform while keeping the CMS manageable for editors.",
    approach:
      "Create reusable TYPO3 content structures and map them to reusable Nuxt components across seminar pages, reviews, pricing and responsive layouts.",
    result:
      "A modern frontend architecture with reusable content components and a stronger foundation for future development.",
    decisions: [
      {
        title: "Reusable blocks over one-off pages",
        description:
          "Seminar pages, reviews, pricing and responsive layouts are built from reusable TYPO3 Content Blocks mapped to Nuxt components, so new pages are assembled from proven parts instead of rebuilt each time.",
      },
      {
        title: "Editors keep a manageable CMS",
        description:
          "Modernising the frontend did not mean taking control away from editors. TYPO3 remains where content is structured and maintained, while Nuxt and Tailwind handle presentation.",
      },
      {
        title: "Search architecture from the start",
        description:
          "Structured content and reusable components support search-friendly page architecture. SEO was part of the project scope rather than a layer added after launch.",
      },
      {
        title: "Many page types, one component system",
        description:
          "Seminar pages, review sections and pricing layouts look different to visitors, but they are assembled from the same block and component vocabulary. Keeping one system means a fix or improvement to a component reaches every page type that uses it, instead of being repeated in near-duplicate templates.",
      },
      {
        title: "Responsive behaviour lives in the component",
        description:
          "Each Nuxt component owns how it adapts from desktop to mobile, paired with the Content Block that feeds it. Editors do not need separate mobile content, and layout problems can be traced to one component rather than hunted across individual pages.",
      },
      {
        title: "Modernisation without a content freeze",
        description:
          "Rebuilding the frontend around TYPO3 structures editors already use means content work does not have to stop while the platform changes underneath it. The CMS remains the stable layer; presentation can keep evolving in Nuxt and Tailwind without re-entering or restructuring the content each time.",
      },
    ],
  },
  {
    slug: "fit-with-nishika",
    seoDescription:
      "End-to-end Next.js platform for an Ottawa physiotherapist: service journeys, resources, Body Pattern Check, custom Firebase admin CMS and SEO architecture.",
    title: "Fit with Nishika",
    subtitle: "End-to-end practitioner website & content platform",
    description:
      "A live platform for an Ottawa-based physiotherapist and personal trainer, connecting clear service journeys, movement resources and an interactive educational check-in with a custom admin CMS.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Firebase",
      "Brevo",
      "React Bits",
      "SEO",
    ],
    liveUrl: "https://fitwithnishika.com/",
    image: "/projects/fit-with-nishika.jpg",
    role: "End-to-end design and development — public website, admin CMS, backend APIs, integrations and search architecture.",
    flow: [
      "Next.js / React",
      "Server APIs",
      "Firebase Auth / Firestore",
      "Admin CMS",
      "Published content",
    ],
    challenge:
      "Create a coherent web presence for two distinct services: clinical physiotherapy through the clinic and personal training through a separate enquiry journey. Make educational resources easy to discover and give the practitioner tools to maintain the site.",
    approach:
      "Built the platform in Next.js, React and TypeScript, with responsive interfaces and React Bits interactions. Connected a custom admin CMS to Firebase Authentication and Firestore through server APIs. Implemented enquiry and guide workflows, content publishing and configurable email integration.",
    decisions: [
      {
        title: "Distinct service journeys",
        description:
          "Separate clinical booking links from personal-training enquiries, with dedicated service pages and clear next steps.",
      },
      {
        title: "Custom content management",
        description:
          "Authenticated admin editors manage resources, services, training offers, guide settings and media. Server-side content filtering and sanitization govern what reaches public pages.",
      },
      {
        title: "Educational check-in",
        description:
          "Built a multi-step Body Pattern Check with a direct PDF download and optional email delivery. The guide is educational and shared, rather than presented as a diagnosis or personalized treatment plan.",
      },
      {
        title: "Backend & email workflows",
        description:
          "Implemented server routes for enquiries, submissions and subscribers, with separate marketing consent and unsubscribe handling. Brevo integration supports email delivery and admin delivery statistics; actual sending depends on configuration.",
      },
      {
        title: "Interactive frontend",
        description:
          "Built responsive service and resource interfaces with React Bits components, GSAP and motion effects, including an interactive practitioner badge.",
      },
      {
        title: "Indexing and caching as engineering work",
        description:
          "After launch the platform was audited and tightened for search: the sitemap was cleaned to canonical, valuable URLs, articles and service pages were interlinked, titles and meta descriptions were brought into range, and pages moved to incremental static regeneration so public content is served from cache and refreshed in the background instead of being rebuilt on every visit.",
      },
    ],
    searchArchitecture:
      "Implemented page-specific metadata, canonical URLs and social previews; JSON-LD for the practitioner, website, services, articles, breadcrumbs and visible FAQs; resource URLs and a dynamic XML sitemap; and robots directives. Consistent practitioner identity, author information, clear service relationships and question-based content give search and answer systems explicit context. These are implemented foundations for SEO, AEO and GEO, without claimed ranking or AI-citation gains.",
    result:
      "Launched a complete public website with service-specific journeys, an educational resource library and a guided check-in, supported by a custom admin CMS and backend workflows. The case study documents delivered functionality; traffic, conversion and search-visibility improvements have not been measured here.",
  },
  {
    slug: "typo3-ai-chatbot",
    seoDescription:
      "TYPO3 AI chatbot by Ayush Singh using RAG, content indexing and vector search so visitors can ask questions and get answers grounded in CMS content.",
    title: "TYPO3 AI Chatbot",
    subtitle: "RAG-powered AI assistant for TYPO3",
    description:
      "An AI assistant designed to bring intelligent search and conversational access to TYPO3 content.",
    technologies: ["TYPO3", "PHP", "AI", "RAG", "LLM", "Vector Search"],
    flow: [
      "TYPO3 Content",
      "Content Indexing",
      "Knowledge Base",
      "Retrieval",
      "LLM",
      "AI Assistant",
    ],
    challenge:
      "Traditional website search often requires users to know exactly what they are looking for.",
    approach:
      "Connect TYPO3 content indexing and retrieval with an AI provider and a frontend chat interface, allowing questions in natural language.",
    result:
      "A retrieval-based approach to conversational access to CMS content.",
    searchArchitecture:
      "The same structured TYPO3 content that powers normal pages feeds the index, so the assistant and the website describe the same material in the same words. That consistency is an architectural property of the design; answer quality depends on indexing and retrieval tuning, and no accuracy figures are claimed here.",
    decisions: [
      {
        title: "Retrieval before generation",
        description:
          "Answers are grounded in indexed TYPO3 content rather than generated from the model alone. The flow first retrieves relevant CMS material, then passes that context to the LLM, so responses stay tied to what the website actually publishes.",
      },
      {
        title: "Natural-language access",
        description:
          "Visitors do not need to guess the exact keywords an editor used. They can describe their problem in their own words and still reach the right page, which is where classic keyword search usually breaks down.",
      },
      {
        title: "CMS stays the source of truth",
        description:
          "Content indexing starts from TYPO3 itself, so updating a page in the CMS is what updates the assistant's knowledge. Editors keep working in the tool they already know instead of maintaining a separate knowledge base.",
      },
      {
        title: "Indexing is a pipeline, not a prompt",
        description:
          "TYPO3 content is indexed into a knowledge base with vector search before any question is asked. That separation matters: indexing quality decides what can be retrieved, and retrieval quality decides what the LLM can truthfully answer, so each stage can be inspected and improved on its own.",
      },
      {
        title: "Failure should look like search, not invention",
        description:
          "When retrieval finds nothing relevant, the honest behaviour is to say so and point visitors to the closest real pages, rather than letting the model fill the gap. A grounded assistant earns trust by staying inside the published content, including when that means not answering.",
      },
    ],
  },
  {
    slug: "migration-assistant",
    seoDescription:
      "TYPO3 migration assistant experiment: scrape a legacy URL, analyse its content, map it to a target layout and preview the structured page before approval.",
    title: "TYPO3 Migration Assistant",
    subtitle: "From legacy pages to structured content",
    description:
      "Exploring how AI and automation can simplify complex TYPO3 website migrations.",
    status: "EXPERIMENT",
    technologies: ["TYPO3", "AI", "Automation", "Content Mapping"],
    flow: [
      "Old Page URL",
      "Page Scraping",
      "Content Analysis",
      "Layout Selection",
      "Content Mapping",
      "Preview",
      "TYPO3 Page Creation",
    ],
    challenge:
      "Legacy page content needs to be understood and mapped into a new CMS structure.",
    approach:
      "Explore a workflow in which editors enter a URL, analyze the content, select a target layout, map content and preview a page before creation.",
    result:
      "An experiment in AI-assisted migration with editor review built into the proposed workflow.",
    searchArchitecture:
      "Migrating into structured fields instead of copied markup is also what makes the new pages maintainable for search: headings, metadata and components end up in the places templates and structured data expect. This is a design goal of the experiment, not a measured visibility result.",
    decisions: [
      {
        title: "Editor review before creation",
        description:
          "The proposed workflow never writes a page directly. Editors preview the mapped result first and decide whether it is correct, because automated content mapping is a starting point for human judgement, not a replacement for it.",
      },
      {
        title: "Layout selection as a separate step",
        description:
          "Analysing legacy content and choosing the target layout are treated as two decisions. That separation makes it possible to reuse the same analysis for different page types instead of hard-coding one migration path.",
      },
      {
        title: "Structured output, not copied HTML",
        description:
          "The goal is mapping old content into the new CMS structure — headings, text, media and components in their proper fields — rather than pasting legacy markup into a new template.",
      },
      {
        title: "Analysis before mapping",
        description:
          "The workflow starts by scraping and analysing the old page so its headings, text blocks and media are understood as content, not as one HTML blob. Only with that structure visible can an editor judge which target layout fits and what the mapping should preserve or drop.",
      },
      {
        title: "The preview is where trust is built",
        description:
          "Migration tools fail when editors cannot see what will happen before it happens. Making the preview a first-class step — mapped content shown in the target layout before any TYPO3 page is created — keeps a human decision between automation and the live content tree.",
      },
    ],
  },
  {
    slug: "crm-system",
    seoDescription:
      "Custom TYPO3 v14 CRM system by Ayush Singh: authentication, custom backend modules, Fluid templates and database-backed dashboards for data and user management.",
    title: "TYPO3 CRM System",
    subtitle: "Custom modules. Connected operations.",
    description: "A custom CRM platform built around TYPO3 v14.",
    technologies: [
      "TYPO3 v14",
      "PHP",
      "Fluid",
      "Database",
      "Authentication",
      "Custom Extension",
    ],
    flow: ["Authentication", "Custom Modules", "Database", "Dashboard"],
    challenge:
      "Bring data management and user management together within a custom CRM platform.",
    approach:
      "Build around TYPO3 v14 with authentication, custom backend modules, Fluid and database-backed workflows.",
    result:
      "A TYPO3-based architecture for login, dashboards, data management and user management.",
    searchArchitecture:
      "This is an internal operations system behind authentication, so public search visibility is deliberately not a goal. The relevant architecture decision is the opposite one: keeping operational data inside the authenticated TYPO3 backend rather than exposing it through public pages or endpoints.",
    decisions: [
      {
        title: "Built inside TYPO3, not beside it",
        description:
          "Authentication, backend modules and permissions reuse TYPO3 v14 itself instead of a separate application. That keeps one login, one permission model and one platform for administrators to maintain.",
      },
      {
        title: "Custom modules for the actual workflows",
        description:
          "Data management and user management get purpose-built backend modules with Fluid templates, shaped around how the team works rather than generic record editing screens.",
      },
      {
        title: "Database-backed dashboards",
        description:
          "Dashboards read from the same database the modules write to, so operational views reflect current records instead of exported or manually updated reports.",
      },
      {
        title: "Permissions follow TYPO3 backend users",
        description:
          "Because the CRM lives inside TYPO3 v14, who can see and change records follows the same backend user and group model administrators already manage. There is no second account system to keep in sync, and access changes happen in one place.",
      },
      {
        title: "Fluid templates for admin screens",
        description:
          "Custom modules use Fluid, TYPO3's own templating, so the CRM screens sit naturally inside the backend editors and administrators already know. Familiar patterns lower training cost compared with a separate tool with its own interface conventions.",
      },
      {
        title: "One platform to upgrade and maintain",
        description:
          "Building on TYPO3 v14 means the CRM follows the same upgrade path as the CMS itself — security releases, PHP version support and extension maintenance are handled once, for one platform, instead of tracking a separate application with its own lifecycle alongside TYPO3.",
      },
    ],
  },
  {
    searchArchitecture:
      "Structured TYPO3 content is mapped through an API/data layer into reusable Nuxt components. This makes the relationship between CMS content and visible page structure explicit. AEO and GEO are architectural considerations, rather than documented visibility results for this project.",
    slug: "content-block-system",
    seoDescription:
      "Reusable TYPO3 Content Block system mapping structured CMS content through an API layer to Nuxt and Vue components, keeping editors and frontend teams in sync.",
    title: "TYPO3 Content Block System",
    subtitle: "One content model. Reusable interfaces.",
    description:
      "Designing reusable content structures that can power modern frontend components.",
    technologies: ["TYPO3", "Content Blocks", "Nuxt", "Vue", "API"],
    flow: [
      "TYPO3 Content Block",
      "Structured Content",
      "API / Data Layer",
      "Nuxt Component",
      "Responsive UI",
    ],
    challenge:
      "Give CMS editors manageable content structures while keeping frontend components reusable.",
    approach:
      "Define structured content in TYPO3 Content Blocks and map the data layer to Nuxt components.",
    result:
      "A shared content model connecting editor workflows with reusable responsive interfaces.",
    decisions: [
      {
        title: "One content model, many pages",
        description:
          "Each Content Block defines its fields once in TYPO3. Editors reuse that structure across pages, and the frontend renders it consistently, so a design change happens in one component instead of page by page.",
      },
      {
        title: "API layer as the contract",
        description:
          "Structured content crosses to Nuxt through an explicit data layer. That contract lets backend and frontend work evolve independently as long as the shape of the content stays stable.",
      },
      {
        title: "Editor experience as a feature",
        description:
          "Manageable fields with clear labels matter as much as the rendered output. If editors cannot predict what a block will look like, they work around the system instead of with it.",
      },
      {
        title: "Field discipline keeps blocks reusable",
        description:
          "A block stays reusable only while its fields stay general: headline, text, media, link. The moment page-specific fields creep in, every page using the block inherits complexity it does not need, so new requirements are weighed against a new block instead of stretching an old one.",
      },
      {
        title: "Components mirror blocks one to one",
        description:
          "Each TYPO3 Content Block has a corresponding Nuxt component with the same responsibility. That one-to-one mapping makes the system easy to reason about: find the block in the CMS, and you know exactly which component renders it and where its responsive behaviour lives.",
      },
      {
        title: "Structured content outlives any one frontend",
        description:
          "Because content is stored as structured fields rather than presentation markup, the same blocks can feed a redesigned frontend, a new channel or an API consumer later. The investment is in the content model; interfaces can change around it without another content migration.",
      },
    ],
  },
];
export const searchSkills = [
  "Technical SEO",
  "On-Page SEO",
  "AEO",
  "GEO",
  "Structured Data",
  "Schema.org",
  "JSON-LD",
  "Semantic HTML",
  "Sitemaps",
  "Canonical URLs",
  "Internal Linking",
  "Core Web Vitals",
  "Image Optimization",
  "AI Search Optimization",
  "Entity Optimization",
];
export const searchServices = [
  {
    title: "Technical SEO",
    label: "01 / SEARCH FOUNDATIONS",
    text: "Make the platform accessible to crawlers and understandable to search engines, with performance considered from the start.",
    items: [
      "Crawlability & indexability",
      "SEO-friendly URL and routing architecture",
      "Canonical URLs & XML sitemaps",
      "Robots directives & metadata architecture",
      "Semantic HTML & on-page SEO",
      "Core Web Vitals, performance & image optimization",
    ],
  },
  {
    title: "AEO",
    label: "02 / ANSWER ENGINE OPTIMIZATION",
    text: "Structure helpful content so search and answer engines can understand the context and answer questions about the website.",
    items: [
      "Question-based content & clear answers",
      "FAQ structures & semantic headings",
      "Schema.org / JSON-LD structured data",
      "Entity relationships & structured answers",
      "Helpful, context-rich content",
      "Meaningful internal linking",
    ],
  },
  {
    title: "GEO",
    label: "03 / GENERATIVE ENGINE OPTIMIZATION",
    text: "Build a clear, crawlable source of first-party information for AI-powered search and generative answer systems.",
    items: [
      "Entity clarity & consistent brand information",
      "Author and source information",
      "First-party, structured content",
      "Clear topic and entity relationships",
      "Crawlable, AI-readable page architecture",
      "Contextual internal links & structured data",
    ],
  },
];
export const capabilities = [
  {
    title: "CMS Engineering",
    text: "CMS development across TYPO3, WordPress and Joomla, with deeper TYPO3 work in extensions, Content Blocks, Fluid, migrations and backend modules.",
    tags: ["TYPO3", "WordPress", "Joomla", "PHP"],
  },
  {
    title: "Full-Stack Platforms",
    text: "Modern web applications connecting robust backend systems with modern frontend experiences.",
    tags: ["PHP", "Python", "Node.js", "Laravel", "Vue", "Nuxt", "Next.js", "React", "REST APIs"],
  },
  {
    title: "E-commerce Platforms",
    text: "Web development experience with Shopify and PrestaShop, alongside broader CMS and full-stack engineering.",
    tags: ["Shopify", "PrestaShop"],
  },
  {
    title: "AI & Automation",
    text: "AI-powered assistants, RAG systems, migration automation and developer tooling.",
    tags: ["Python", "LLMs", "RAG", "AI APIs", "MCP"],
  },
  {
    title: "UI Engineering",
    text: "Turning designs into responsive, reusable and production-ready interfaces.",
    tags: ["Vue", "Nuxt", "React", "Next.js", "Tailwind", "GSAP"],
  },
  {
    title: "Search & AI Visibility",
    text: "Building websites that are technically optimized for search engines, answer engines and generative AI systems — with structured content, metadata and visibility considered from the beginning.",
    tags: [
      "SEO",
      "AEO",
      "GEO",
      "Schema.org",
      "JSON-LD",
      "Structured Content",
      "Semantic HTML",
      "Core Web Vitals",
      "AI Search",
    ],
  },
];
export const stack = [
  ["Backend", "PHP · Python · Node.js · Laravel · Fluid · Composer · MySQL · REST APIs"],
  ["CMS & Commerce", "TYPO3 · WordPress · Joomla · Shopify · PrestaShop"],
  [
    "Frontend",
    "Vue · Nuxt · React · Next.js · TypeScript · JavaScript · Tailwind · HTML · CSS · GSAP",
  ],
  ["Platform Services", "Firebase Authentication · Firestore · Brevo"],
  [
    "Infrastructure",
    "Docker · DDEV · Git · Linux · Cloudflare · DigitalOcean · Plesk",
  ],
  ["Integrations", "Stripe · Twilio · WhatsApp · External APIs"],
  ["AI", "LLMs · RAG · AI APIs · MCP · Automation"],
  ["Search & AI Visibility", searchSkills.join(" · ")],
];
export const problems = [
  ["Legacy → modern", "Modernizing legacy CMS and frontend architectures."],
  [
    "CMS migrations",
    "Upgrading TYPO3 between major LTS versions while maintaining functionality and content.",
  ],
  [
    "Production debugging",
    "Investigating database, server, PHP, JavaScript and application-level issues.",
  ],
  [
    "Dependency management",
    "Resolving Composer conflicts and maintaining compatible environments.",
  ],
  [
    "Automation",
    "Replacing repetitive manual workflows with reusable tools and scripts.",
  ],
  ["API integrations", "Connecting Stripe, Twilio and external systems."],
];
export const experiments = [
  [
    "AS Freelancer Theme: TYPO3 v14 Portfolio Theme with Demo Import",
    "My own TYPO3 extension: activate as_freelancer_theme and a complete freelancer demo site imports itself — 7 pages, 35 elements, dark mode, local GSAP, no CDN. On TER, Packagist and GitHub.",
    "NEW EXTENSION",
    "TYPO3 v14 / Theme / Open Source",
    "/lab/as-freelancer-theme-typo3/",
  ],
  [
    "SEO, AEO & GEO Setup: Search Console, Clarity, Bing, Yandex, IndexNow",
    "My exact ayush404.in setup step by step: Search Console verification, consent-first Analytics and Clarity, Bing import, Yandex meta tag and IndexNow pings.",
    "NEW TODAY",
    "SEO / AEO / GEO",
    "/lab/seo-aeo-geo-complete-setup/",
  ],
  [
    "Search Console Regex Hack: Find Unanswered Long-Tail Questions",
    "One regex filters 16 months of Search Console queries to eight-plus-word questions Google already shows your page for, so you can add the missing answer.",
    "NEW TODAY",
    "Google SEO / Search Console",
    "/lab/google-search-console-regex-long-tail-hack/",
  ],
  [
    "TinyASR vs Whisper: 35 MB Offline Speech Model Guide",
    "Telegram TinyASR explained: 38 offline speech packs for 75 languages incl Hindi, honest Whisper comparison, self-hosting cost and TYPO3 integration.",
    "NEW TODAY",
    "AI Models / Speech to Text",
    "/lab/tinyasr-vs-whisper-guide/",
  ],
  [
    "DeepSeek Harness (dsh): Setup, Cost & TYPO3 Use",
    "DeepSeek AI open-source agent harness explained: npx setup, plugin architecture, MCP import, API cost, safety and TYPO3 use with agent skills.",
    "NEW GUIDE",
    "AI Agents / DeepSeek / MCP",
    "/lab/deepseek-harness-guide/",
  ],
  [
    "TYPO3 AI Extensions & Plugins: The Real List 2027",
    "Real installable TYPO3 AI extensions: MCP servers, editorial AI suite, RAG chatbot, DeepL translation and alt text, with Composer commands and cautions.",
    "NEW GUIDE",
    "TYPO3 / AI Extensions",
    "/lab/typo3-ai-extensions-plugins/",
  ],
  [
    "Antigravity Limit Over? Free LLM API Alternatives",
    "Free LLM APIs when Antigravity quota ends: Gemini, OpenRouter :free and Groq limits checked Jan 2027, setup for Antigravity, OpenCode, Cline and Continue.",
    "NEW GUIDE",
    "AI Coding / Free APIs",
    "/lab/antigravity-limit-free-llm-alternatives/",
  ],
  [
    "TYPO3 AI Agent Skills: AGENTS.md & SKILL.md Guide",
    "TYPO3 skills for AI coding agents: AGENTS.md and SKILL.md examples for upgrades, extensions, TCA, Fluid and testing, plus MCP guardrails.",
    "NEW GUIDE",
    "TYPO3 / AI Agents / Skills",
    "/lab/typo3-ai-agent-skills/",
  ],
  [
    "TYPO3 Accessibility & BFSG Guide: WCAG AA Checklist",
    "BFSG/EAA scope since 28 June 2025, WCAG 2.1/2.2 AA in TYPO3 Fluid templates, keyboard and contrast fixes, axe/WAVE/pa11y checks and the accessibility statement.",
    "FEATURED GUIDE",
    "TYPO3 / Accessibility / BFSG",
    "/lab/typo3-accessibility-bfsg-guide/",
  ],
  [
    "Automate TYPO3 Extension Testing: Framework + CI",
    "Unit tests for logic, functional tests with the official TYPO3 Testing Framework and CSV fixtures, mocked external APIs, and a GitHub Actions TYPO3 x PHP matrix — manual testing only for the final UX check.",
    "FEATURED GUIDE",
    "TYPO3 / Testing / CI",
    "/lab/typo3-extension-testing-automation/",
  ],
  [
    "PHP AI Agents in Production",
    "Tools, queues, guardrails and cost control for TYPO3/PHP developers: typed tools, budget gates in code, human approval and audit logs.",
    "FEATURED GUIDE",
    "PHP / AI Agents / TYPO3",
    "/lab/php-ai-agents-in-production/",
  ],
  [
    "TYPO3 Multilingual and hreflang Guide: EN/DE",
    "One page tree, site-config languages and fallbacks, reciprocal hreflang with x-default, self-referencing canonicals, translated slugs — and real translations instead of doorway pages.",
    "FEATURED GUIDE",
    "TYPO3 / Multilingual / hreflang",
    "/lab/typo3-multilingual-hreflang-guide/",
  ],
  [
    "TYPO3 Forms Spam Protection and GDPR",
    "Honeypot, time trap, rate limits, captcha data-transfer review, double opt-in and submission retention for TYPO3 forms.",
    "FEATURED GUIDE",
    "TYPO3 / Forms / GDPR",
    "/lab/typo3-forms-spam-protection-gdpr/",
  ],
  [
    "TYPO3 Security Hardening Checklist for 2027",
    "Supported versions, backend MFA, least privilege, configuration lockdown, headers, uploads, backups and monitoring.",
    "FEATURED GUIDE",
    "TYPO3 / Security / Hardening",
    "/lab/typo3-security-hardening-checklist/",
  ],
  [
    "TYPO3 Performance and Core Web Vitals",
    "Field-data measurement, page cache and TTFB, LCP images, CLS and INP fixes, CDN cache headers.",
    "FEATURED GUIDE",
    "TYPO3 / Performance / CWV",
    "/lab/typo3-performance-core-web-vitals/",
  ],
  [
    "Headless TYPO3 with Nuxt/Vue",
    "TYPO3 JSON API with a Nuxt frontend: SSR/SSG rendering, SEO metadata, editor preview and layered caching with publish-time invalidation.",
    "FEATURED GUIDE",
    "TYPO3 / Nuxt / Vue / Headless",
    "/lab/headless-typo3-nuxt-vue/",
  ],
  [
    "TYPO3 Content Blocks Guide",
    "Editor-friendly content elements from one config.yaml plus Fluid: field reuse, backend previews and migration without extension bloat.",
    "FEATURED GUIDE",
    "TYPO3 / Content Blocks / Editors",
    "/lab/typo3-content-blocks-guide/",
  ],
  [
    "TYPO3 llms.txt Guide",
    "Add llms.txt to TYPO3 three ways, curate and validate it — and what Google and AI crawlers really do with it.",
    "FEATURED GUIDE",
    "TYPO3 / llms.txt / AI Search",
    "/lab/typo3-llms-txt-guide/",
  ],
  [
    "TYPO3 AI Chatbot with RAG & Citations",
    "Accurate answers from your own TYPO3 content: hybrid retrieval, grounded generation, citation validation and honest evaluation.",
    "FEATURED GUIDE",
    "TYPO3 / PHP / RAG / LLM",
    "/lab/typo3-ai-chatbot-rag-citations/",
  ],
  [
    "TYPO3 MCP Server Guide",
    "Connect AI agents to TYPO3 safely: read-only first, stage-only workspace drafts, least-privilege backend users and a tool allowlist.",
    "FEATURED GUIDE",
    "TYPO3 / MCP / AI Agents",
    "/lab/typo3-mcp-server/",
  ],
  [
    "Animated Mascot System",
    "Procedural SVG character with 23 moods, reactive states, and scroll hints.",
    "FEATURED GUIDE",
    "SVG / React / Motion",
    "/lab/mascot/",
  ],
  [
    "Free Custom Domain Email",
    "Receive and send from hello@yourdomain.com for $0/mo forever with Cloudflare Email Routing & Gmail.",
    "FEATURED GUIDE",
    "Cloudflare / DNS / SMTP / Security",
    "/lab/custom-domain-email/",
  ],
  [
    "Free LLM Models in Antigravity",
    "Complete setup: Gemini API key route, plus FreeLLMAPI + agy-byom free models in the picker — copy-paste commands, troubleshooting and tips.",
    "FEATURED GUIDE",
    "Antigravity / LLM APIs / Free Tier",
    "/lab/antigravity-free-llm-models/",
  ],
  [
    "TYPO3 CRM Integration",
    "Connect TYPO3 to HubSpot, Salesforce or any CRM: cloneable example extension, queue-and-retry sync, webhooks, GDPR notes — EN + Deutsch.",
    "FEATURED GUIDE",
    "TYPO3 / PHP / CRM / REST APIs",
    "/lab/typo3-crm-integration/",
  ],
  [
    "TYPO3 Upgrade & Migration",
    "Upgrade TYPO3 v11/v12 to v13/v14 LTS: PHP requirements, extension audit, Composer update, upgrade wizards, testing and go-live — EN + Deutsch.",
    "FEATURED GUIDE",
    "TYPO3 / PHP / Composer / Migration",
    "/lab/typo3-upgrade-migration/",
  ],
  [
    "TYPO3 Schema JSON-LD",
    "Structured data with EXT:schema (brotkrueml/schema): Organization, Article, FAQ, Breadcrumb — testing and mistakes to avoid, EN + Deutsch.",
    "FEATURED GUIDE",
    "TYPO3 / schema.org / JSON-LD",
    "/lab/typo3-schema-json-ld/",
  ],
  [
    "TYPO3 SEO, AEO & GEO",
    "EXT:seo, sitemap, hreflang, canonicals, structured data and llms.txt — visibility for search and AI answer engines, EN + Deutsch.",
    "FEATURED GUIDE",
    "TYPO3 / SEO / AEO / GEO",
    "/lab/typo3-seo-aeo-geo/",
  ],
  [
    "TYPO3 Search Console & IndexNow",
    "Google Search Console, Bing and Yandex Webmaster, IndexNow pings and consent-first Google Analytics for TYPO3, EN + Deutsch.",
    "FEATURED GUIDE",
    "TYPO3 / Search Console / IndexNow",
    "/lab/typo3-search-console-indexnow/",
  ],
  [
    "TYPO3 Multilingual and hreflang Guide: EN/DE",
    "One page tree, site-config languages and fallbacks, reciprocal hreflang with x-default, self-referencing canonicals, translated slugs — and real translations instead of doorway pages.",
    "FEATURED GUIDE",
    "TYPO3 / Multilingual / hreflang",
    "/lab/typo3-multilingual-hreflang-guide/",
  ],
  [
    "TYPO3 Forms Spam Protection and GDPR",
    "Honeypot, time trap and rate limits before any captcha, consent and legal basis per form, double opt-in for marketing, and retention rules for stored submissions.",
    "FEATURED GUIDE",
    "TYPO3 / Forms / GDPR",
    "/lab/typo3-forms-spam-protection-gdpr/",
  ],
  [
    "TYPO3 Security Hardening Checklist for 2027",
    "Supported version and security releases, backend MFA and least privilege, Install Tool and config lockdown, extension audit, HTTPS/CSP headers, uploads, forms, backups and monitoring.",
    "FEATURED GUIDE",
    "TYPO3 / Security / Hardening",
    "/lab/typo3-security-hardening-checklist/",
  ],
  [
    "TYPO3 Performance & Core Web Vitals",
    "Cache, images and TTFB checklist for TYPO3: page cache audit, LCP hero images, CLS and INP fixes, CDN headers and field-data verification.",
    "FEATURED GUIDE",
    "TYPO3 / Core Web Vitals / Performance",
    "/lab/typo3-performance-core-web-vitals/",
  ],
  [
    "TYPO3 × AI Migration Assistant",
    "AI-assisted legacy content analysis and mapping.",
    "EXPERIMENT",
    "TYPO3 / AI / Automation",
  ],
  [
    "TYPO3 × RAG",
    "Conversational access to a CMS knowledge base.",
    "EXPERIMENT",
    "PHP / Retrieval / LLM",
  ],
  [
    "AI Content Block Generator",
    "Exploring AI-assisted reusable content structures.",
    "EXPERIMENT",
    "TYPO3 / AI",
  ],
  [
    "Vue → TYPO3 Component Workflow",
    "Connecting frontend components with editor workflows.",
    "EXPERIMENT",
    "Vue / Content Blocks",
  ],
  [
    "Developer Automation",
    "Tools to reduce repetitive development work.",
    "EXPERIMENT",
    "Scripts / APIs",
  ],
  [
    "UI Experiments",
    "Explorations in responsive interfaces and subtle motion.",
    "EXPERIMENT",
    "Vue / Nuxt / CSS",
  ],
];
export const faqs = [
  [
    "Does Ayush provide SEO, AEO and GEO services?",
    "Yes. Ayush provides Search & AI Visibility Engineering as part of web platform development: technical and on-page SEO, structured content, AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization). He builds with these considerations from the architecture stage; rankings and inclusion in AI answers are not guaranteed.",
  ],
  [
    "Who is Ayush Singh?",
    "Ayush Singh is a TYPO3 developer and PHP developer based in Bhavnagar, Gujarat, India, working remotely with teams in Germany, Europe and globally. He is a Web Platform Engineer whose work connects backend architecture with modern frontend experiences.",
  ],
  [
    "Can I hire Ayush Singh as a TYPO3 freelancer or PHP developer?",
    "Personal project enquiries are welcome by email at hello@ayush404.in and are considered case by case. Ayush currently works as a PHP & TYPO3 Developer at NET2TYPO Web Services, with 3+ years of experience working with European clients; personal enquiries are separate from his employer. See the hire page at ayush404.in/hire-typo3-developer/ for services and experience.",
  ],
  [
    "Where is Ayush Singh based, and does he work remotely?",
    "Ayush Singh is based in Bhavnagar, Gujarat, India, and works remotely with European and German clients as well as teams in India and globally.",
  ],
  [
    "What does Ayush build?",
    "Ayush builds modern, scalable, search-ready web platforms, CMS architectures, custom TYPO3 functionality, modern interfaces, AI-powered tools and automation workflows. SEO, AEO and GEO are considered alongside backend and frontend architecture.",
  ],
  [
    "Which technologies does Ayush use?",
    "Ayush works with PHP, Python, Node.js, TYPO3, Laravel, WordPress, Joomla, Shopify and PrestaShop, alongside Vue, Nuxt, React, Next.js, TypeScript and Tailwind. His platform work also includes Firebase, REST APIs, SEO, AEO, GEO and AI integrations.",
  ],
  [
    "What TYPO3 experience does Ayush have?",
    "His TYPO3 work spans v11 through v14, including custom extensions, Content Blocks, Fluid, Composer, upgrade wizards, backend modules, site packages, APIs and migrations.",
  ],
  [
    "What projects has Ayush worked on?",
    "Selected work includes Fit with Nishika, an end-to-end Next.js and Firebase platform; a TYPO3 + Nuxt Platform Rebuild; a TYPO3 AI Chatbot; a TYPO3 Migration Assistant experiment; a TYPO3 CRM System; and a reusable Content Block System.",
  ],
  [
    "What AI work is Ayush exploring?",
    "Ayush is exploring RAG-based content retrieval, conversational CMS interfaces, AI-assisted migration, content workflows and developer automation.",
  ],
];

export interface CareerItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "work" | "education";
  highlights: string[];
  tags: string[];
}

export const careerTimeline: CareerItem[] = [
  {
    period: "October 2023 – Present",
    role: "PHP & TYPO3 Developer",
    organization: "NET2TYPO Web Services",
    location: "Bhavnagar, Gujarat, India",
    type: "work",
    highlights: [
      "Architected 10+ custom TYPO3 extensions with complex backend modules, site packages, and scheduler tasks.",
      "Engineered data import pipelines processing 300k+ records, reducing execution time by 60%.",
      "Implemented AI-powered automation using OpenAI GPT, improving workflow efficiency by 40%.",
      "Built AI Property Email Inquiry Assistant for Bonafinca Real Estate, cutting manual inquiry handling by 60%.",
      "Integrated REST APIs, Pusher messaging, and Chatwoot CRM serving 50k+ monthly users with 50% faster response times.",
    ],
    tags: ["TYPO3 (v11–v14)", "PHP", "Python", "Node.js", "OpenAI GPT", "REST APIs", "MySQL", "Pusher", "Chatwoot"],
  },
  {
    period: "January 2023 – March 2023",
    role: "PHP Developer",
    organization: "Apex Software House",
    location: "Gujarat, India",
    type: "work",
    highlights: [
      "Contributed to scalable Drupal-based CMS solutions with custom modules.",
      "Utilized Git version control workflows for agile team collaboration and feature branching.",
      "Enhanced core functionalities and resolved production issues in agile sprint environments.",
    ],
    tags: ["PHP", "Drupal", "Git", "CMS", "MySQL"],
  },
  {
    period: "2018 – 2022",
    role: "B.Tech in Computer Science & Engineering",
    organization: "Parul University",
    location: "Gujarat, India",
    type: "education",
    highlights: [
      "Graduated with a Bachelor of Technology in Computer Science and Engineering.",
      "Core training in software development, data structures, algorithms, relational database design, and systems architecture.",
    ],
    tags: ["Computer Science", "Engineering", "Algorithms", "System Architecture", "MySQL"],
  },
];

export const metrics = [
  {
    value: "3+ Years",
    label: "Professional Experience",
    detail: "Enterprise CMS, backend architecture, and modern full-stack platforms.",
  },
  {
    value: "300k+",
    label: "Records Processed",
    detail: "High-throughput ETL data import pipelines with 60% execution time reduction.",
  },
  {
    value: "10+",
    label: "Custom Extensions",
    detail: "Custom TYPO3 extensions, backend modules, site packages, and scheduler tasks.",
  },
  {
    value: "60%",
    label: "Inquiry Handling Reduced",
    detail: "Real estate AI email inquiry assistant delivering automated contextual responses.",
  },
];

