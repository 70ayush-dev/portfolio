import { useEffect, useState } from "react";
import { Navigation, Footer, Arrow } from "../components/platform-layout";
import { BitsText, BitsControl } from "../components/reactbits/experience";
import { AuthorBox } from "../components/guide-extras";
import { Copy, Check, ExternalLink, ShieldCheck, Link2, Share2, Sparkles, Zap, Layers } from "lucide-react";

function CodeBlock({ title, code }: { title: string; code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="code-block-card">
      <div className="code-block-header">
        <span>{title}</span>
        <button
          type="button"
          className="mascot-copy-btn"
          onClick={() => {
            navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          aria-label={copied ? "Copied to clipboard" : `Copy ${title}`}
        >
          {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
        </button>
      </div>
      <pre className="code-block-content"><code>{code}</code></pre>
    </div>
  );
}


const PAGE_URL = "https://ayush404.in/lab/antigravity-free-llm-models/";
const PAGE_TITLE = "Free LLM Models in Antigravity: Complete Setup Guide";

function ShareBar() {
  const [copied, setCopied] = useState(false);
  const text = encodeURIComponent(PAGE_TITLE);
  const url = encodeURIComponent(PAGE_URL);
  const links = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?text=${text}&url=${url}`, icon: "𝕏" },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`, icon: "in" },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${text}%20${url}`, icon: "✆" },
  ];
  return (
    <div className="blog-share" aria-label="Share this guide">
      <span className="blog-share-label"><Share2 size={16} /> Share this guide</span>
      {links.map((l) => (
        <a key={l.label} className="blog-share-btn" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}>
          <span aria-hidden="true">{l.icon}</span>
        </a>
      ))}
      <button type="button" className="blog-share-btn blog-share-copy" aria-label="Copy link"
        onClick={() => { navigator.clipboard.writeText(PAGE_URL); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
        {copied ? <Check size={16} /> : <Link2 size={16} />} {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="blog-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

const TOC = [
  ["ai-prompt", "Fast way: AI prompt"],
  ["how-it-works", "How it works"],
  ["gemini-key", "Option 1: Gemini API key"],
  ["free-models", "Option 2: Free models setup"],
  ["simpler", "Simpler alternative"],
  ["troubleshooting", "Troubleshooting"],
  ["tips", "Tips & good practice"],
  ["faq", "FAQ"],
] as const;

const AI_PROMPT = `Read this guide first: https://ayush404.in/lab/antigravity-free-llm-models/

Then set up free LLM models in my Google Antigravity for me, following the guide step by step.

1. Detect my OS and check my Antigravity, Node.js and port setup.
2. Ask me which route I want: (A) my own Gemini API key, or (B) FreeLLMAPI + agy-byom for the full free model list. If I don't reply, choose B.
3. Ask me for the provider API keys you need (e.g. Google AI Studio, Groq, OpenRouter). I will create them myself and paste them only when you ask. Never print my keys back, never commit them to git, never put them in shell history — store them in environment variables or the app's local key store, localhost only.
4. Run the install and setup commands from the guide for my OS. Explain each command in one line before running it.
5. Verify everything: test the local endpoint, run the doctor/verify checks, restart Antigravity, and confirm the free models appear in the model picker and answer a small test task.
6. If something fails, troubleshoot using the guide's troubleshooting section before asking me.
7. Stop and ask me before anything destructive, paid, or account-changing. Free tiers only.
8. When done, summarise what you installed, which models I can pick, and how to remove it all later.`;

const COMMANDS = {
  testFreeLlm: `# Desktop app (default local endpoint)
curl -s http://127.0.0.1:31415/v1/models \\
  -H "Authorization: Bearer YOUR_FREELLMAPI_UNIFIED_KEY"

# Docker / server install instead uses:
# curl -s http://localhost:3001/v1/models -H "Authorization: Bearer YOUR_FREELLMAPI_UNIFIED_KEY"`,
  installByom: `# macOS / Linux / Windows (Node.js 18+)
npx -y agy-byom@latest install

# Windows, if PowerShell blocks npx.ps1:
# npx.cmd -y agy-byom@latest install

agy-byom doctor
agy-byom verify`,
  openRouterDirect: `# Simpler alternative: skip FreeLLMAPI, add one provider directly.
# Replace the model ID with a current ":free" model from OpenRouter.
export OPENROUTER_API_KEY="YOUR_OPENROUTER_KEY"
agy-byom add-provider --preset openrouter \\
  --api-key-env OPENROUTER_API_KEY \\
  --model openrouter/free --sync
agy-byom doctor
agy-byom verify`,
  testChat: `curl -s http://127.0.0.1:31415/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_FREELLMAPI_UNIFIED_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"auto","messages":[{"role":"user","content":"Reply with OK only."}]}'`,
  remove: `# Remove the gateway and every setting it added
agy-byom uninstall

# Also delete the saved key if you want it gone completely
agy-byom uninstall --purge`,
};

export default function AntigravityFreeLlmGuide() {
  return (
    <>
      <Navigation />
      <main id="main" className="guide-page">
        <header className="guide-hero">
          <div className="guide-hero-badge">
            <span>LAB FIELDGUIDE · 20 MIN SETUP</span>
            <span>FREE MODELS · COPY-PASTE COMMANDS</span>
          </div>
          <BitsText as="h1" className="guide-title">
            Add free LLM models to Antigravity, <em>step by step.</em>
          </BitsText>
          <p className="guide-lead">
            Hit Antigravity’s usage limit mid-project? You can keep coding with free models like
            Qwen, Llama, Nemotron and Mistral right inside Antigravity’s model picker. This guide shows two ways: add your own free <strong>Gemini API key</strong> from Google
            AI Studio, or connect <strong>FreeLLMAPI + agy-byom</strong> to bring a whole list of
            free models from providers like Groq, OpenRouter and NVIDIA into Antigravity — with
            copy-paste commands for every step.
          </p>
          <div className="guide-meta-strip">
            <span>Engineering fieldguide by Ayush Singh</span><span>·</span>
            <span>Google Antigravity · FreeLLMAPI · agy-byom</span><span>·</span>
            <span>Updated 1 Jan 2027</span>
          </div>
          <ShareBar />
        </header>
        <ReadingProgress />
        <nav className="blog-toc" aria-label="On this page">
          <span>On this page</span>
          {TOC.map(([id, label]) => (<a key={id} href={`#${id}`}>{label}</a>))}
        </nav>

        <section className="section guide-section" id="ai-prompt">
          <div className="guide-step-tag">⚡ FAST WAY</div>
          <BitsText as="h2">Paste this prompt to your AI.</BitsText>
          <p className="guide-body">
            Don’t want to read the whole guide? Copy this prompt into Antigravity’s agent — or any
            AI coding assistant — and it will read this page, review the steps, ask you for your
            free API keys, and set everything up for you. Prefer doing it yourself? The full manual
            guide is right below.
          </p>
          <CodeBlock title="Copy-paste prompt for your AI" code={AI_PROMPT} />
        </section>

        <section className="section guide-section" id="how-it-works">
          <div className="guide-step-tag">01 / HOW IT WORKS</div>
          <BitsText as="h2">Two tools, one model list.</BitsText>
          <p className="guide-body">
            The setup is simple once you see the pieces. <strong>FreeLLMAPI</strong> collects your
            free API keys from different providers and combines them behind one local endpoint with
            one unified key, automatically switching providers when one hits its rate limit.{" "}
            <strong>agy-byom</strong> is a small local gateway that adds those models to
            Antigravity’s model picker, so you select Qwen, Llama or Nemotron exactly like a
            built-in model.
          </p>
          <div className="guide-paths-grid">
            <article className="guide-path-card featured">
              <span className="guide-path-badge"><Sparkles size={14} /> FREE PROVIDERS</span>
              <BitsText as="h3">Stack free tiers</BitsText>
              <p>Add free keys from Google AI Studio, Groq, OpenRouter, Cerebras, NVIDIA and more. Each provider gives you a free quota, and together they go a long way for everyday coding.</p>
            </article>
            <article className="guide-path-card">
              <span className="guide-path-badge"><Layers size={14} /> ONE ENDPOINT</span>
              <BitsText as="h3">One unified key</BitsText>
              <p>FreeLLMAPI runs locally and gives you a single OpenAI-compatible endpoint with automatic fallback routing, so a rate limit on one provider moves your request to the next.</p>
            </article>
            <article className="guide-path-card">
              <span className="guide-path-badge"><Zap size={14} /> IN THE PICKER</span>
              <BitsText as="h3">Models where you work</BitsText>
              <p>agy-byom registers the models in Antigravity’s picker on the App, IDE and CLI. Restart Antigravity once, pick your free model, and start building.</p>
            </article>
          </div>
          <div className="blog-callout">
            <strong>Good to know:</strong> free tiers come with per-minute and per-day limits — for
            example OpenRouter’s <code>:free</code> models allow 20 requests/minute and 50/day.
            Adding two or three providers keeps things smooth, and you can always switch back to
            Antigravity’s built-in models anytime.
          </div>
        </section>

        <section className="section guide-section" id="gemini-key">
          <div className="guide-step-tag">02 / OPTION 1 — QUICKEST START</div>
          <BitsText as="h2">Use your own Gemini API key.</BitsText>
          <p className="guide-body">
            If your goal is “keep coding after the Antigravity quota ends”, this is the route
            Google documents. It uses Gemini models only, billed to your Gemini API account — which
            can be the free tier.
          </p>
          <div className="guide-steps-list">
            <div className="guide-step-item"><span className="step-num">1</span><div>
              <BitsText as="h3">Create a key in Google AI Studio</BitsText>
              <p>Go to <a className="text-link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">aistudio.google.com/apikey <ExternalLink size={14} /></a> and create a Gemini API key. Check your project’s free-tier limits in AI Studio first — they are per project, per model, and the newest models can be as low as tens of requests per day.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">2</span><div>
              <BitsText as="h3">Add it in Antigravity</BitsText>
              <p>Sign in to the desktop Antigravity App with a <strong>personal</strong> Google Account (Workspace and enterprise accounts are not eligible). Open <strong>Settings → Models → API Keys</strong>, paste the key into <strong>Gemini API Key</strong>, press Enter, then click <strong>Relaunch</strong>. The status should change to Active and the model selector shows “Using your Gemini API key”.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">3</span><div>
              <BitsText as="h3">Know the trade-offs</BitsText>
              <p>While the key is active it always takes precedence over your plan quota, there is no automatic fallback if it rate-limits, partner models such as Claude are unavailable locally, and cloud conversations still use plan quota. To switch back, delete the key in the same settings screen and relaunch. The key is stored locally in your OS credential manager (a 0600 file on Linux).</p>
            </div></div>
          </div>
        </section>

        <section className="section guide-section" id="free-models">
          <div className="guide-step-tag">03 / OPTION 2 — FULL FREE MODEL LIST</div>
          <BitsText as="h2">Add free models with FreeLLMAPI + agy-byom.</BitsText>
          <p className="guide-body">
            Prerequisites: Antigravity installed and signed in once, Node.js 18+, and ports 31415
            (or 3001) and 24180 free on localhost. Architecture: Antigravity → agy-byom gateway
            (127.0.0.1:24180) → FreeLLMAPI (127.0.0.1:31415/v1) → your providers. “Local” only
            describes the routers — your prompts and code still go to whichever provider serves the
            request, including fallback providers.
          </p>
          <div className="guide-steps-list">
            <div className="guide-step-item"><span className="step-num">1</span><div>
              <BitsText as="h3">Install FreeLLMAPI from its official release</BitsText>
              <p>Download the desktop app from the <a className="text-link" href="https://github.com/tashfeenahmed/freellmapi/releases/latest" target="_blank" rel="noopener noreferrer">FreeLLMAPI releases page <ExternalLink size={14} /></a> (on Windows the Microsoft Store build is signed; the .exe is not, so verify its SHA-256 and never disable Smart App Control to force it). Docker users run the server build instead, which listens on localhost:3001.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">2</span><div>
              <BitsText as="h3">Add two or three free provider keys</BitsText>
              <p>Open FreeLLMAPI → <strong>Keys</strong> and add keys you created yourself, for example Google AI Studio, Groq and OpenRouter. Wait for each health check to pass, then copy the <strong>Unified API Key</strong> from the Keys header. Provider keys are stored encrypted locally; never paste them into a chat, screenshot or video.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">3</span><div>
              <BitsText as="h3">Verify the endpoint before touching Antigravity</BitsText>
              <CodeBlock title="Test FreeLLMAPI" code={COMMANDS.testFreeLlm} />
              <p>You should get a JSON model list. A 401 means the unified key is wrong; a connection error means FreeLLMAPI is not running or you used the Docker port for the desktop app (31415) or vice versa (3001).</p>
              <CodeBlock title="Test a chat completion" code={COMMANDS.testChat} />
            </div></div>
            <div className="guide-step-item"><span className="step-num">4</span><div>
              <BitsText as="h3">Install agy-byom yourself</BitsText>
              <CodeBlock title="Install agy-byom" code={COMMANDS.installByom} />
              <p>The installer verifies the release SHA-256, registers a background user service and installs the BYOM Studio plugin. Prefer this over <code>curl | bash</code> one-liners from videos; if you use a script installer, read it first.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">5</span><div>
              <BitsText as="h3">Connect FreeLLMAPI as a custom provider</BitsText>
              <p>Open <strong>BYOM Studio</strong> from Antigravity’s Plugins, or <code>http://127.0.0.1:24180/studio</code> in your browser (loopback only). In <strong>Connect</strong>, add a custom OpenAI-compatible provider: name <code>FreeLLMAPI</code>, base URL <code>http://127.0.0.1:31415/v1</code> (desktop) or <code>http://localhost:3001/v1</code> (Docker), API key = your unified key. Click <strong>Fetch models</strong>, keep only tool-capable chat models (skip embedding, image and audio models), run <strong>Test</strong> / <strong>Test tools</strong>, then <strong>Save &amp; Apply</strong>.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">6</span><div>
              <BitsText as="h3">Restart Antigravity fully and pick a model</BitsText>
              <p>Quit Antigravity completely — reloading the window is not enough — then reopen it and choose a <code>byom/…</code> model in the picker. Send a small test task first and confirm in BYOM Studio → Usage that the request counted. If the model answers like a plain chatbot and cannot use tools, that model’s tool calling is the limit, not your setup: switch to a tool-capable model and re-run Test tools.</p>
            </div></div>
          </div>
        </section>

        <section className="section guide-section" id="simpler">
          <div className="guide-step-tag">04 / SIMPLER ALTERNATIVE</div>
          <BitsText as="h2">Skip the router: one provider, directly.</BitsText>
          <p className="guide-body">
            Most people do not need a multi-provider pool. agy-byom has presets for OpenRouter, Groq,
            Gemini, NVIDIA and others, so you can add a single free key with the key read from an
            environment variable — never typed into shell history or a chat prompt.
          </p>
          <CodeBlock title="Add OpenRouter directly" code={COMMANDS.openRouterDirect} />
          <p className="guide-body">
            Fewer moving parts means fewer failure modes: no second local server to keep running, and
            rate-limit errors point at one provider whose limits you can actually read.
          </p>
        </section>

        <section className="section guide-section" id="troubleshooting">
          <div className="guide-step-tag">05 / TROUBLESHOOTING</div>
          <BitsText as="h2">When models do not show up.</BitsText>
          <div className="guide-steps-list">
            <div className="guide-step-item"><span className="step-num">1</span><div>
              <BitsText as="h3">Run the built-in diagnostics first</BitsText>
              <p><code>agy-byom doctor</code> should show a running gateway, in-sync settings and a passing probe per model. <code>agy-byom verify</code> checks the picker chain and names where it breaks; <code>agy-byom fix</code> repairs what is safe to repair. Do not reinstall blindly.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">2</span><div>
              <BitsText as="h3">429 errors</BitsText>
              <p>That is a provider free-tier limit, not an Antigravity bug. Wait for the reset, switch model/provider, or add another provider key to FreeLLMAPI so fallback has somewhere to go. </p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">3</span><div>
              <BitsText as="h3">Model listed but requests fail</BitsText>
              <p>Check FreeLLMAPI is still running, the base URL ends in <code>/v1</code>, and the unified key matches. Then test the endpoint with the curl commands above to separate router problems from gateway problems.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">4</span><div>
              <BitsText as="h3">Remove everything cleanly</BitsText>
              <CodeBlock title="Uninstall agy-byom" code={COMMANDS.remove} />
              <p>Then delete the FreeLLMAPI app and its data folder, and revoke provider keys you no longer use in each provider’s dashboard.</p>
            </div></div>
          </div>
        </section>

        <section className="section guide-section" id="tips">
          <div className="guide-step-tag">06 / TIPS & GOOD PRACTICE</div>
          <BitsText as="h2">Simple habits for a smooth setup.</BitsText>
          <p className="guide-body">
            <ShieldCheck size={16} /> Keep both tools running locally on your own machine, use
            dedicated API keys for this setup, and keep your keys private — never share them in
            screenshots, chats or public code. Free models are great for learning, prototypes and
            everyday coding; for client or production work, a paid API gives you higher limits and
            stronger privacy terms.
          </p>
        </section>

        <section className="section guide-section" id="related">
          <div className="guide-step-tag">RELATED GUIDES</div>
          <BitsText as="h2">Limit finished? Keep coding free.</BitsText>
          <p className="guide-body">
            If your Antigravity quota ends again, see <a href="/lab/antigravity-limit-free-llm-alternatives/">Antigravity limit over: free LLM API alternatives</a> for
            current Gemini, OpenRouter and Groq limits, <a href="/lab/deepseek-harness-guide/">DeepSeek Harness (dsh)</a> for DeepSeek's open-source agent
            harness, and <a href="/lab/typo3-ai-agent-skills/">TYPO3 AI agent skills</a> plus <a href="/lab/typo3-ai-extensions-plugins/">TYPO3 AI extensions</a> if
            you code TYPO3 with AI agents.
          </p>
        </section>

        <section className="section guide-section" id="faq">
          <div className="guide-step-tag">07 / FAQ</div>
          <BitsText as="h2">Frequently asked questions.</BitsText>
          <div className="guide-steps-list">
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">Can I add Qwen, Llama or Nemotron to Antigravity?</BitsText>
              <p>Yes — with the agy-byom gateway in Option 2 above, free models from your providers appear directly in Antigravity’s model picker. If you only need Gemini, Option 1 uses Antigravity’s built-in API key setting.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">What do the FreeLLMAPI setup-claude and setup-qwen commands do?</BitsText>
              <p>Commands like <code>npx freellmapi setup-claude --url http://127.0.0.1:31415</code> and <code>npx freellmapi setup-qwen --url http://127.0.0.1:31415</code> point those coding tools at your local FreeLLMAPI gateway instead of a paid API. The <code>--url</code> is the gateway running on your own machine (desktop port 31415, Docker usually 3001). FreeLLMAPI must be running first, and the tool still needs your unified FreeLLMAPI key — never paste provider keys into prompts or public code.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">What does agy-byom mean?</BitsText>
              <p>BYOM means "bring your own model". agy-byom is the local gateway that registers your own provider models — free or paid — in Antigravity's model picker. BYOM Studio is its local settings page at <code>http://127.0.0.1:24180/studio</code>, reachable only from your own machine.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">How much free usage do I get?</BitsText>
              <p>It depends on the providers you add. Each free tier has its own per-minute and per-day limits, and FreeLLMAPI’s fallback routing spreads requests across them, so adding a few providers gives you plenty of room for daily coding.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">Can I switch back to Antigravity’s built-in models?</BitsText>
              <p>Anytime. Pick a built-in model in the picker, delete your Gemini API key in Settings to return to plan quota, or run <code>agy-byom uninstall</code> to remove the gateway completely.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">Why does the free model only chat and not edit files?</BitsText>
              <p>Antigravity’s agent needs reliable tool calling. Some free models lack it or implement it poorly. Pick a tool-capable model, run BYOM Studio’s Test tools, and keep expectations below frontier-model quality.</p>
            </div></div>
          </div>
        </section>

        <section className="section guide-section" id="sources">
          <div className="guide-step-tag">08 / SOURCES</div>
          <BitsText as="h2">Useful links.</BitsText>
          <p className="guide-body">
            <a className="text-link" href="https://antigravity.google/docs/models/" target="_blank" rel="noopener noreferrer">Google Antigravity models &amp; API key documentation <ExternalLink size={14} /></a><br />
            <a className="text-link" href="https://github.com/tashfeenahmed/freellmapi" target="_blank" rel="noopener noreferrer">FreeLLMAPI on GitHub <ExternalLink size={14} /></a><br />
            <a className="text-link" href="https://github.com/minhdevtry/agy-byom" target="_blank" rel="noopener noreferrer">agy-byom on GitHub <ExternalLink size={14} /></a><br />
            <a className="text-link" href="https://www.instagram.com/reel/DhbIlLNTPdi/" target="_blank" rel="noopener noreferrer">Karo Coding reel that inspired this guide <ExternalLink size={14} /></a><br />
            <a className="text-link" href="https://www.youtube.com/watch?v=N18i5MYJBWE" target="_blank" rel="noopener noreferrer">YouTube tutorial on this setup <ExternalLink size={14} /></a>
          </p>
          <ShareBar />
          <p className="guide-body" style={{fontSize:"0.9em",opacity:0.85}}>Did this guide help? <a className="text-link" href="https://buymeacoffee.com/ayush404" target="_blank" rel="noopener noreferrer">☕ Buy Ayush a coffee</a></p>
          <AuthorBox />
          <div className="guide-cta-box">
            <BitsText as="h2">More hands-on guides</BitsText>
            <p>Browse the lab for the animated mascot build and the free custom-domain email setup.</p>
            <div className="guide-cta-actions">
              <BitsControl as="a" className="button primary" href="/lab/">Open Lab &amp; guides <Arrow /></BitsControl>
              <BitsControl as="a" className="text-link" href="/lab/custom-domain-email/">Free custom domain email guide <Arrow /></BitsControl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
