import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Free AZ-104 and Git guides with hands-on labs | Jey Singh",
    template: "%s | Jey Singh",
  },
  description:
    "Free AZ-104, GH-900 and Git guides in plain English: every command explained, real error fixes, practice questions and free hands-on labs, by author Jey Singh.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Free AZ-104 and Git guides with hands-on labs | Jey Singh",
    description: "Every command explained, real error fixes, practice questions and free labs. By the author of the AZ-104 Field Guide and the Git / GitHub Study Guide.",
    url: site.url,
    siteName: "Jey Singh",
    type: "website",
    images: [{ url: "/og-site.jpg", width: 1200, height: 630, alt: "Jey Singh, author of the AZ-104 and Git / GitHub study guides" }],
  },
  twitter: { card: "summary_large_image" },
  // Google Search Console ownership check (azureawscert@gmail.com).
  verification: { google: "uf5Yy2YZ6fkCvkA2nyxlKvtRcMugLDJ4KQ63aEQU61E" },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jey Singh",
  url: site.url,
  image: `${site.url}/jey-singh.jpg`,
  jobTitle: "Founder, Western Jobs",
  description: "Cloud and AI builder, technical recruiter and author of the AZ-104 Field Guide and the Git / GitHub Study Guide.",
  address: { "@type": "PostalAddress", addressRegion: "ON", addressCountry: "CA" },
  sameAs: [site.linkedin, "https://github.com/azureawscert-a11y", "https://dev.to/jeysingh"],
  knowsAbout: ["Microsoft Azure", "Git", "GitHub", "Cloud computing", "Technical recruiting"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="application/rss+xml" title="Jey Singh: free Git and Azure guides" href="/feed.xml" />
        {/* Apply the saved theme before first paint, so the page never flashes the wrong colours. */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}` }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }} />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
