import { renderToString } from "react-dom/server";
import App from "./App";
export { identity, projects, faqs } from "./data/portfolio";
export { hireFaqs } from "./pages/hire";
export { hireFaqsDe } from "./pages/german";
export { CRM_FAQS_EN as crmFaqs, CRM_FAQS_DE as crmFaqsDe } from "./pages/typo3-crm-guide";
export { UPGRADE_FAQS_EN as upgradeFaqs, UPGRADE_FAQS_DE as upgradeFaqsDe } from "./pages/typo3-upgrade-guide";
export { SCHEMA_FAQS_EN as schemaFaqs, SCHEMA_FAQS_DE as schemaFaqsDe, SEO_FAQS_EN as seoFaqs, SEO_FAQS_DE as seoFaqsDe, SEARCH_FAQS_EN as searchFaqs, SEARCH_FAQS_DE as searchFaqsDe, PERFORMANCE_FAQS_EN as performanceFaqs, SECURITY_FAQS_EN as securityFaqs, FORMS_FAQS_EN as formsFaqs, MULTILINGUAL_FAQS_EN as multilingualFaqs } from "./pages/typo3-series-guides";
export function render(path: string) {
  return renderToString(<App path={path} />);
}
