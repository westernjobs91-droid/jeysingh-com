import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import KitSignup from "@/components/KitSignup";
import { kit } from "@/lib/site";

export const metadata: Metadata = {
  title: "30 free AZ-104 flashcards (browser, Anki and print)",
  description:
    "Free AZ-104 flashcards: 30 exam traps, decisions and memory hooks, five from each exam domain plus exam strategy. Study offline in your browser, in Anki or on paper.",
  alternates: { canonical: "/free-az-104-flashcards" },
  openGraph: {
    title: "30 free AZ-104 flashcards",
    description: "Exam traps, decisions and memory hooks from the AZ-104 Field Guide. Browser, Anki and print.",
    url: "/free-az-104-flashcards",
    images: ["/books/extras/az104-flashcards-free.jpg"],
  },
};

const domains = [
  "Identity and governance",
  "Storage",
  "Compute",
  "Networking",
  "Monitor and backup",
  "Exam strategy",
];

export default function FreeFlashcards() {
  return (
    <div className="wrap">
      <div className="page-head">
        <div className="book" style={{ alignItems: "start" }}>
          <Image
            className="cover"
            src="/books/extras/az104-flashcards-free.jpg"
            alt="30 free AZ-104 flashcards: browser, Anki and printable"
            width={1200}
            height={960}
            priority
            style={{ aspectRatio: "5 / 4" }}
          />
          <div>
            <span className="badge b-live">Free</span>
            <h1 style={{ fontSize: "clamp(2rem, 4.2vw, 3.1rem)", margin: "0.9rem 0 1rem" }}>30 free AZ-104 flashcards</h1>
            <p className="lede">
              The exam traps, decisions and memory hooks people get wrong most. Five cards from each AZ-104 domain,
              plus five on exam strategy. Every card points to the chapter or glossary entry that explains it.
            </p>
            <KitSignup />
          </div>
        </div>
      </div>

      <section className="section prose" style={{ paddingTop: 0 }}>
        <h2 style={{ marginTop: 0 }}>Three ways to study them</h2>
        <ul>
          <li><strong>In your browser:</strong> one offline page, no app and no account. Mark each card Got it or Missed it, and the missed ones come back for practice.</li>
          <li><strong>In Anki:</strong> import the deck once and Anki spaces out your reviews.</li>
          <li><strong>On paper:</strong> print the PDF, fold and cut.</li>
        </ul>
        <Image
          src="/books/extras/az104-flashcards-browser.jpg"
          alt="The free AZ-104 flashcard page open in a browser, showing a card and its answer"
          width={1560}
          height={1350}
          style={{ width: "100%", maxWidth: 640, height: "auto", borderRadius: 12, border: "1px solid var(--border2)" }}
        />

        <h2>What the 30 cards cover</h2>
        <ul>
          {domains.map(d => (
            <li key={d}>{d}: 5 cards</li>
          ))}
        </ul>

        <h2>How it works</h2>
        <ol>
          <li>Enter your email above.</li>
          <li>Open the email from Jey Singh and click the button. That confirms your address.</li>
          <li>The download starts: a zip with the browser page, the Anki deck and the printable PDF.</li>
        </ol>
        <p className="note">
          You&apos;ll also get an occasional email with AZ-104 tips. Unsubscribe with one click any time. Prefer not to
          share your email? <a href={kit.gumroad}>Get the same cards on Gumroad</a> (pay what you want, $0 is fine).
        </p>

        <h2>Want all 300?</h2>
        <p>
          The full 300-card deck comes with the AZ-104 Practice Pack, the Complete Bundle and the Job-Ready Bundle.
          See them on the <Link href="/books/az-104">AZ-104 Field Guide page</Link>.
        </p>
        <p className="note">
          Every card is original. None are real exam questions. Not affiliated with or endorsed by Microsoft.
        </p>
      </section>
    </div>
  );
}
