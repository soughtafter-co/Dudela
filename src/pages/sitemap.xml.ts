import { blogPosts } from "../data/blogPosts.js";

export const prerender = true;

// 2026-12-11: the site had no sitemap or robots.txt, so Google had to find
// pages by crawling links alone. This lists every page meant to rank.
// Left out on purpose: thank-you pages, member/admin/API routes, ad landing
// pages (/get-the-kit, /offers/*) that duplicate the real pages, and
// retired pages (/cohort). Add a page here when you add it to the site;
// blog posts are picked up automatically from blogPosts.js.
const PAGES: { path: string; priority: number; changefreq: string }[] = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/prepare", priority: 0.9, changefreq: "monthly" },
  { path: "/kit", priority: 0.9, changefreq: "monthly" },
  { path: "/podcast", priority: 0.9, changefreq: "weekly" },
  { path: "/blog", priority: 0.8, changefreq: "weekly" },
  { path: "/sleep", priority: 0.9, changefreq: "monthly" },
  { path: "/sleep-guide", priority: 0.6, changefreq: "monthly" },
  { path: "/about", priority: 0.6, changefreq: "yearly" },
  { path: "/join/spit-up-society", priority: 0.7, changefreq: "monthly" },
  { path: "/join", priority: 0.5, changefreq: "monthly" },
  { path: "/guide", priority: 0.7, changefreq: "monthly" },
  { path: "/hospital-bag-checklist", priority: 0.7, changefreq: "monthly" },
  { path: "/birth-plan-template", priority: 0.7, changefreq: "monthly" },
  { path: "/baby-shower-checklist", priority: 0.6, changefreq: "monthly" },
  { path: "/return-to-work-guide", priority: 0.6, changefreq: "monthly" },
  { path: "/dad-challenges", priority: 0.6, changefreq: "monthly" },
  { path: "/resources", priority: 0.6, changefreq: "monthly" },
  { path: "/call", priority: 0.5, changefreq: "monthly" },
  { path: "/turn", priority: 0.5, changefreq: "monthly" },
  { path: "/merch", priority: 0.4, changefreq: "monthly" },
  { path: "/partners", priority: 0.4, changefreq: "monthly" },
  { path: "/voicemail", priority: 0.3, changefreq: "yearly" },
];

export function GET({ site }: { site?: URL }) {
  const base = (site?.toString() ?? "https://thedudelaco.com/").replace(/\/$/, "");
  const urls = [
    ...PAGES.map((p) => ({ loc: base + p.path, priority: p.priority, changefreq: p.changefreq, lastmod: undefined as string | undefined })),
    ...blogPosts.map((post: any) => ({
      loc: `${base}/blog/${post.slug}`,
      priority: 0.7,
      changefreq: "monthly",
      lastmod: post.isoMonth ? `${post.isoMonth}-01` : undefined,
    })),
  ];
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (u) =>
          `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}<changefreq>${u.changefreq}</changefreq><priority>${u.priority.toFixed(1)}</priority></url>`
      )
      .join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
