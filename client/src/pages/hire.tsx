import {
  BitsText,
  BitsControl,
  AnimatedSection,
} from "../components/reactbits/experience";
import { identity, projects } from "../data/portfolio";
import { Navigation, Footer, Tags, Arrow } from "../components/platform-layout";
import AnimatedMascot from "../components/animated-mascot";

export const hireFaqs: [string, string][] = [
  [
    "Can I hire Ayush Singh as a TYPO3 freelancer?",
    "Personal project enquiries are welcome by email and are considered case by case. Ayush Singh currently works as a PHP & TYPO3 Developer at NET2TYPO Web Services, with 3+ years of experience working with European clients; personal enquiries are separate from his employer. Share your project scope and timeline to check availability.",
  ],
  [
    "Can a TYPO3 freelancer build CRM, ERP or SAP integrations?",
    "Yes — Ayush builds TYPO3 integrations with CRM, ERP, DAM and other external systems over REST APIs and webhooks, with queued retries so form leads are never lost. See the TYPO3 CRM integration guide and the TYPO3 CRM system case study on this site for the pattern and a production example.",
  ],
  [
    "Which TYPO3 versions does Ayush work with?",
    "TYPO3 v11 through v14 LTS, including custom extensions, Content Blocks, Fluid templates, Composer-based setups, backend modules, scheduler tasks, site packages, APIs and major-version migrations.",
  ],
  [
    "Where is Ayush Singh based?",
    "Bhavnagar, Gujarat, India. He works remotely with clients and teams in Germany, across Europe, in India and globally.",
  ],
  [
    "What PHP development work does Ayush do?",
    "PHP backend development for TYPO3 and other CMS platforms, REST API integrations, data import and ETL pipelines, CRM-style backend modules, and AI/RAG automation connected to website content.",
  ],
  [
    "How do I contact Ayush Singh about a TYPO3 or PHP project?",
    "Email hello@ayush404.in or connect on LinkedIn (linkedin.com/in/ayush-singh-dev) with a short description of the project, TYPO3 version, timeline and what outcome you need.",
  ],
];

const services = [
  {
    title: "TYPO3 extension development",
    text: "Custom TYPO3 extensions, backend modules, scheduler tasks and site packages — 10+ custom extensions built for production projects for European clients.",
    tags: ["TYPO3 v11–v14", "PHP", "Extbase", "Fluid"],
  },
  {
    title: "TYPO3 upgrades & migrations",
    text: "Upgrading TYPO3 between major LTS versions (v11 to v14) while keeping content, extensions and editor workflows intact, including Composer dependency resolution and upgrade wizards.",
    tags: ["TYPO3 Upgrade", "Composer", "Migration"],
  },
  {
    title: "TYPO3 CRM & system integrations",
    text: "Connecting TYPO3 with CRM, ERP and external systems through REST APIs — the same integration work behind the TYPO3 CRM System case study, with authentication, custom modules and database-backed dashboards.",
    tags: ["TYPO3 CRM Integration", "REST APIs", "Schnittstelle"],
    href: "/work/crm-system/",
    link: "Read the TYPO3 CRM System case study",
  },
  {
    title: "Content Blocks & headless TYPO3",
    text: "Reusable TYPO3 Content Blocks mapped through an API/data layer to Nuxt and Vue components, so editors keep a manageable CMS and frontend teams keep reusable interfaces.",
    tags: ["Content Blocks", "Nuxt", "Vue", "Headless"],
    href: "/work/content-block-system/",
    link: "Read the Content Block System case study",
  },
  {
    title: "PHP development & data pipelines",
    text: "PHP development beyond TYPO3: backend services, data import pipelines that have processed 300k+ records, production debugging across database, server and application layers.",
    tags: ["PHP", "MySQL", "ETL", "REST APIs"],
  },
  {
    title: "AI, RAG & automation for websites",
    text: "RAG-based AI chatbots grounded in TYPO3 content, AI email and inquiry automation, and developer tooling that removes repetitive manual work.",
    tags: ["RAG", "LLM", "Automation", "Python"],
    href: "/work/typo3-ai-chatbot/",
    link: "Read the TYPO3 AI Chatbot case study",
  },
  {
    title: "Technical SEO, AEO & GEO",
    text: "Search-ready platform architecture: crawlability, sitemaps, canonicals, structured data (Schema.org JSON-LD), question-based content for answer engines, and llms.txt for AI systems.",
    tags: ["Technical SEO", "AEO", "GEO", "Schema.org"],
  },
];

export default function HirePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" className="case-study section">
        <BitsText as="h1">
          Hire a TYPO3 Developer<span className="accent">.</span>
        </BitsText>
        <BitsText as="p" className="case-subtitle">
          Ayush Singh is a TYPO3 developer and PHP developer based in
          Bhavnagar, Gujarat, India, working remotely with teams in Germany,
          across Europe and globally. 3+ years of professional experience,
          currently a PHP &amp; TYPO3 Developer at NET2TYPO Web Services, specialising in TYPO3 v11–v14, custom extensions,
          migrations, CRM integrations and AI/RAG automation. Personal
          project enquiries are welcome, considered case by case and
          separate from his employer.
        </BitsText>
        <BitsControl
          as="a"
          className="button primary"
          href={`mailto:${identity.email}`}
        >
          Email {identity.email} <Arrow />
        </BitsControl>

        <AnimatedSection className="case-section">
          <BitsText as="h2">TYPO3 &amp; PHP services</BitsText>
          {services.map((service) => (
            <article key={service.title}>
              <BitsText as="h3">{service.title}</BitsText>
              <BitsText as="p">{service.text}</BitsText>
              <Tags values={service.tags} />
              {service.href && (
                <BitsControl as="a" className="text-link" href={service.href}>
                  {service.link} <Arrow />
                </BitsControl>
              )}
            </article>
          ))}
        </AnimatedSection>

        <AnimatedSection className="case-section">
          <BitsText as="h2">How I work, pricing and timelines</BitsText>
          <BitsText as="p">
            My process is simple because I learned it the hard way on my own
            projects: first I audit what is actually there, then I show a
            short plan before touching anything, work on staging or a copy,
            and verify the result live before calling it done. The mistake I
            used to make was jumping straight into code — on my own site
            that once meant publishing pages Google could see but had no
            reason to index. What I learned: check the data first. After I
            added the answers Search Console showed people were already
            searching for, this site went from 751 impressions and 6 clicks
            to 976 impressions and 19 clicks in the same export window, with
            one guide reaching the first page. That before-and-after is from
            my own Search Console, not a client story I cannot share.
          </BitsText>
          <BitsText as="p">
            Personal project work is priced at €12–15 per hour, negotiable
            task-wise depending on scope — a small TYPO3 fix is usually a
            few hours, an extension or integration is estimated in writing
            before starting. Tools I use daily: TYPO3, PHP, Composer,
            Extbase and Fluid, MySQL, Git, Vue/Nuxt, and Search Console for
            anything search-related. If I were starting this site again, I
            would write fewer, deeper guides from real work instead of many
            similar ones — honest experience ages better than volume.
          </BitsText>
        </AnimatedSection>

        <AnimatedSection className="case-section">
          <BitsText as="h2">Location &amp; remote work</BitsText>
          <BitsText as="p">
            Based in Bhavnagar, Gujarat, India, Ayush works remotely with
            European and German clients — most of his TYPO3 project work has
            been for German websites — as well as teams in India and
            elsewhere. If you are searching for a TYPO3 freelancer in India, a
            PHP developer in Gujarat, or a remote TYPO3 developer for a
            European team, this page is the direct summary of what he does and
            how to reach him.
          </BitsText>
        </AnimatedSection>

        <AnimatedSection className="case-section">
          <BitsText as="h2">Selected TYPO3 work</BitsText>
          {projects
            .filter((p) => p.technologies.some((t) => t.includes("TYPO3")))
            .map((project) => (
              <article key={project.slug}>
                <BitsText as="h3">
                  <a href={`/work/${project.slug}/`}>{project.title}</a>
                </BitsText>
                <BitsText as="p">{project.description}</BitsText>
              </article>
            ))}
          <BitsControl as="a" className="text-link" href="/work/">
            Browse all selected work <Arrow />
          </BitsControl>
        </AnimatedSection>

        <AnimatedSection className="case-section">
          <BitsText as="h2">Frequently asked questions</BitsText>
          {hireFaqs.map(([q, a]) => (
            <article key={q}>
              <BitsText as="h3">{q}</BitsText>
              <BitsText as="p">{a}</BitsText>
            </article>
          ))}
        </AnimatedSection>

        <div className="case-next">
          <BitsText as="h2">Have a TYPO3 or PHP project?</BitsText>
          <BitsText as="p">
            Send a short email with your TYPO3 version, what you need built or
            fixed, and your timeline — I'll reply with my availability and next
            steps.
          </BitsText>
          <BitsControl
            as="a"
            className="button primary"
            href={`mailto:${identity.email}`}
          >
            Contact Ayush Singh <Arrow />
          </BitsControl>{" "}
          <BitsControl as="a" className="text-link" href={identity.linkedin}>
            LinkedIn <Arrow />
          </BitsControl>{" "}
          <BitsControl as="a" className="text-link" href={identity.github}>
            GitHub <Arrow />
          </BitsControl>
        </div>
      </main>
      <Footer />
      <AnimatedMascot />
    </>
  );
}
