import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What jeysingh.com collects (very little), why, and how to ask about or delete your information.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <div className="wrap prose">
      <div className="page-head">
        <h1>Privacy</h1>
        <p className="lede">Short version: this site has no ads, no tracking cookies and no accounts. Here is everything it does collect, and why.</p>
        <p className="note">Last updated 16 December 2026.</p>
      </div>

      <h2 style={{ marginTop: 0 }}>Visitor statistics</h2>
      <p>
        I use Vercel Web Analytics to count page views, so I know which guides help people.
        It does not use cookies and does not identify you. I see totals such as page views,
        the country, the device type and the page that sent you here. Nothing is sold or shared.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted on Vercel. Like every web host, Vercel&apos;s servers briefly process
        technical details such as your IP address to deliver pages and block attacks.
      </p>

      <h2>Your light or dark mode choice</h2>
      <p>
        If you switch between light and dark mode, your browser remembers the choice on your own
        device. It is never sent to me.
      </p>

      <h2>When you email me</h2>
      <p>
        If you write to me, I see your email address and your message. I use them only to reply,
        and to fix a guide when you report a mistake. I do not add you to any list.
      </p>

      <h2 id="email-list">The free flashcards email list</h2>
      <p>
        If you ask for the free AZ-104 flashcards, your email address goes to Kit, the email service I use.
        Kit sends you one email to confirm the address, then the download. After that I may send an
        occasional email with AZ-104 tips and news about my books. Every email has a one-click unsubscribe
        link. I only use your address for these emails, and I never sell or share it. Kit stores it under
        its own privacy policy and records basic details such as whether an email was opened.
      </p>

      <h2>Buying a book</h2>
      <p>
        Books are sold through Gumroad and Leanpub. They handle payment and send me only what they
        need to deliver your purchase, under their own privacy policies. I never see your card details.
      </p>

      <h2>Links to other sites</h2>
      <p>
        Guides link to Microsoft Learn, GitHub, Git&apos;s own documentation and similar sites.
        Those sites have their own privacy rules.
      </p>

      <h2>Your rights and questions</h2>
      <p>
        You can ask what I hold about you, or ask me to delete it, at any time:{" "}
        <a href={`mailto:${site.email}?subject=${encodeURIComponent("Privacy request")}`}>{site.email}</a>.
        I am based in Ontario, Canada.
      </p>
      <p><Link href="/">Back to the home page</Link></p>
    </div>
  );
}
