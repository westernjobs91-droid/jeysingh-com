// RSS feed of every free guide, newest first. Readers' feed apps and dev.to's
// RSS import pick up each new guide from here.
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (d: string) => new Date(d + "T14:00:00Z").toUTCString();

export function GET() {
  const items = [...articles]
    .sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0))
    .map(a => {
      const url = `${site.url}/learn/${a.slug}`;
      return `    <item>
      <title>${esc(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(a.description)}</description>
      <category>${esc(a.topic)}</category>
      <pubDate>${rfc822(a.published)}</pubDate>
    </item>`;
    })
    .join("\n");
  const latest = [...articles].map(a => a.updated).sort().pop()!;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Jey Singh: free Git and Azure guides</title>
    <link>${site.url}/learn</link>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Free beginner guides to Git, GitHub and Azure (AZ-104 and GH-900). Every command explained piece by piece.</description>
    <language>en-ca</language>
    <lastBuildDate>${rfc822(latest)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
