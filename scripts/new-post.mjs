#!/usr/bin/env node
// Scaffolds a new blog post (Dudela blog system, Dec 2026).
//   npm run new-post -- <slug> "<Title>" <Eyebrow> <stageId>
// Adds an entry to the top of src/data/blogPosts.js and creates
// src/pages/blog/<slug>.astro from the standard template. Then fill in the
// dek, description, FAQs and body. See the "Dudela Blog System" doc in the
// Claude project for the full checklist.
import fs from "node:fs";
import path from "node:path";

const [slug, title, eyebrow = "Fatherhood", stageId = "12wk"] = process.argv.slice(2);
if (!slug || !title) {
  console.error('Usage: npm run new-post -- <slug> "<Title>" <Eyebrow> <stageId>');
  process.exit(1);
}
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dataPath = path.join(root, "src/data/blogPosts.js");
const pagePath = path.join(root, "src/pages/blog", `${slug}.astro`);
if (fs.existsSync(pagePath)) {
  console.error(`Already exists: ${pagePath}`);
  process.exit(1);
}
const now = new Date();
const month = now.toLocaleString("en-US", { month: "long", year: "numeric" });
const isoMonth = now.toISOString().slice(0, 7);

const entry = `{
  "slug": ${JSON.stringify(slug)},
  "title": ${JSON.stringify(title)},
  "dek": "TODO one-line hook under the title.",
  "description": "TODO 140-160 character search description that answers the question in the title.",
  "stageId": ${JSON.stringify(stageId)},
  "image": "/images/blog/quiet-moment.jpg",
  "readTime": "6 min read",
  "faqs": [
    { "q": "TODO question people actually search?", "a": "TODO two or three sentence answer." }
  ],
  "date": ${JSON.stringify(month)},
  "isoMonth": ${JSON.stringify(isoMonth)},
  "source": "TODO e.g. Adapted from the podcast episode ..."
},
`;
let data = fs.readFileSync(dataPath, "utf8");
const marker = "export const blogPosts = [\n";
if (!data.includes(marker)) throw new Error("blogPosts.js marker not found");
data = data.replace(marker, marker + entry);
fs.writeFileSync(dataPath, data);

const page = `---
import BlogPostLayout from "../../layouts/BlogPostLayout.astro";
import BlogOffer from "../../components/BlogOffer.astro";
import { getBlogPost } from "../../data/blogPosts.js";

const post = getBlogPost(${JSON.stringify(slug)});
---
<BlogPostLayout
  title={post.title}
  description={post.description}
  eyebrow=${JSON.stringify(eyebrow)}
  dek={post.dek}
  date={post.date}
  readTime={post.readTime}
  image={post.image}
  isoMonth={post.isoMonth}
  faqs={post.faqs}
  ctaHeading="Get the whole plan"
  ctaBody="The Dudela Prep Kit is the one-hour plan for the birth and the first days home that you and your partner work through together."
  ctaHref="/kit"
  ctaLabel="See the Prep Kit"
>
  <p>TODO opening: answer the title's question in the first two sentences.</p>

  <h2>TODO first section</h2>
  <p>TODO</p>

  <BlogOffer heading="Hear the full conversation" body="TODO one line about the episode." href="/podcast" label="Listen to the episode" />

  <h2>TODO second section</h2>
  <p>TODO</p>
</BlogPostLayout>
`;
fs.writeFileSync(pagePath, page);
console.log(`Created ${path.relative(root, pagePath)} and added "${slug}" to blogPosts.js`);
