import type { Metadata } from "next";
import Link from "next/link";
import { az104, gitBook, site } from "@/lib/site";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Learn Azure and Git for free",
  description: "Free Azure and Git lessons, study notes with quizzes, sample chapters and hands-on labs from Jey Singh.",
  alternates: { canonical: "/learn" },
};

const paths = [
  {
    name: "Git and GitHub, from zero",
    badge: "Git path",
    goal: "From your first commit to fixing real errors and working like a team.",
    steps: [
      { title: "How Git works", href: "/learn/how-git-works", what: "The three places a change lives, commits, branches and HEAD. 8 min." },
      { title: "Fix \"not a git repository\"", href: "/learn/git-not-a-git-repository", what: "The first error everyone hits: you are in the wrong folder. 6 min." },
      { title: "Free Git practice drill", href: "/learn/git-practice-drill", what: "Do it with your own hands, with a PASS or FAIL checker. 30 min." },
      { title: "git fetch vs git pull", href: "/learn/git-fetch-vs-git-pull", what: "Get your team's work safely: look first, then take it. 8 min." },
      { title: "Git error messages and how to fix them", href: "/learn/git-errors", what: "Keep this open while you work." },
      { title: "git revert vs reset vs restore", href: "/learn/git-reset-vs-revert-vs-restore", what: "Undo anything, safely." },
      { title: "Three more drills", href: "https://github.com/azureawscert-a11y/git-github-labs", what: "Conflicts, cleaning up commits, the wrong branch." },
      { title: "GH-900 study plan", href: "/learn/gh-900-study-plan", what: "Turn it into the GitHub Foundations certification." },
      { title: "GH-900 practice questions", href: "/learn/gh-900-practice-questions", what: "10 free questions with every answer explained. 12 min." },
    ],
  },
  {
    name: "Azure Administrator (AZ-104)",
    badge: "AZ-104 path",
    goal: "From reading your first az command to hands-on labs in every exam domain.",
    steps: [
      { title: "How to read any Azure CLI command", href: "/learn/read-azure-cli", what: "The one sentence pattern behind every az command." },
      { title: "AZ-104 domain map", href: "/learn/az-104-study-map", what: "What the exam covers, and which lab covers it." },
      { title: "AZ-104 study plan", href: "/learn/az-104-study-plan", what: "Six weeks, one domain at a time, with a lab and a self-check each week. 9 min." },
      { title: "12 free AZ-104 hands-on labs", href: "/learn/free-az-104-labs", what: "Set up a budget alert, then work through the labs." },
      { title: "Fix SkuNotAvailable and QuotaExceeded", href: "/learn/azure-skunotavailable-quotaexceeded", what: "When a VM will not create: find a size and region that works." },
      { title: "Azure storage redundancy", href: "/learn/azure-storage-redundancy", what: "LRS, ZRS, GRS and GZRS, with a diagram." },
      { title: "AZ-104 practice questions", href: "/learn/az-104-practice-questions", what: "10 workplace scenarios, every answer explained, each linked to a lab. 15 min." },
      { title: "Free sample of the AZ-104 Field Guide", href: az104.sample, what: "22 pages: the command grammar chapter and lab 01." },
      { title: "30 free AZ-104 flashcards", href: az104.freeFlashcards, what: "Exam traps and memory hooks. Study offline in your browser, in Anki or on paper." },
    ],
  },
];

export default function Learn() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Learn</h1>
        <p className="lede">Free lessons, notes and labs. Everything here is written in my own words, in plain English.</p>
      </div>

      <h2 style={{ marginBottom: "0.6rem" }}>Start here: two learning paths</h2>
      <p className="note" style={{ marginBottom: "1.5rem" }}>Pick a path and go in order. Each step builds on the one before.</p>
      <div className="grid-2 paths">
        {paths.map(p => (
          <div key={p.name} className="card">
            <span className="badge b-live">{p.badge}</span>
            <h3>{p.name}</h3>
            <p>{p.goal}</p>
            <ol className="path-steps">
              {p.steps.map(st => (
                <li key={st.title}>
                  {st.href.startsWith("http")
                    ? <a href={st.href}>{st.title}</a>
                    : <Link href={st.href}>{st.title}</Link>}
                  <span>{st.what}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <h2 style={{ margin: "3rem 0 1.5rem" }}>Free samples, notes and labs</h2>
      <div className="grid-2">
        <Link href="/learn/glossary" className="card">
          <span className="badge b-live">Reference</span>
          <h3>Git and Azure glossary</h3>
          <p>Every word beginners trip over, from HEAD and rebase to SKU and ZRS, in one or two plain sentences.</p>
          <span className="foot">Open the glossary</span>
        </Link>
        <a href="/feed.xml" className="card">
          <span className="badge b-prog">New every week</span>
          <h3>Get new guides by RSS</h3>
          <p>Add this feed to any RSS reader, such as Feedly or Inoreader, and each new free guide shows up there.</p>
          <span className="foot">Open the RSS feed</span>
        </a>
        <Link href="/learn/read-azure-cli" className="card">
          <span className="badge b-live">Lesson</span>
          <h3>How to read any Azure CLI command</h3>
          <p>Every <code>az</code> command follows one sentence pattern. Learn it once and you can read commands you have never seen.</p>
          <span className="foot">Read the lesson</span>
        </Link>
        <Link href="/learn/cloud-migration" className="card">
          <span className="badge b-live">Notes and quizzes</span>
          <h3>Cloud migration</h3>
          <p>Six modules on migration strategy, App Service and managed databases. Each has notes, a cheat sheet and a quiz.</p>
          <span className="foot">Start module 1</span>
        </Link>
        <a href={az104.sample} className="card">
          <span className="badge b-live">Sample chapter</span>
          <h3>AZ-104 Field Guide, free sample</h3>
          <p>22 pages from the book: the command grammar chapter and the first workplace lab.</p>
          <span className="foot">Open the PDF on GitHub</span>
        </a>
        <a href={site.labsRepo} className="card">
          <span className="badge b-live">Hands-on labs</span>
          <h3>12 Azure labs and a capstone</h3>
          <p>Workplace tickets with deploy, verify and cleanup scripts. Free for everyone, with or without the book.</p>
          <span className="foot">Open the lab repo</span>
        </a>
        <a href={gitBook.sample} className="card">
          <span className="badge b-live">Sample chapter</span>
          <h3>Git / GitHub Study Guide, free sample</h3>
          <p>18 pages from the book: Start Here, the drills page, the troubleshooting chapter and the exam map.</p>
          <span className="foot">Download the PDF</span>
        </a>
        <a href={gitBook.labsRepo} className="card">
          <span className="badge b-live">Hands-on labs</span>
          <h3>Git drills and GitHub labs</h3>
          <p>4 local drills with a checker that prints PASS or FAIL, and 4 GitHub labs written as work tickets. Free for everyone.</p>
          <span className="foot">Open the lab repo</span>
        </a>
      </div>

      <section className="section">
        <h2 style={{ marginBottom: "1.5rem" }}>Guides</h2>
        <div className="grid-2">
          {articles.map(a => (
            <Link key={a.slug} href={`/learn/${a.slug}`} className="card">
              <span className="badge b-live">{a.topic}</span>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              <span className="foot">Read it, {a.minutes} min</span>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
