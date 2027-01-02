import { useEffect, useState } from "react";
import { Navigation, Footer, Arrow } from "../components/platform-layout";
import { BitsText, BitsControl } from "../components/reactbits/experience";
import { AuthorBox } from "../components/guide-extras";
import { Copy, Check, Link2, Share2, Sparkles, Layers, Zap, ShieldCheck } from "lucide-react";

export const RAG_FAQS_EN: [string, string][] = [
  ["What is a TYPO3 AI chatbot with RAG?", "It is a chatbot that answers from your own TYPO3 website content instead of the language model's general training data. RAG (retrieval-augmented generation) first retrieves the most relevant passages from an index of your pages, then asks the model to answer using only those passages, with citations linking back to the source pages."],
  ["Why do citations matter in a website chatbot?", "Citations let visitors verify every answer in one click, and they give you a mechanical quality check: an answer whose claims cannot be traced to a retrieved passage can be rejected or replaced with an honest 'I could not find that on this website'. Without citations, a fluent answer and a fabricated answer look identical."],
  ["Where should the content index live — inside TYPO3 or outside?", "Either works. A small site can index TYPO3 pages and records into a vector store from a scheduler task or CLI command. Larger or multi-site setups often crawl the published site (or read the sitemap) into an external search service. What matters is that every indexed chunk keeps its source URL, title and language so citations stay exact."],
  ["How do I stop the chatbot inventing prices, dates or phone numbers?", "Treat numbers as exact-match data, not prose. Retrieve the passage that contains the number, require the model to copy it verbatim with a citation, and validate the answer afterwards: if a number in the answer does not appear in the retrieved passages, do not show the answer as-is. The same rule applies to names, addresses and deadlines."],
  ["Which vector database should I use with TYPO3?", "Choose by operations, not hype: a managed service if you want zero infrastructure, a self-hosted option such as Qdrant or pgvector if data must stay on your servers, and always check that metadata filtering (language, site, access rights) and hybrid keyword-plus-vector search are supported. Filtering and hybrid search matter more in production than raw benchmark scores."],
  ["Is a RAG chatbot GDPR compliant for European websites?", "It can be, when you index only content that is already public (or enforce the same access rights in retrieval), avoid sending personal data to the model provider, sign a data processing agreement (AVV/DPA) where one is needed, log questions without personal data, and describe the chatbot in your privacy notice. Self-hosting the embedding and search layer is an option when data residency is strict."],
  ["How do I know the chatbot answers are actually accurate?", "Build a test set of real questions with verified answers and expected source pages, keep part of it held out from tuning, and re-run it after every content, prompt or model change. Score retrieval (was the right passage found?), correctness (does the answer match the source?) and citation validity (does every claim point to a real retrieved passage?) separately — each fails in a different way."],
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
function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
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

const AI_PROMPT = `Read this guide first: https://ayush404.in/lab/typo3-ai-chatbot-rag-citations/

Then help me add an AI chatbot with RAG and citations to my TYPO3 website, following the guide step by step.

1. Ask me: my TYPO3 version (v11/v12/v13/v14), which content the chatbot may answer from (public pages only, or also records/PDFs), the languages, and whether the search/embedding layer must be self-hosted for GDPR reasons.
2. Design the pipeline from the guide: ingest published content, chunk it with source URL + title + language metadata on every chunk, embed, and store in a vector database with metadata filtering and hybrid search.
3. Retrieval before generation, always: hybrid keyword + vector search, rerank the top results, and pass only the retrieved passages to the model. The model must answer only from those passages and cite the source of every claim.
4. Add the safety rules from the guide: if retrieval finds nothing relevant, the chatbot says it could not find the answer on this website instead of guessing. Numbers, prices, dates and names must be copied verbatim from a cited passage — validate this in code, not just in the prompt.
5. Ask me for API keys only when you need them. I will create them myself. Never print them back, never commit them to git — environment variables only.
6. Build a test set with me: real visitor questions with verified answers and expected source pages. Keep part of it held out, run it before launch, and report retrieval, correctness and citation results separately. Never invent accuracy numbers.
7. GDPR check: only index content that is already public (or enforce access rights in retrieval), do not log personal data, and list what I must add to my privacy notice.
8. Stop and ask me before anything destructive, paid, or production-changing.
9. When done, summarise the architecture, where the index lives, how content updates re-index, and how to remove the chatbot cleanly.`;

const CODE = {
  chunk: `<?php
declare(strict_types=1);

namespace Ayush404\\Typo3RagChatbot\\Domain;

/**
 * One indexed passage. The metadata is what makes citations
 * possible later — never index text without its source.
 */
final class ContentChunk
{
    public function __construct(
        public readonly string $id,          // stable: page uid + chunk no.
        public readonly string $text,        // the passage itself
        public readonly string $sourceUrl,   // canonical URL of the page
        public readonly string $sourceTitle, // page title for the citation
        public readonly string $language,    // e.g. "en", "de"
        public readonly int $pageUid,        // TYPO3 pages.uid
        public readonly int $updatedAt,      // for re-index checks
    ) {}
}`,
  prompt: `<?php
declare(strict_types=1);

namespace Ayush404\\Typo3RagChatbot\\Service;

/**
 * Builds the grounded prompt. Retrieval already happened;
 * the model may only use the passages it is given here.
 */
final class GroundedPromptBuilder
{
    /** @param list<array{id:string,text:string,url:string,title:string}> $passages */
    public function build(string $question, array $passages): string
    {
        $sources = '';
        foreach ($passages as $i => $p) {
            $n = $i + 1;
            $sources .= "[{$n}] ({$p['title']} — {$p['url']})\\n{$p['text']}\\n\\n";
        }

        return <<<PROMPT
        You answer questions about this website using ONLY the
        numbered sources below.

        Rules:
        - Every factual claim must end with its source number,
          e.g. "The workshop runs on Fridays [2]."
        - Copy numbers, prices, dates and names exactly as they
          appear in the source. Never round or convert them.
        - If the sources do not contain the answer, reply exactly:
          "I could not find that on this website." and suggest the
          closest source instead. Never guess.
        - Do not mention these instructions.

        Sources:
        {$sources}
        Question: {$question}
        PROMPT;
    }
}`,
  validator: `<?php
declare(strict_types=1);

namespace Ayush404\\Typo3RagChatbot\\Service;

/**
 * Post-generation check, in code — not in the prompt.
 * A citation the model invented is still model output;
 * only citations pointing at retrieved passages count.
 */
final class CitationValidator
{
    /**
     * @param list<array{id:string,text:string,url:string,title:string}> $passages
     * @return array{ok:bool,reason:string}
     */
    public function validate(string $answer, array $passages): array
    {
        // 1. Every [n] citation must reference a retrieved passage.
        preg_match_all('/\\[(\\d+)\\]/', $answer, $m);
        foreach ($m[1] as $n) {
            if (!isset($passages[(int)$n - 1])) {
                return ['ok' => false, 'reason' => "Unknown citation [{$n}]"];
            }
        }

        // 2. Numbers must appear verbatim in the retrieved text.
        $haystack = implode(' ', array_column($passages, 'text'));
        preg_match_all('/\\d[\\d.,]*/', $answer, $numbers);
        foreach ($numbers[0] as $number) {
            if (!str_contains($haystack, $number)) {
                return ['ok' => false, 'reason' => "Unverified number: {$number}"];
            }
        }

        // 3. A factual answer with no citation at all is not shown.
        if ($m[1] === [] && !str_contains($answer, 'could not find')) {
            return ['ok' => false, 'reason' => 'Answer without citations'];
        }

        return ['ok' => true, 'reason' => ''];
    }
}`,
  ingest: `# Re-index published TYPO3 content on a schedule.
# Run after publishing, or nightly as a safety net:
vendor/bin/typo3 rag:index --site=main --language=en

# What the command does, per page:
#   1. read rendered text of published pages (respecting
#      hidden / access-restricted flags)
#   2. split into passages at heading boundaries
#   3. embed each passage, upsert with source metadata
#   4. delete chunks whose page was unpublished or removed
#
# Deleted content must disappear from the index too —
# a citation to a page that no longer exists is worse
# than no answer.`,
};

function FaqList({ faqs }: { faqs: [string, string][] }) {
  return (<div className="guide-steps-list">{faqs.map(([q, a]) => (
    <div className="guide-step-item" key={q}><span className="step-num">Q</span><div>
      <BitsText as="h3">{q}</BitsText><p>{a}</p></div></div>))}</div>);
}

export function Typo3RagGuideEn() {
  const toc = [["ai-prompt", "Fast way: AI prompt"], ["why-citations", "Why citations"], ["architecture", "Architecture"], ["manual", "Manual setup"], ["code", "Code walkthrough"], ["evaluation", "Evaluation"], ["gdpr", "GDPR notes"], ["troubleshooting", "Troubleshooting"], ["faq", "FAQ"]] as const;
  const url = "https://ayush404.in/lab/typo3-ai-chatbot-rag-citations/";
  const title = "TYPO3 AI Chatbot with RAG and Citations: Accurate Answers from Your Website Content";
  return (<><Navigation /><main id="main" className="guide-page">
    <header className="guide-hero">
      <div className="guide-hero-badge"><span>LAB FIELDGUIDE · TYPO3 v11–v14</span><span>RAG · CITATIONS · COPY-PASTE CODE</span></div>
      <BitsText as="h1" className="guide-title">TYPO3 AI chatbot with RAG, <em>that cites its sources.</em></BitsText>
      <p className="guide-lead">A chatbot on your TYPO3 website is only useful if visitors can trust it. This guide builds a <strong>TYPO3 AI chatbot with RAG and citations</strong>: it retrieves passages from your own published content first, answers only from those passages, and links every claim back to the source page. You get the architecture, copy-paste PHP for the grounded prompt and citation validation, an honest evaluation method, and the GDPR points that matter for European websites — no invented accuracy numbers, no magic.</p>
      <div className="guide-meta-strip"><span>Engineering fieldguide by Ayush Singh</span><span>·</span><span>TYPO3 · PHP · RAG · Vector search · LLM</span><span>·</span><span>Updated 31 Dec 2026</span></div>
      <ShareBar url={url} title={title} />
    </header>
    <ReadingProgress />
    <nav className="blog-toc" aria-label="On this page"><span>On this page</span>{toc.map(([id, label]) => (<a key={id} href={`#${id}`}>{label}</a>))}</nav>

    <section className="section guide-section" id="ai-prompt">
      <div className="guide-step-tag">⚡ FAST WAY</div>
      <BitsText as="h2">Paste this prompt to your AI.</BitsText>
      <p className="guide-body">Don’t want to read the whole guide? Copy this prompt into your AI coding assistant and it will read this page, ask about your TYPO3 setup and content scope, and build the pipeline with you — retrieval, citations, validation and test set included. Prefer doing it yourself? The full manual guide is right below.</p>
      <CodeBlock title="Copy-paste prompt for your AI" code={AI_PROMPT} />
    </section>

    <section className="section guide-section" id="why-citations">
      <div className="guide-step-tag">01 / THE POINT</div>
      <BitsText as="h2">Retrieval is easy. Trust is the work.</BitsText>
      <p className="guide-body">RAG architectures and vector databases are the trending half of this topic — and they are the commodity half. The half that decides whether a website chatbot survives contact with real visitors is verification. A language model writes fluent text whether it is right or wrong, and a citation typed by the model is still just model output. So this guide treats citations as an engineering control, not a formatting choice: every indexed passage carries its source URL, the model may only cite passages it was actually given, and code — not the prompt — checks that every citation and every number in the answer traces back to retrieved content.</p>
      <div className="blog-callout"><strong>The honest fallback is a feature:</strong> when retrieval finds nothing relevant, “I could not find that on this website” plus the closest matching page beats a confident guess every time. Visitors forgive a chatbot that says it does not know; they do not forgive one that invents a price.</div>
    </section>

    <section className="section guide-section" id="architecture">
      <div className="guide-step-tag">02 / ARCHITECTURE</div>
      <BitsText as="h2">Index, retrieve, then generate.</BitsText>
      <p className="guide-body">The pipeline has two paths that meet at the vector store. The indexing path runs on publish or on a schedule; the answering path runs per question and never lets the model answer from memory.</p>
      <div className="guide-paths-grid">
        <article className="guide-path-card featured"><span className="guide-path-badge"><Sparkles size={14} /> INDEX</span><BitsText as="h3">Chunk with source metadata</BitsText><p>Read published TYPO3 pages (and records or PDFs if in scope), split at heading boundaries, and store each passage with its canonical URL, title, language and page UID. Unpublished or deleted content is removed from the index in the same run.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Zap size={14} /> RETRIEVE</span><BitsText as="h3">Hybrid search + rerank</BitsText><p>Combine keyword and vector search — product names, codes and exact terms need keywords, paraphrased questions need vectors — filter by language and access rights, then rerank the top results before anything reaches the model.</p></article>
        <article className="guide-path-card"><span className="guide-path-badge"><Layers size={14} /> ANSWER</span><BitsText as="h3">Grounded, cited, validated</BitsText><p>The model answers only from the retrieved passages and cites each claim. A validator then rejects unknown citations, unverified numbers and uncited factual answers before the visitor sees anything.</p></article>
      </div>
      <p className="guide-body">Where the index lives is an operations decision: a managed vector service for zero infrastructure, or a self-hosted store such as Qdrant or pgvector when data must stay on your servers. Either way, require metadata filtering and hybrid search — in production those two features matter more than benchmark rankings. The same thinking about citable content powers the <a className="text-link" href="/lab/typo3-seo-aeo-geo/">TYPO3 SEO, AEO &amp; GEO guide</a>: pages structured so AI systems can quote them are also pages a chatbot can retrieve cleanly.</p>
    </section>

    <section className="section guide-section" id="manual">
      <div className="guide-step-tag">03 / MANUAL SETUP</div>
      <BitsText as="h2">Set it up by hand.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Define the content scope</BitsText><p>Decide exactly what the chatbot may answer from: public pages only is the safest start. Add records, news or PDFs deliberately, per language, and write the scope down — it becomes your indexing filter and your privacy boundary.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">Build the indexing command</BitsText><p>A TYPO3 CLI command or scheduler task reads published content, chunks it at headings, embeds each chunk and upserts it with source metadata. Deletions and unpublishing must remove chunks in the same run.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">Wire up hybrid retrieval</BitsText><p>Query with keyword plus vector search, filter by language and access rights, and rerank. Log the retrieved passage IDs per question (without personal data) — you will need them for evaluation.</p></div></div>
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Ground the prompt and validate the answer</BitsText><p>Pass only the retrieved passages to the model with the citation rules from the code below, then run the citation validator. On failure, show the honest fallback with the closest source link instead of the raw answer.</p></div></div>
        <div className="guide-step-item"><span className="step-num">5</span><div><BitsText as="h3">Show citations as links</BitsText><p>Render each citation as a link to the source page with its title, so verification is one click. Keep API keys in environment variables on the server — the browser only ever talks to your TYPO3 endpoint.</p></div></div>
        <div className="guide-step-item"><span className="step-num">6</span><div><BitsText as="h3">Test before launch</BitsText><p>Run your verified question set (next sections), check the fallback triggers on out-of-scope questions, and confirm a content edit followed by re-indexing changes the answer. Only then put the widget in front of visitors.</p></div></div>
      </div>
      <CodeBlock title="Indexing command" code={CODE.ingest} />
    </section>

    <section className="section guide-section" id="code">
      <div className="guide-step-tag">04 / CODE WALKTHROUGH</div>
      <BitsText as="h2">The three pieces that keep it honest.</BitsText>
      <p className="guide-body"><strong>The chunk</strong> carries its source with it. If a passage cannot name the page it came from, it does not enter the index — citations are decided at indexing time, not at answer time.</p>
      <CodeBlock title="Classes/Domain/ContentChunk.php" code={CODE.chunk} />
      <p className="guide-body"><strong>The grounded prompt</strong> gives the model numbered sources and three non-negotiable rules: cite every claim, copy numbers verbatim, and say so when the answer is not in the sources.</p>
      <CodeBlock title="Classes/Service/GroundedPromptBuilder.php" code={CODE.prompt} />
      <p className="guide-body"><strong>The validator</strong> is the part most demos skip. It checks in plain PHP that every citation points at a passage that was retrieved and that every number in the answer exists verbatim in the retrieved text. Failures fall back to the honest “could not find” response with the closest source.</p>
      <CodeBlock title="Classes/Service/CitationValidator.php" code={CODE.validator} />
    </section>

    <section className="section guide-section" id="evaluation">
      <div className="guide-step-tag">05 / EVALUATION</div>
      <BitsText as="h2">Measure it, or it is a demo.</BitsText>
      <p className="guide-body">Build a test set from real visitor questions — support emails, search terms, sales calls — each with a verified answer and the source page it must come from. Keep part of the set held out so prompt tuning cannot memorise it, and re-run the whole set after every content, prompt, embedding or model change. Score three things separately, because they break separately:</p>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Retrieval</BitsText><p>Was the passage containing the answer among the retrieved results? If not, fix chunking, hybrid search or reranking — no prompt can save an answer that was never retrieved.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">Correctness</BitsText><p>Does the answer match the verified answer, including exact numbers, dates and names? Paraphrase is fine; changed facts are not.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">Citation validity</BitsText><p>Does every claim cite a retrieved passage, and does that passage actually support the claim? A correct answer with a wrong citation still fails the trust test.</p></div></div>
      </div>
      <div className="blog-callout"><strong>Report what you measured, on your content:</strong> accuracy belongs to a specific site, question set and date. Anyone quoting a universal percentage for a chatbot they have not tested on your pages is selling, not engineering.</div>
    </section>

    <section className="section guide-section" id="gdpr">
      <div className="guide-step-tag">06 / GDPR NOTES</div>
      <BitsText as="h2">Privacy is part of the pipeline.</BitsText>
      <p className="guide-body">For European websites, a TYPO3 AI chatbot touches personal data in three places: the index, the question log and the model provider. Keep each clean — index only content that is already public (or enforce the same frontend access rights during retrieval), never send visitor personal data to the model, sign a data processing agreement (AVV/DPA) with providers that need one, check where embeddings and questions are processed, log questions without names or email addresses, and describe the chatbot in your privacy notice. Where data residency is strict, self-host the embedding and search layer and keep the model call as the only external step — or self-host that too. The structured data from the <a className="text-link" href="/lab/typo3-schema-json-ld/">TYPO3 schema JSON-LD guide</a> helps here as well: clean titles and descriptions make cleaner citations.</p>
      <div className="blog-callout"><ShieldCheck size={16} /> <strong>Rule of thumb:</strong> if a page needs a login, its content must never answer a logged-out visitor’s question — enforce that in retrieval filters, not in the prompt.</div>
    </section>

    <section className="section guide-section" id="troubleshooting">
      <div className="guide-step-tag">07 / TROUBLESHOOTING</div>
      <BitsText as="h2">When answers go wrong.</BitsText>
      <div className="guide-steps-list">
        <div className="guide-step-item"><span className="step-num">1</span><div><BitsText as="h3">Right page exists, wrong answer given</BitsText><p>Check the retrieval log first: if the correct passage was not retrieved, it is a chunking or search problem. If it was retrieved but ignored, tighten the prompt rules and check passage ordering after reranking.</p></div></div>
        <div className="guide-step-item"><span className="step-num">2</span><div><BitsText as="h3">Citations point to irrelevant pages</BitsText><p>Usually chunks are too large or titles/metadata are missing, so the model cites the nearest plausible source. Smaller heading-based chunks and the validator’s support check fix most of it.</p></div></div>
        <div className="guide-step-item"><span className="step-num">3</span><div><BitsText as="h3">Answers use outdated content</BitsText><p>Your re-indexing is not keeping up with publishing. Trigger indexing on publish, keep a nightly full run as a safety net, and make sure deletions remove chunks — stale citations erode trust fast.</p></div></div>
        <div className="guide-step-item"><span className="step-num">4</span><div><BitsText as="h3">Exact terms (product codes, names) not found</BitsText><p>Vector search alone is weak on exact strings. Enable hybrid keyword-plus-vector search and confirm the keyword side indexes titles and headings, not just body text.</p></div></div>
      </div>
    </section>

    <section className="section guide-section" id="faq">
      <div className="guide-step-tag">08 / FAQ</div>
      <BitsText as="h2">Frequently asked questions.</BitsText>
      <FaqList faqs={RAG_FAQS_EN} />
      <ShareBar url={url} title={title} />
      <p className="guide-body" style={{fontSize:"0.9em",opacity:0.85}}>Did this guide help? <a className="text-link" href="https://buymeacoffee.com/ayush404" target="_blank" rel="noopener noreferrer">☕ Buy Ayush a coffee</a></p>
          <AuthorBox />
          <div className="guide-cta-box">
        <BitsText as="h2">Want a chatbot that answers from your TYPO3 content?</BitsText>
        <p className="guide-body">I build TYPO3 extensions and AI/RAG integrations with citations and evaluation built in. See the <a className="text-link" href="/work/typo3-ai-chatbot/">TYPO3 AI chatbot case study</a>, browse <a className="text-link" href="/lab/">more lab guides</a>, or <a className="text-link" href="/hire-typo3-developer/">hire a TYPO3 developer</a> for your project. I currently work as a PHP &amp; TYPO3 Developer at NET2TYPO Web Services; personal project enquiries are welcome by email, considered case by case and separate from my employer.</p>
        <div className="guide-cta-actions">
          <BitsControl as="a" className="button primary" href="/hire-typo3-developer/">Hire a TYPO3 Developer <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/work/typo3-ai-chatbot/">TYPO3 AI chatbot case study <Arrow /></BitsControl>
          <BitsControl as="a" className="text-link" href="/lab/typo3-crm-integration/">TYPO3 CRM integration guide <Arrow /></BitsControl>
        </div>
      </div>
    </section>
  </main><Footer /></>);
}
