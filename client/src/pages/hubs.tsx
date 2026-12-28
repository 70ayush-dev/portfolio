import {
  BitsText,
  BitsControl,
  AnimatedSection,
} from "../components/reactbits/experience";
import { projects, experiments } from "../data/portfolio";
import { Navigation, Footer, Tags, Arrow } from "../components/platform-layout";
import AnimatedMascot from "../components/animated-mascot";

export function WorkHub() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" className="case-study section">
        <BitsText as="h1">
          Selected work<span className="accent">.</span>
        </BitsText>
        <BitsText as="p" className="case-subtitle">
          Engineering case studies by Ayush Singh — TYPO3 platforms, Nuxt
          frontends, AI and automation tools, and end-to-end web platforms.
          Each study explains the challenge, the architecture and the result,
          without invented metrics.
        </BitsText>
        {projects.map((project) => (
          <AnimatedSection key={project.slug} className="case-section">
            <BitsText as="h2">{project.title}</BitsText>
            <BitsText as="p">{project.description}</BitsText>
            <Tags values={project.technologies} />
            <BitsControl
              as="a"
              className="text-link"
              href={`/work/${project.slug}/`}
            >
              Read the {project.title} case study <Arrow />
            </BitsControl>
          </AnimatedSection>
        ))}
        <div className="case-next">
          <BitsText as="h2">Have a similar engineering problem?</BitsText>
          <BitsControl as="a" className="button primary" href="/#contact">
            Let’s talk <Arrow />
          </BitsControl>
        </div>
      </main>
      <Footer />
      <AnimatedMascot />
    </>
  );
}

export function LabHub() {
  const guides = experiments.filter(([, , , , href]) => href);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" className="case-study section">
        <BitsText as="h1">
          Lab &amp; guides<span className="accent">.</span>
        </BitsText>
        <BitsText as="p" className="case-subtitle">
          Hands-on experiments and step-by-step guides by Ayush Singh —
          procedural animation, Cloudflare tooling, AI model routing and practical platform
          engineering you can follow yourself.
        </BitsText>
        {guides.map(([title, text, label, tech, href]) => (
          <AnimatedSection key={title} className="case-section">
            <BitsText as="h2">{title}</BitsText>
            <BitsText as="p">{text}</BitsText>
            <Tags values={[label, tech].filter(Boolean) as string[]} />
            <BitsControl as="a" className="text-link" href={href as string}>
              Open the {title} guide <Arrow />
            </BitsControl>
          </AnimatedSection>
        ))}
        <AnimatedSection className="case-section">
          <BitsText as="h2">More experiments</BitsText>
          <BitsText as="p">
            The lab also explores TYPO3 AI migration, RAG-based CMS search,
            AI content-block generation and developer automation. Those
            experiments are summarised on the homepage and in the related
            case studies.
          </BitsText>
          <BitsControl as="a" className="text-link" href="/work/">
            Browse selected work <Arrow />
          </BitsControl>
        </AnimatedSection>
      </main>
      <Footer />
      <AnimatedMascot />
    </>
  );
}
