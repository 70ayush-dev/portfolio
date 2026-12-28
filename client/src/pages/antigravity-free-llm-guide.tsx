import { useState } from "react";
import { Navigation, Footer, Arrow } from "../components/platform-layout";
import { BitsText, BitsControl } from "../components/reactbits/experience";
import { Copy, Check, ExternalLink, ShieldCheck, TriangleAlert } from "lucide-react";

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
  remove: `# Remove the unofficial gateway and every setting it added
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
            <span>LAB FIELDGUIDE · VERIFIED 28 DEC 2026</span>
            <span>OFFICIAL + UNOFFICIAL ROUTES</span>
          </div>
          <BitsText as="h1" className="guide-title">
            Free LLM models in Antigravity, <em>without the “unlimited” myth.</em>
          </BitsText>
          <p className="guide-lead">
            <strong>Direct answer:</strong> Google Antigravity officially supports only your own{" "}
            <strong>Gemini API key</strong> from Google AI Studio, on a personal Google Account in the
            desktop app. Qwen, Llama, Nemotron and Mistral do <strong>not</strong> appear in
            Antigravity’s model list through any official setting. The viral setup works by adding two
            unofficial local tools — FreeLLMAPI, which pools free provider keys behind one endpoint,
            and agy-byom, a local gateway that registers those models in Antigravity’s picker. It is
            not unlimited: you spend your own providers’ free quotas, and it can break or conflict
            with Antigravity’s terms. This guide gives you the safe official route first, then the
            unofficial route done manually — no pasting a stranger’s prompt with your key inside it.
          </p>
          <div className="guide-meta-strip">
            <span>Engineering fieldguide by Ayush Singh</span><span>·</span>
            <span>Google Antigravity · FreeLLMAPI · agy-byom</span><span>·</span>
            <span>Checked against official docs</span>
          </div>
        </header>

        <section className="section guide-section">
          <div className="guide-step-tag">01 / WHAT THE VIDEOS GET RIGHT AND WRONG</div>
          <BitsText as="h2">Review verdict: real mechanism, oversold claim.</BitsText>
          <p className="guide-body">
            I reviewed the Instagram reel by Karo Coding and the YouTube tutorial Ayush shared, then
            checked every step against Google’s Antigravity documentation and the two open-source
            projects’ own READMEs. The core mechanism is real. The framing is not.
          </p>
          <div className="guide-paths-grid">
            <article className="guide-path-card featured">
              <span className="guide-path-badge">CORRECT</span>
              <BitsText as="h3">The pieces exist</BitsText>
              <p>
                FreeLLMAPI is an open-source local router: add free keys from providers such as
                Google, Groq, OpenRouter, Cerebras or NVIDIA, and it exposes one OpenAI-compatible
                endpoint with one unified key and automatic fallback when a provider rate-limits.
                agy-byom is an independent local gateway (127.0.0.1:24180) that adds OpenAI- or
                Anthropic-compatible models to Antigravity’s picker without patching Google’s app.
                Restarting Antigravity after syncing is genuinely required.
              </p>
            </article>
            <article className="guide-path-card">
              <span className="guide-path-badge">MISLEADING</span>
              <BitsText as="h3">“Unlimited” and token maths</BitsText>
              <p>
                Nothing becomes unlimited. Every request still counts against a provider’s free
                tier — for example OpenRouter’s <code>:free</code> models allow 20 requests/minute
                and 50/day (1,000/day only after buying $10 of credits), and Gemini’s free tier is
                per-project with model-specific daily caps. Adding more providers spreads the load;
                headline figures like “10.1 billion tokens/month” assume you max out every provider
                in the catalogue, which no single account does.
              </p>
            </article>
            <article className="guide-path-card">
              <span className="guide-path-badge">UNSAFE AS SHOWN</span>
              <BitsText as="h3">Paste-a-prompt + “Allow”</BitsText>
              <p>
                Both videos tell you to paste a setup prompt from a pinned comment or document,
                insert your unified key, and click Allow so the agent runs setup commands on your
                machine. That hands shell access to text you did not write, with a credential
                embedded in chat history. Do the same steps yourself with the commands below, keep
                keys in environment variables, and read any prompt before an agent executes it.
              </p>
            </article>
          </div>
          <p className="guide-body">
            <TriangleAlert size={16} /> Also note: FreeLLMAPI’s own README says it is for{" "}
            <strong>personal experimentation, not production</strong>, and that each provider’s terms
            still apply when traffic is proxied. agy-byom states it is not endorsed by Google and
            asks you to review Antigravity’s terms before enabling integrations. Unlocking paid-tier
            features such as Orchestrator on a free plan is exactly the kind of use that can put an
            account at risk — this guide does not enable that.
          </p>
        </section>

        <section className="section guide-section">
          <div className="guide-step-tag">02 / ROUTE A — OFFICIAL AND SAFE</div>
          <BitsText as="h2">Use your own Gemini API key (official).</BitsText>
          <p className="guide-body">
            If your goal is simply “keep coding after the Antigravity quota ends”, this is the route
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

        <section className="section guide-section">
          <div className="guide-step-tag">03 / ROUTE B — UNOFFICIAL, MANUAL SETUP</div>
          <BitsText as="h2">Free models in the picker via FreeLLMAPI + agy-byom.</BitsText>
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

        <section className="section guide-section">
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

        <section className="section guide-section">
          <div className="guide-step-tag">05 / TROUBLESHOOTING</div>
          <BitsText as="h2">When models do not show up.</BitsText>
          <div className="guide-steps-list">
            <div className="guide-step-item"><span className="step-num">1</span><div>
              <BitsText as="h3">Run the built-in diagnostics first</BitsText>
              <p><code>agy-byom doctor</code> should show a running gateway, in-sync settings and a passing probe per model. <code>agy-byom verify</code> checks the picker chain and names where it breaks; <code>agy-byom fix</code> repairs what is safe to repair. Do not reinstall blindly.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">2</span><div>
              <BitsText as="h3">429 errors</BitsText>
              <p>That is a provider free-tier limit, not an Antigravity bug. Wait for the reset, switch model/provider, or add another provider key to FreeLLMAPI so fallback has somewhere to go. Creating extra accounts to dodge a provider’s limits can violate that provider’s terms.</p>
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

        <section className="section guide-section">
          <div className="guide-step-tag">06 / SECURITY AND PRIVACY</div>
          <BitsText as="h2">Rules that keep this setup safe.</BitsText>
          <p className="guide-body">
            <ShieldCheck size={16} /> Keep both routers bound to localhost only — never expose them to
            your LAN or the internet. Use dedicated, revocable API keys for this experiment, separate
            from production keys. Remember free tiers may use your prompts to improve the provider’s
            products (Gemini’s free tier does), so do not send client code, secrets or personal data
            through free models. Verify downloads against the projects’ published SHA-256 checksums,
            and treat any “master prompt” that asks an agent to run commands with your key inside it
            as untrusted code.
          </p>
        </section>

        <section className="section guide-section">
          <div className="guide-step-tag">07 / FAQ</div>
          <BitsText as="h2">Frequently asked questions.</BitsText>
          <div className="guide-steps-list">
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">Can I add Qwen, Llama or Nemotron to Antigravity officially?</BitsText>
              <p>No. Google’s documentation supports selecting from Antigravity’s built-in model list, or adding your own Gemini API key on a personal account. Third-party models in the picker require an unofficial local gateway such as agy-byom.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">Is FreeLLMAPI + agy-byom unlimited and free?</BitsText>
              <p>It is free to run, but not unlimited. You consume your own providers’ free-tier quotas, each with per-minute and per-day limits. Pooling several providers delays the wall; it does not remove it.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">Will this get my Google account banned?</BitsText>
              <p>Nobody can promise that. agy-byom is independent, not endorsed by Google, and its README tells you to review Antigravity’s terms. Using your own provider keys is a different thing from extracting Google credentials or piggybacking on Antigravity quota, but unofficial integrations always carry account risk. The official Gemini-key route carries none of that risk.</p>
            </div></div>
            <div className="guide-step-item"><span className="step-num">Q</span><div>
              <BitsText as="h3">Why does the free model only chat and not edit files?</BitsText>
              <p>Antigravity’s agent needs reliable tool calling. Some free models lack it or implement it poorly. Pick a tool-capable model, run BYOM Studio’s Test tools, and keep expectations below frontier-model quality.</p>
            </div></div>
          </div>
        </section>

        <section className="section guide-section">
          <div className="guide-step-tag">08 / SOURCES</div>
          <BitsText as="h2">Sources checked for this guide.</BitsText>
          <p className="guide-body">
            <a className="text-link" href="https://antigravity.google/docs/models/" target="_blank" rel="noopener noreferrer">Google Antigravity models &amp; API key documentation <ExternalLink size={14} /></a><br />
            <a className="text-link" href="https://github.com/tashfeenahmed/freellmapi" target="_blank" rel="noopener noreferrer">FreeLLMAPI on GitHub <ExternalLink size={14} /></a><br />
            <a className="text-link" href="https://github.com/minhdevtry/agy-byom" target="_blank" rel="noopener noreferrer">agy-byom on GitHub <ExternalLink size={14} /></a><br />
            <a className="text-link" href="https://www.instagram.com/reel/DhbIlLNTPdi/" target="_blank" rel="noopener noreferrer">Karo Coding reel reviewed <ExternalLink size={14} /></a><br />
            <a className="text-link" href="https://www.youtube.com/watch?v=N18i5MYJBWE" target="_blank" rel="noopener noreferrer">YouTube tutorial reviewed <ExternalLink size={14} /></a>
          </p>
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
