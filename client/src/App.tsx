import Portfolio from "./pages/portfolio";
import CaseStudy from "./pages/case-study";
import MascotGuide from "./pages/mascot-guide";
import CloudflareEmailGuide from "./pages/cloudflare-email-guide";
import AntigravityFreeLlmGuide from "./pages/antigravity-free-llm-guide";
import { Typo3CrmGuideEn, Typo3CrmGuideDe } from "./pages/typo3-crm-guide";
import { Typo3UpgradeGuideEn, Typo3UpgradeGuideDe } from "./pages/typo3-upgrade-guide";
import { Typo3SchemaGuideEn, Typo3SchemaGuideDe, Typo3SeoGuideEn, Typo3SeoGuideDe, Typo3SearchGuideEn, Typo3SearchGuideDe, Typo3PerformanceGuideEn, Typo3SecurityGuideEn, Typo3FormsGuideEn, Typo3MultilingualGuideEn, Typo3HeadlessGuideEn, Typo3LlmsGuideEn, Typo3ContentBlocksGuideEn, PhpAiAgentsGuideEn, Typo3TestingGuideEn, Typo3TestingGuideDe, Typo3A11yGuideEn, Typo3A11yGuideDe, Typo3SkillsGuideEn, Typo3SkillsGuideDe, AntigravityAlternativesGuide, Typo3AiExtensionsGuideEn, Typo3AiExtensionsGuideDe, DeepSeekHarnessGuide, TinyAsrGuide, SeoSetupGuideEn, SeoSetupGuideDe, GscRegexGuideEn, GscRegexGuideDe, FreelancerThemeGuideEn, FreelancerThemeGuideDe, BingGuideEn, BingGuideDe } from "./pages/typo3-series-guides";
import NotFound from "./pages/not-found";
import Typo3McpGuide from "./pages/typo3-mcp-guide";
import { Typo3RagGuideEn } from "./pages/typo3-rag-guide";
import { WorkHub, LabHub } from "./pages/hubs";
import HirePage from "./pages/hire";
import { GermanHome, GermanHire } from "./pages/german";
import { PrivacyEn, DatenschutzDe, Impressum } from "./pages/legal";
import CookieConsent from "./components/cookie-consent";
import { projects } from "./data/portfolio";
export default function App({ path = "/" }: { path?: string }) {
  return (<><Page path={path} /><CookieConsent /></>);
}
function Page({ path = "/" }: { path?: string }) {
  const normalized = path.replace(/\/$/, "") || "/";
  if (normalized === "/") return <Portfolio />;
  if (normalized === "/work") return <WorkHub />;
  if (normalized === "/hire-typo3-developer") return <HirePage />;
  if (normalized === "/de") return <GermanHome />;
  if (normalized === "/de/typo3-entwickler") return <GermanHire />;
  if (normalized === "/privacy") return <PrivacyEn />;
  if (normalized === "/de/datenschutz") return <DatenschutzDe />;
  if (normalized === "/impressum") return <Impressum />;
  if (normalized === "/lab") return <LabHub />;
  if (normalized === "/lab/mascot") return <MascotGuide />;
  if (normalized === "/lab/antigravity-free-llm-models")
    return <AntigravityFreeLlmGuide />;
  if (normalized === "/lab/typo3-crm-integration") return <Typo3CrmGuideEn />;
  if (normalized === "/de/typo3-crm-schnittstelle") return <Typo3CrmGuideDe />;
  if (normalized === "/lab/typo3-upgrade-migration") return <Typo3UpgradeGuideEn />;
  if (normalized === "/de/typo3-update-migration") return <Typo3UpgradeGuideDe />;
  if (normalized === "/lab/typo3-schema-json-ld") return <Typo3SchemaGuideEn />;
  if (normalized === "/de/typo3-schema-json-ld") return <Typo3SchemaGuideDe />;
  if (normalized === "/lab/typo3-seo-aeo-geo") return <Typo3SeoGuideEn />;
  if (normalized === "/de/typo3-seo-aeo-geo") return <Typo3SeoGuideDe />;
  if (normalized === "/lab/typo3-search-console-indexnow") return <Typo3SearchGuideEn />;
  if (normalized === "/de/typo3-search-console-indexnow") return <Typo3SearchGuideDe />;
  if (normalized === "/lab/typo3-performance-core-web-vitals") return <Typo3PerformanceGuideEn />;
  if (normalized === "/lab/typo3-security-hardening-checklist") return <Typo3SecurityGuideEn />;
  if (normalized === "/lab/typo3-forms-spam-protection-gdpr") return <Typo3FormsGuideEn />;
  if (normalized === "/lab/typo3-multilingual-hreflang-guide") return <Typo3MultilingualGuideEn />;
  if (normalized === "/lab/typo3-mcp-server") return <Typo3McpGuide />;
  if (normalized === "/lab/typo3-ai-chatbot-rag-citations") return <Typo3RagGuideEn />;
  if (normalized === "/lab/typo3-llms-txt-guide") return <Typo3LlmsGuideEn />;
  if (normalized === "/lab/typo3-content-blocks-guide") return <Typo3ContentBlocksGuideEn />;
  if (normalized === "/lab/headless-typo3-nuxt-vue") return <Typo3HeadlessGuideEn />;
  if (normalized === "/lab/php-ai-agents-in-production") return <PhpAiAgentsGuideEn />;
  if (normalized === "/lab/typo3-extension-testing-automation") return <Typo3TestingGuideEn />;
  if (normalized === "/de/typo3-extension-tests-automatisieren") return <Typo3TestingGuideDe />;
  if (normalized === "/lab/typo3-accessibility-bfsg-guide") return <Typo3A11yGuideEn />;
  if (normalized === "/de/typo3-barrierefreiheit-bfsg") return <Typo3A11yGuideDe />;
  if (normalized === "/lab/typo3-ai-agent-skills") return <Typo3SkillsGuideEn />;
  if (normalized === "/de/typo3-ki-agent-skills") return <Typo3SkillsGuideDe />;
  if (normalized === "/lab/antigravity-limit-free-llm-alternatives") return <AntigravityAlternativesGuide />;
  if (normalized === "/lab/typo3-ai-extensions-plugins") return <Typo3AiExtensionsGuideEn />;
  if (normalized === "/de/typo3-ki-extensions-plugins") return <Typo3AiExtensionsGuideDe />;
  if (normalized === "/lab/deepseek-harness-guide") return <DeepSeekHarnessGuide />;
  if (normalized === "/lab/tinyasr-vs-whisper-guide") return <TinyAsrGuide />;
  if (normalized === "/lab/seo-aeo-geo-complete-setup") return <SeoSetupGuideEn />;
  if (normalized === "/de/seo-aeo-geo-komplett-setup") return <SeoSetupGuideDe />;
  if (normalized === "/lab/google-search-console-regex-long-tail-hack") return <GscRegexGuideEn />;
  if (normalized === "/lab/as-freelancer-theme-typo3") return <FreelancerThemeGuideEn />;
  if (normalized === "/de/as-freelancer-theme-typo3") return <FreelancerThemeGuideDe />;
  if (normalized === "/lab/bing-webmaster-tools-ai-visibility") return <BingGuideEn />;
  if (normalized === "/de/bing-webmaster-tools-ki-sichtbarkeit") return <BingGuideDe />;
  if (normalized === "/de/google-search-console-regex-long-tail") return <GscRegexGuideDe />;
  if (
    normalized === "/lab/custom-domain-email" ||
    normalized === "/lab/free-domain-email" ||
    normalized === "/lab/email"
  )
    return <CloudflareEmailGuide />;
  const slug = normalized.replace(/^\/work\//, "");
  if (normalized.startsWith("/work/") && projects.some((p) => p.slug === slug))
    return <CaseStudy slug={slug} />;
  return <NotFound />;
}
