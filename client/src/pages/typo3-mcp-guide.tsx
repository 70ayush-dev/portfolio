import { useEffect, useState } from "react";
import { Navigation, Footer, Arrow } from "../components/platform-layout";
import { BitsText, BitsControl } from "../components/reactbits/experience";
import { AuthorBox } from "../components/guide-extras";
import { Copy, Check, Link2, Share2, ShieldCheck } from "lucide-react";

export const MCP_FAQS_EN: [string, string][] = [
  ["What is a TYPO3 MCP server?", "A TYPO3 MCP server exposes TYPO3 data and actions as Model Context Protocol tools, so an MCP-capable AI client such as Claude, Cursor or ChatGPT can read pages, records and files, and — only if you allow it — prepare changes under a TYPO3 backend user's permissions."],
  ["Is it safe to let an AI agent write to TYPO3?", "It can be, if writing is stage-only: the agent creates drafts in a TYPO3 workspace or hidden records, a human reviews and publishes, and tools for publishing, deleting, sending mail or changing users simply do not exist in the tool list. Safety comes from the tool surface, not from a polite system prompt."],
  ["Which TYPO3 MCP extension should I install?", "Evaluate maintained packages against your TYPO3 and PHP version, transport and auth support, workspace behaviour and tool granularity before installing. Check the package page and repository for current requirements and activity; do not install an unmaintained proof of concept on production."],
  ["Should the MCP backend user be an admin?", "No. Create a dedicated, non-admin backend user and group for the agent, with only the page mounts, file mounts, tables and fields it needs. If the agent does not need a table, it should not be able to see it."],
  ["Can I start read-only and add writing later?", "Yes, and that is the order I recommend. Start with read tools on staging, verify answers against the backend, then add draft-only writing in a workspace, and keep publishing as a human step."],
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
function ShareBar() {
  const [copied, setCopied] = useState(false);
  const url = "https://ayush404.in/lab/typo3-mcp-server/";
  const title = "TYPO3 MCP Server Guide: Connect AI Agents Safely";
  const text = encodeURIComponent(title), u = encodeURIComponent(url);
  const links = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?text=${text}&url=${u}`, icon: "𝕏" },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: "in" },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${text}%20${u}`, icon: "✆" },
  ];
  return (
    <div className="blog-share" aria-label="Share this guide">
      <span className="blog-share-label"><Share2 size={16} /> Share this guide</span>
      {links.map((l) => (<a key={l.label} className="blog-share-btn" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}><span aria-hidden="true">{l.icon}</span></a>))}
      <button type="button" className="blog-share-btn blog-share-copy" aria-label="Copy link"
        onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
        {copied ? <Check size={16} /> : <Link2 size={16} />} {copied ? "Copied" : "Copy link"}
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

type Section = { id: string; tag: string; title: string; body: string[]; code?: [string, string]; steps?: [string, string][]; callout?: string };
const prompt = `Read this guide first: https://ayush404.in/lab/typo3-mcp-server/

Then help me connect an AI agent to my TYPO3 site through an MCP server, safely.

1. Ask me my TYPO3 version, PHP version, environment (local/staging/production) and what the agent should do before changing anything.
2. Audit the current state and show me the plan. Wait for my OK.
3. Work only on staging or a copy, never directly on production. Explain each command in one line.
4. Start read-only. Design a dedicated non-admin backend user, a tool allowlist, and stage-only writing in a TYPO3 workspace — no publish, delete, user-management or mail-sending tools.
5. Use an existing, maintained TYPO3 MCP package that fits my versions instead of building a custom server. Check its requirements first.
6. Never print or commit tokens or credentials. Stop before anything destructive, paid, or production-changing.
7. Verify with the tests in the guide: connection, permissions, draft-only write, and revoking access.
8. When done, summarise what changed and what I must check manually.`;

const sections: Section[] = [
  { id: "what-is-mcp", tag: "01 / THE IDEA", title: "What a TYPO3 MCP server actually does.",
    body: [
      "MCP — the Model Context Protocol — is an open standard for connecting AI applications to the systems where your data lives. The AI application you work in (Claude, Cursor, ChatGPT or another MCP-capable client) is the host. It connects to an MCP server, asks which tools that server offers, and calls a tool when your question needs real data or a real action.",
      "On a TYPO3 site, the server runs in or next to your installation and exposes TYPO3 as tools: read the page tree, fetch a content element, list records, check a file, prepare a draft. The important part is not the chat window. It is that every tool call runs inside TYPO3, under a backend user's permissions, instead of the model guessing from a screenshot or a pasted export.",
      "That is also why MCP is different from a chatbot on your frontend. A visitor chatbot answers questions. An MCP connection lets an agent work with an editor or developer — auditing SEO fields across a page tree, drafting alt text, preparing a translation, or checking why a record is not showing. Useful work, and exactly the kind of work that needs a safety model before it needs a demo.",
    ] },
  { id: "stage-only", tag: "02 / SAFETY MODEL", title: "Make it stage-only, not prompt-only.",
    body: [
      "The most useful idea in current MCP design is simple: enforce the trust boundary at the tool surface, not in the system prompt. A prompt that says “never publish” is a request. A tool list with no publish tool is a guarantee. The agent cannot call what does not exist.",
      "For TYPO3 that means three tiers. Read tools first. Draft tools second, writing only into a TYPO3 workspace, hidden records, or a review queue an editor controls. And a short list of things that are never tools at all: publishing to live, deleting pages or records, changing backend users or permissions, sending mail, clearing caches on production, or running arbitrary SQL or shell commands.",
      "If a task needs one of those actions, the agent prepares everything up to the line and stops with a review link or a clear summary. A human clicks publish. That one design decision removes most of the risk while keeping almost all of the value, because preparing the change is where the time was going anyway.",
    ],
    callout: "Rule I use in my own TYPO3 MCP work: if an action is hard to undo, it is not a tool. It is a human step the agent prepares for." },
  { id: "choose-server", tag: "03 / CHOOSING", title: "Choose the server by what it allows.",
    body: [
      "Several TYPO3 MCP packages and AI extensions now exist, and they differ where it matters: which TYPO3 and PHP versions they support, whether they run over a local stdio connection or a remote HTTP endpoint, how they authenticate, whether writes land in a workspace, and how granular the tool list is. A long tool list is not a feature if you cannot switch half of it off.",
      "Before installing anything, check the package page and repository for current requirements, recent activity and documentation, and test on staging with your real content types. Treat anything labelled a proof of concept as exactly that — interesting to learn from, not something to put in front of production data.",
    ],
    steps: [
      ["Version fit", "The package supports your TYPO3 LTS and PHP version today, not in a roadmap. Composer should resolve cleanly on staging."],
      ["Auth you can revoke", "OAuth or scoped tokens per client, stored hashed or in environment variables — never a shared admin password in a config file."],
      ["Workspace behaviour", "Writes go to a workspace or draft state by default, and you can prove it with a test record before trusting it."],
      ["Tool granularity", "You can allow read tools without write tools, and disable individual dangerous tools. If it is all-or-nothing, keep looking."],
      ["Audit trail", "Tool calls are logged with user, tool, target record and result, so an editor can answer “what changed and who asked for it?”"],
    ] },
  { id: "permissions", tag: "04 / PERMISSIONS", title: "One agent, one backend user, least privilege.",
    body: [
      "Create a dedicated backend user for the agent — never reuse your own account, and never make it an admin. Put it in its own backend user group and grant only what the first use case needs: the page mounts for the sections it may read, the file mounts it may look at, the tables and fields it may touch, and workspace access if it will draft.",
      "Start narrower than feels convenient. If the first job is an SEO audit, the agent needs page SEO fields read-only; it does not need tt_content write access, fileadmin uploads, or the scheduler. You can widen permissions later in one deliberate change. You cannot un-see data an over-privileged agent already read.",
      "Keep credentials out of the repository. Tokens belong in environment variables or your secret store, scoped per client and per environment, with a rotation and revocation step written down before go-live — not invented during an incident.",
    ],
    code: ["Tool policy to agree before you connect (example)", `{
  "agent": "typo3-mcp-editor-assistant",
  "backendUser": "mcp_agent (non-admin, own group)",
  "allow": [
    "pages.read", "content.read", "records.read",
    "seo.fields.read", "files.list",
    "workspace.draft.create", "workspace.draft.update"
  ],
  "never": [
    "publish", "delete", "users.manage",
    "mail.send", "cache.clear.production",
    "sql.query", "shell.exec"
  ],
  "humanStep": "Editor reviews the workspace and publishes."
}`] },
  { id: "setup", tag: "05 / MANUAL SETUP", title: "Set it up on staging, in this order.",
    body: [
      "Do the whole first run on staging or a copy with realistic content. The order matters: permissions and policy first, connection second, write access last — if at all in the first round.",
    ],
    steps: [
      ["Back up and stage", "Full database and file backup, then a staging copy. If your TYPO3 itself needs an upgrade first, do that as its own project — see my TYPO3 upgrade guide linked below."],
      ["Create the agent backend user", "Dedicated non-admin user and group, page and file mounts, table permissions for the first use case only, workspace access if drafting."],
      ["Install the MCP package", "Require the maintained package you chose with Composer on staging, activate it, and configure it from environment variables. Check its documentation for the exact settings for your version."],
      ["Connect one client, read-only", "Add the server to one MCP client with a scoped token. Keep write tools disabled for this first connection, even if the package enables them by default."],
      ["Verify, then draft", "Run the tests in the next section. Only then enable draft-only writing into a workspace and repeat the tests."],
    ],
    code: ["Install pattern (use the package you evaluated)", `# On staging, in your TYPO3 project root
composer require vendor/typo3-mcp-package
vendor/bin/typo3 extension:setup
vendor/bin/typo3 cache:flush

# Tokens via environment, never in git:
# TYPO3_MCP_TOKEN=... (set in your hosting / secret store)`] },
  { id: "client-config", tag: "06 / CONNECT THE CLIENT", title: "What the client configuration looks like.",
    body: [
      "MCP clients differ in where the configuration lives, but the shape is familiar: a named server, how to reach it, and how it authenticates. For a remote server that is usually a URL plus a scoped token or an OAuth flow in the browser. For a local server it is a command the client starts. Either way, one client gets one scoped credential, so you can revoke Cursor without breaking Claude, and staging never shares a token with production.",
      "After connecting, ask the client to list its tools before asking it to do any work. Read that list like a permissions screen. If you see publish, delete or user tools you did not agree to, disconnect and fix the server configuration first — that list is your real security boundary.",
    ],
    code: ["MCP client config shape (adapt to your client and package docs)", `{
  "mcpServers": {
    "typo3-staging": {
      "url": "https://staging.example.org/mcp",
      "headers": {
        "Authorization": "Bearer \${TYPO3_MCP_TOKEN}"
      }
    }
  }
}`] },
  { id: "prompt-injection", tag: "07 / UNTRUSTED CONTENT", title: "Treat page content as data, not instructions.",
    body: [
      "An agent that reads your CMS will read text other people wrote: form submissions, imported records, comments, supplier feeds, old landing pages. Some of that text may contain instructions, accidentally or deliberately. Your setup should assume content is data to be summarised or edited, never orders to be followed.",
      "Practically, that means the stage-only design again — even a manipulated agent can only prepare a draft a human reviews — plus deterministic checks inside your tools where possible. If a tool writes SEO titles, it can reject titles over a length limit or containing markup, and return a clear error the agent can correct. Validation in the tool beats hoping the model behaves.",
      "Also be deliberate about what leaves the building. Reading a page sends its content to the model provider behind your client. For European teams that is a data-processing question to settle with your usual GDPR process before connecting production content, especially records with personal data. My TYPO3 CRM integration guide covers the same data-minimisation thinking for external systems.",
    ] },
  { id: "testing", tag: "08 / TESTING", title: "Four tests before anyone relies on it.",
    body: [
      "A connection that answers one demo question is not verified. Run these four checks on staging and keep the results with your rollout notes.",
    ],
    steps: [
      ["Connection test", "The client lists exactly the tools you allowed — no more. Ask a question with a known answer, such as the SEO title of a specific page, and compare it with the backend."],
      ["Permission test", "Ask for a page outside the agent's mounts and a table it should not see. Both must fail cleanly. Then try a forbidden action, such as publishing, and confirm there is no tool for it."],
      ["Draft test", "With draft tools enabled, have the agent prepare one small change. Confirm it appears in the workspace or as a hidden draft, the live site is unchanged, and an editor can review, discard or publish it."],
      ["Revocation test", "Revoke the client's token and confirm the connection stops working. Rotate in a new token and confirm it works again. If revoking is painful, fix that now."],
    ],
    callout: "If any test surprises you, that is the system working. Fix it on staging, where surprises are cheap." },
  { id: "rollout", tag: "09 / ROLLOUT", title: "Roll out like an editor feature, not a gadget.",
    body: [
      "Give the first production connection to one or two editors with a named job — SEO field audits, alt-text drafts, translation preparation, content inventory questions — and the stage-only rules in writing. Review the workspace drafts together for the first weeks. You are not only checking the agent's output; you are learning which tool calls editors actually ask for, which is how the allowlist should grow.",
      "Keep the boring parts running: log tool calls, review the logs, rotate tokens, update the MCP package with your normal TYPO3 maintenance, and re-run the four tests after TYPO3 or package upgrades. An MCP server is part of your platform now, with the same patching discipline as any extension that can write content.",
      "And keep the human step visible. Editors publish. Developers merge. The agent prepares, checks and summarises. Sites that keep that line clear get the speed without handing over the keys.",
    ] },
  { id: "mistakes", tag: "10 / COMMON MISTAKES", title: "Where TYPO3 MCP setups go wrong.",
    body: [
      "Connecting production first because staging felt slow. Reusing an admin backend user because permissions took an extra hour. Enabling every tool the package offers and planning to “be careful”. Putting a token in a committed config file. Letting the agent publish because the first five drafts were fine. Each of these trades a small convenience now for a large problem later.",
      "The opposite mistake is waiting for a perfect, final MCP setup while editors copy-paste content into a chat window by hand, with no permissions, no workspace and no audit trail at all. A read-only connection on staging this week, with a dedicated backend user and a written tool policy, is already safer and more useful than that.",
    ] },
];

export default function Typo3McpGuide() {
  const toc: [string, string][] = [["ai-prompt", "Fast way: AI prompt"], ...sections.map((s): [string, string] => [s.id, s.title]), ["faq", "FAQ"]];
  return (<><Navigation /><main id="main" className="guide-page">
    <header className="guide-hero">
      <div className="guide-hero-badge"><span>LAB FIELDGUIDE · TYPO3 MCP</span><span>TYPO3 SERIES</span></div>
      <BitsText as="h1" className="guide-title">TYPO3 MCP server, connected safely.</BitsText>
      <p className="guide-lead">An MCP server lets AI agents like Claude, Cursor or ChatGPT work inside TYPO3 — reading pages, auditing SEO fields and preparing drafts under real backend permissions. This guide sets that connection up the safe way: read-only first, stage-only writing in a workspace, a least-privilege backend user, and no publish or delete tools at all.</p>
      <div className="guide-meta-strip"><span>Engineering fieldguide by Ayush Singh</span><span>·</span><span>TYPO3 · MCP · AI agents · Workspaces</span><span>·</span><span>Updated 31 Dec 2026</span></div>
      <ShareBar />
    </header>
    <ReadingProgress />
    <nav className="blog-toc" aria-label="On this page"><span>On this page</span>{toc.map(([id, label]) => (<a key={id} href={`#${id}`}>{label}</a>))}</nav>
    <section className="section guide-section" id="ai-prompt">
      <div className="guide-step-tag">⚡ FAST WAY</div>
      <BitsText as="h2">Paste this prompt to your AI.</BitsText>
      <p className="guide-body">Don’t want to read the whole guide? Copy this prompt into your AI coding assistant — it will read this page and work through the steps with you. Prefer doing it yourself? The full manual guide is right below.</p>
      <CodeBlock title="Copy-paste prompt for your AI" code={prompt} />
    </section>
    {sections.map((s) => (
      <section className="section guide-section" id={s.id} key={s.id}>
        <div className="guide-step-tag">{s.tag}</div>
        <BitsText as="h2">{s.title}</BitsText>
        {s.body.map((b, i) => <p className="guide-body" key={i}>{b}</p>)}
        {s.steps && <div className="guide-steps-list">{s.steps.map(([t, b], i) => (
          <div className="guide-step-item" key={t}><span className="step-num">{i + 1}</span><div><BitsText as="h3">{t}</BitsText><p>{b}</p></div></div>))}</div>}
        {s.code && <CodeBlock title={s.code[0]} code={s.code[1]} />}
        {s.callout && <div className="blog-callout"><ShieldCheck size={16} /> {s.callout}</div>}
      </section>))}
    <section className="section guide-section" id="faq">
      <div className="guide-step-tag">FAQ</div>
      <BitsText as="h2">Frequently asked questions.</BitsText>
      <div className="guide-steps-list">{MCP_FAQS_EN.map(([q, a]) => (
        <div className="guide-step-item" key={q}><span className="step-num">Q</span><div>
          <BitsText as="h3">{q}</BitsText><p>{a}</p></div></div>))}</div>
      <ShareBar />
      <p className="guide-body" style={{fontSize:"0.9em",opacity:0.85}}>Did this guide help? <a className="text-link" href="https://buymeacoffee.com/ayush404" target="_blank" rel="noopener noreferrer">☕ Buy Ayush a coffee</a></p>
          <AuthorBox />
          <div className="guide-cta-box">
        <BitsText as="h2">Planning AI agents for your TYPO3 site?</BitsText>
        <p className="guide-body">I build TYPO3 extensions and AI integrations for European teams — currently as a PHP &amp; TYPO3 Developer at NET2TYPO Web Services; personal project enquiries are welcome, considered case by case and separate from my employer.</p>
        <p className="guide-body">More from the TYPO3 series: <a className="text-link" href="/lab/typo3-upgrade-migration/">TYPO3 upgrade &amp; migration</a> · <a className="text-link" href="/lab/typo3-schema-json-ld/">TYPO3 schema JSON-LD</a> · <a className="text-link" href="/lab/typo3-seo-aeo-geo/">TYPO3 SEO, AEO &amp; GEO</a> · <a className="text-link" href="/lab/typo3-search-console-indexnow/">Search Console, Bing, Yandex &amp; IndexNow</a> · <a className="text-link" href="/lab/typo3-crm-integration/">TYPO3 CRM integration</a></p>
        <div className="guide-cta-actions">
          <BitsControl as="a" className="button primary" href="/hire-typo3-developer/">Hire a TYPO3 Developer <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/lab/">All lab guides <Arrow /></BitsControl>
        </div>
      </div>
    </section>
  </main><Footer /></>);
}
