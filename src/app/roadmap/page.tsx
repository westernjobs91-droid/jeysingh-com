import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What I am working on now",
  description: "What Jey Singh is writing, building and publishing as of December 2026.",
  alternates: { canonical: "/roadmap" },
};

const now = [
  { when: "Writing", title: "AZ-305 Field Guide", text: "The Solutions Architect guide is in progress. It comes out when the labs and questions pass the same checks AZ-104 did." },
  { when: "Published", title: "Git / GitHub Study Guide", text: "Out on 16 November 2026: 151 pages, 9 hands-on labs and GH-900 exam prep. Now collecting reader feedback for the first update." },
  { when: "Building", title: "SnapBooks and Hirely", text: "Shipping updates to both products." },
  { when: "Next", title: "More free guides", text: "A new free Git or Azure guide on the Learn page every week, built from the errors people actually search for." },
];

export default function Now() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>What I am working on now</h1>
        <p className="lede">Updated December 2026.</p>
      </div>
      <div className="rows">
        {now.map(n => (
          <div key={n.title} className="row">
            <div className="when">{n.when}</div>
            <div><h3>{n.title}</h3><p>{n.text}</p></div>
          </div>
        ))}
      </div>
      <div className="btn-row" style={{ marginTop: "2.5rem" }}>
        <Link href="/contact" className="btn btn-primary">Get in touch</Link>
      </div>
    </div>
  );
}
