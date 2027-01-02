import { renderToString } from "react-dom/server";
import App from "./App";
export { identity, projects, faqs } from "./data/portfolio";
export { hireFaqs } from "./pages/hire";
export { hireFaqsDe } from "./pages/german";
export { CRM_FAQS_EN as crmFaqs, CRM_FAQS_DE as crmFaqsDe } from "./pages/typo3-crm-guide";
export { UPGRADE_FAQS_EN as upgradeFaqs, UPGRADE_FAQS_DE as upgradeFaqsDe } from "./pages/typo3-upgrade-guide";
export { SCHEMA_FAQS_EN as schemaFaqs, SCHEMA_FAQS_DE as schemaFaqsDe, SEO_FAQS_EN as seoFaqs, SEO_FAQS_DE as seoFaqsDe, SEARCH_FAQS_EN as searchFaqs, SEARCH_FAQS_DE as searchFaqsDe, PERFORMANCE_FAQS_EN as performanceFaqs, SECURITY_FAQS_EN as securityFaqs, FORMS_FAQS_EN as formsFaqs, MULTILINGUAL_FAQS_EN as multilingualFaqs, HEADLESS_FAQS_EN as headlessFaqs, LLMS_FAQS_EN as llmsFaqs, CONTENTBLOCKS_FAQS_EN as contentBlocksFaqs, PHPAI_FAQS_EN as phpAiFaqs, TESTING_FAQS_EN as testingFaqs, TESTING_FAQS_DE as testingFaqsDe, A11Y_FAQS_EN as a11yFaqs, A11Y_FAQS_DE as a11yFaqsDe, SKILLS_FAQS_EN as skillsFaqs, SKILLS_FAQS_DE as skillsFaqsDe, ALT_FAQS_EN as altFaqs, EXT_FAQS_EN as extFaqs, EXT_FAQS_DE as extFaqsDe, DSH_FAQS_EN as dshFaqs, TINY_FAQS_EN as tinyFaqs, SETUP_FAQS_EN as setupFaqs, SETUP_FAQS_DE as setupFaqsDe, REGEX_FAQS_EN as regexFaqs, REGEX_FAQS_DE as regexFaqsDe, FREELANCER_FAQS_EN as freelancerFaqs, FREELANCER_FAQS_DE as freelancerFaqsDe, BING_FAQS_EN as bingFaqs, BING_FAQS_DE as bingFaqsDe } from "./pages/typo3-series-guides";
export { MCP_FAQS_EN as mcpFaqs } from "./pages/typo3-mcp-guide";
export { RAG_FAQS_EN as ragFaqs } from "./pages/typo3-rag-guide";
export function render(path: string) {
  return renderToString(<App path={path} />);
}
