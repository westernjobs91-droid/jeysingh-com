import type { Metadata } from "next";
import Link from "next/link";
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { articles, findArticle } from "@/lib/articles";
import { site } from "@/lib/site";
import KitSignup from "@/components/KitSignup";
import OnThisPage from "@/components/OnThisPage";
import Explain from "@/components/Explain";
import Cmd from "@/components/Cmd";

const SITE = "https://www.jeysingh.com";

const books = {
  git: {
    name: "Git / GitHub Study Guide",
    href: "/books/git",
    pitch: "151 pages for beginners: every command explained, 4 local drills with a PASS or FAIL checker, 4 GitHub labs written as work tickets and GH-900 exam prep.",
    image: "/books/git-github-og.jpg",
  },
  az104: {
    name: "AZ-104: The Azure Administrator Field Guide",
    href: "/books/az-104",
    pitch: "264 pages: every command in Azure CLI and PowerShell, 12 workplace labs and a capstone, 156 original practice questions and a job chapter.",
    image: "/books/az-104-og.jpg",
  },
};

export function articleMetadata(slug: string): Metadata {
  const a = findArticle(slug);
  const img = a.book ? books[a.book].image : "/og-site.jpg";
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/learn/${a.slug}` },
    authors: [{ name: "Jey Singh", url: SITE }],
    openGraph: {
      title: a.title,
      description: a.description,
      url: `/learn/${a.slug}`,
      type: "article",
      publishedTime: a.published,
      modifiedTime: a.updated,
      authors: ["Jey Singh"],
      images: [img],
    },
  };
}

// Plain text of a heading, for its anchor id and the "On this page" list.
function textOf(n: ReactNode): string {
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(textOf).join("");
  if (isValidElement(n)) return textOf((n.props as { children?: ReactNode }).children);
  return "";
}
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// Give every top-level h2 an id, and collect them for the "On this page" list.
function withAnchors(children: ReactNode) {
  const toc: { id: string; text: string }[] = [];
  const used = new Set<string>();
  const out = Children.map(children, c => {
    if (!isValidElement(c) || c.type !== "h2") return c;
    const el = c as ReactElement<{ id?: string; children?: ReactNode }>;
    const text = textOf(el.props.children).trim();
    let id = el.props.id || slugify(text) || "section";
    while (used.has(id)) id += "-2";
    used.add(id);
    toc.push({ id, text });
    return cloneElement(el, { id });
  });
  return { out, toc };
}

const fmt = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Article({ slug, lede, children }: { slug: string; lede: React.ReactNode; children: React.ReactNode }) {
  const a = findArticle(slug);
  const book = a.book ? books[a.book] : null;
  const related = [
    ...articles.filter(x => x.slug !== slug && x.book === a.book),
    ...articles.filter(x => x.slug !== slug && x.book !== a.book),
  ].slice(0, 3);
  const { out: body, toc } = withAnchors(children);
  const hasCommands = Children.toArray(children).some(c => isValidElement(c) && (c.type === Explain || c.type === Cmd));
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: a.title,
      description: a.description,
      url: `${SITE}/learn/${a.slug}`,
      datePublished: a.published,
      dateModified: a.updated,
      inLanguage: "en",
      author: { "@type": "Person", name: "Jey Singh", url: `${SITE}/about` },
      publisher: { "@type": "Person", name: "Jey Singh", url: SITE },
      image: `${SITE}${book ? book.image : "/og-site.jpg"}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Learn", item: `${SITE}/learn` },
        { "@type": "ListItem", position: 2, name: a.title, item: `${SITE}/learn/${a.slug}` },
      ],
    },
  ];
  return (
    <div className="wrap prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <article className="article">
        <div className="page-head">
          <p className="note"><Link href="/learn">Learn</Link> / {a.topic}</p>
          <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 2.7rem)" }}>{a.title}</h1>
          <p className="lede">{lede}</p>
          <p className="byline">
            By <Link href="/about">Jey Singh</Link> · Updated <time dateTime={a.updated}>{fmt(a.updated)}</time> · {a.minutes} min read
          </p>
        </div>
        <div className={`article-layout${toc.length >= 4 ? " has-toc" : ""}`}>
          {toc.length >= 4 && <OnThisPage toc={toc} />}
          <div className="article-main">
            {hasCommands && (
              <p className="cmd-legend">
                <strong>Reading the commands:</strong> lines that start with <code className="legend-prompt">$</code> are
                what you type. Dimmed lines are what the computer prints back. <strong>Copy</strong> copies only what
                you type.
              </p>
            )}
            {body}
            {a.book === "az104" && (
              <div className="callout" style={{ margin: "3rem 0 0", maxWidth: "none" }}>
                <p style={{ marginTop: 0 }}>
                  <strong>Free: 30 AZ-104 flashcards.</strong> Exam traps, decisions and memory hooks from the
                  Field Guide. Study offline in your browser, in Anki or on paper. Free, or pay what you want.
                </p>
                <KitSignup button="Get the free flashcards" compact />
                <p className="note" style={{ marginTop: "0.6rem" }}>
                  Want to practise fixing broken Azure? See the{" "}
                  <Link href="/books/az-104#go-further">Break-Fix Labs and Interview Kit</Link>.
                </p>
              </div>
            )}
            {book && (
              <div className="card" style={{ margin: "3rem 0 0" }}>
                <span className="badge b-live">From the book</span>
                <h3>{book.name}</h3>
                <p>{book.pitch}</p>
                <div className="btn-row" style={{ marginTop: "1rem" }}>
                  <Link href={`${book.href}#sample`} className="btn btn-primary">Get the free sample</Link>
                  <Link href={book.href} className="btn btn-ghost">See the book</Link>
                </div>
              </div>
            )}
            <p className="report">
              <strong>Found a mistake, or a step that did not work for you?</strong>{" "}
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Fix needed: ${a.title}`)}`}>Email me</a> with
              what you ran and what you saw. I test and fix every report, and the page date changes when I do.
            </p>
            <section className="related">
              <h2 style={{ marginTop: 0 }}>Read next</h2>
              <ul>
                {related.map(r => (
                  <li key={r.slug} style={{ marginBottom: "0.7rem" }}>
                    <Link href={`/learn/${r.slug}`}>{r.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
