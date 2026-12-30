import { renderToString } from "react-dom/server";
import App from "./App";
export { identity, projects, faqs } from "./data/portfolio";
export { hireFaqs } from "./pages/hire";
export { hireFaqsDe } from "./pages/german";
export { CRM_FAQS_EN as crmFaqs, CRM_FAQS_DE as crmFaqsDe } from "./pages/typo3-crm-guide";
export function render(path: string) {
  return renderToString(<App path={path} />);
}
