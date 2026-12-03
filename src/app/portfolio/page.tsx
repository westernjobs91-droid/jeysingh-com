import type { Metadata } from "next";
import { site, gitBook } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Products, repos and cloud projects by Jey Singh: the AZ-104 and Git lab repos, two published study guides, SnapBooks and Hirely.",
  alternates: { canonical: "/portfolio" },
};

const shipped = [
  {
    title: "AZ-104 field labs", kind: "Public GitHub repo",
    desc: "12 workplace ticket labs and a capstone for Azure administrators. Each lab has deploy, verify and cleanup scripts. All of them were run end to end in a live subscription in November 2026.",
    tags: ["Azure CLI", "Bicep", "Bash", "RBAC", "Networking", "Backup"],
    href: site.labsRepo, foot: "Open the repo",
  },
  {
    title: "AZ-104: The Azure Administrator Field Guide", kind: "Published book",
    desc: "A 264-page study guide I wrote, tested and published. It covers every AZ-104 domain in Azure CLI and PowerShell, with 156 original practice questions.",
    tags: ["Azure", "Technical writing", "PowerShell"],
    href: "/books/az-104", foot: "See the book",
  },
  {
    title: "Git / GitHub Study Guide", kind: "Published book",
    desc: "A 151-page guide for beginners and GH-900 candidates that I wrote, tested and published, with a separate Practice Pack of two full practice exams.",
    tags: ["Git", "GitHub", "Technical writing"],
    href: "/books/git", foot: "See the book",
  },
  {
    title: "Git / GitHub labs", kind: "Public GitHub repo",
    desc: "4 local Git drills with a checker that prints PASS or FAIL, and 4 GitHub labs written as work tickets. A GitHub Actions workflow tests every drill on Windows, macOS and Linux.",
    tags: ["Git", "Bash", "GitHub Actions", "CI"],
    href: gitBook.labsRepo, foot: "Open the repo",
  },
  {
    title: "SnapBooks", kind: "Live product",
    desc: "Bookkeeping software for self-employed Canadians. I built the full product: HST tracking, a KM logbook, the T2125 vehicle deduction, invoicing, AI receipt scanning and CRA-ready exports.",
    tags: ["Next.js", "Tailwind CSS", "Clerk", "Neon Postgres", "Stripe"],
    href: "https://snapbooks.ca", foot: "Visit snapbooks.ca",
  },
  {
    title: "Hirely", kind: "Live product",
    desc: "A CRM built for recruiters. I built it solo: the web app, a Chrome extension that saves contacts from LinkedIn and Gmail in one click, billing, and follow-ups drafted with the Claude API.",
    tags: ["Next.js", "TypeScript", "Supabase", "Chrome extension", "Claude API"],
    href: "https://hirelypro.com", foot: "Visit hirelypro.com",
  },
];

export default function Portfolio() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Portfolio</h1>
        <p className="lede">Finished, live work only. You can open every one of these and check it yourself.</p>
      </div>

      <div className="grid-2">
        {shipped.map(p => (
          <a key={p.title} href={p.href} className="card">
            <span className="badge b-live">{p.kind}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
            <span className="foot">{p.foot}</span>
          </a>
        ))}
      </div>

    </div>
  );
}
