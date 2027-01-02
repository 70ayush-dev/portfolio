import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { BitsText } from "./reactbits/experience";

/** Shared author box for bespoke guides (series guides render the same copy inline). */
export function AuthorBox({ de }: { de?: boolean }) {
  return (
    <div className="guide-cta-box" aria-label={de ? "Über den Autor" : "About the author"}>
      <BitsText as="h2">{de ? "Über den Autor" : "About the author"}</BitsText>
      <p className="guide-body">{de
        ? "Ayush Singh ist PHP- und TYPO3-Entwickler (TYPO3 v11–v14) aus Bhavnagar, Indien, seit Oktober 2023 bei NET2TYPO Web Services und arbeitet mit europäischen Kunden. B.Tech in Computer Science, Parul University (2018–2022). Diese Anleitungen kommen aus seiner eigenen Arbeit und seinen eigenen Tests — was er selbst nicht geprüft hat, steht auch so im Text."
        : "Ayush Singh is a PHP and TYPO3 developer (TYPO3 v11–v14) based in Bhavnagar, India, at NET2TYPO Web Services since October 2023, working with European clients. B.Tech in Computer Science, Parul University (2018–2022). These guides come from his own work and his own tests — where he has not verified something himself, the guide says so."}</p>
      <p className="guide-body"><a className="text-link" href="https://github.com/70ayush-dev">GitHub</a> · <a className="text-link" href="https://www.linkedin.com/in/ayush-singh-dev">LinkedIn</a> · <a className="text-link" href={de ? "/de/typo3-entwickler/" : "/hire-typo3-developer/"}>{de ? "Mit Ayush arbeiten" : "Work with Ayush"}</a></p>
    </div>
  );
}

export function GuideShareBar({ url, title, de }: { url: string; title: string; de?: boolean }) {
  const [copied, setCopied] = useState(false);
  const text = encodeURIComponent(title), u = encodeURIComponent(url);
  const links = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?text=${text}&url=${u}`, icon: "𝕏" },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: "in" },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${text}%20${u}`, icon: "✆" },
  ];
  return (
    <div className="blog-share" aria-label={de ? "Anleitung teilen" : "Share this guide"}>
      <span className="blog-share-label"><Share2 size={16} /> {de ? "Anleitung teilen" : "Share this guide"}</span>
      {links.map((l) => (<a key={l.label} className="blog-share-btn" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}><span aria-hidden="true">{l.icon}</span></a>))}
      <button type="button" className="blog-share-btn blog-share-copy" aria-label="Copy link"
        onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
        {copied ? <Check size={16} /> : <Link2 size={16} />} {copied ? (de ? "Kopiert" : "Copied") : (de ? "Link kopieren" : "Copy link")}
      </button>
    </div>
  );
}

export function GuideToc({ items, de }: { items: [string, string][]; de?: boolean }) {
  return (
    <nav className="blog-toc" aria-label={de ? "Auf dieser Seite" : "On this page"}>
      <span>{de ? "Auf dieser Seite" : "On this page"}</span>
      <ul>{items.map(([id, label]) => (<li key={id}><a href={`#${id}`}>{label}</a></li>))}</ul>
    </nav>
  );
}
