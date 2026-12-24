// Checks the production HTML. Run `npm run build` first, then `npm test`.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../.next/server/app/", import.meta.url);
if (!existsSync(root)) throw new Error("No build found. Run `npm run build` first.");

const read = (name) => readFileSync(new URL(name, root), "utf8");
const slugs = readdirSync(new URL("projects/", root))
  .filter((f) => f.endsWith(".html"))
  .map((f) => f.replace(".html", ""));
const pages = Object.fromEntries(
  [
    ...["index", "about", "services", "projects", "pricing", "contact"],
    ...slugs.map((s) => `projects/${s}`),
  ].map((name) => [name, read(`${name}.html`)]),
);
const body = (html) =>
  html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<!--.*?-->/g, "");
const text = (html) => body(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const projectLinks = (html) =>
  new Set([...body(html).matchAll(/href="\/projects\/([\w-]+)"/g)].map((m) => m[1]));

test("every page has one h1 and headings never skip a level", () => {
  for (const [name, html] of Object.entries(pages)) {
    const levels = [...body(html).matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
    assert.equal(levels.filter((l) => l === 1).length, 1, `${name}: h1 count`);
    levels.forEach((l, i) =>
      assert.ok(i === 0 || l - levels[i - 1] <= 1, `${name}: h${levels[i - 1]} to h${l}`),
    );
  }
});

test("titles and meta descriptions are unique", () => {
  for (const re of [/<title>(.*?)<\/title>/, /<meta name="description" content="(.*?)"/]) {
    const values = Object.values(pages).map((html) => html.match(re)?.[1]);
    assert.ok(values.every(Boolean));
    assert.equal(new Set(values).size, values.length);
  }
});

test("Projects lists every case study without JavaScript", () => {
  assert.equal(slugs.length, 8);
  assert.deepEqual([...projectLinks(pages.projects)].sort(), [...slugs].sort());
});

test("Home features only projects that the Projects page lists", () => {
  const featured = projectLinks(pages.index);
  assert.equal(featured.size, 5);
  for (const slug of featured) assert.ok(slugs.includes(slug), slug);
});

test("each case study shows problem, build, timeline and result", () => {
  for (const slug of slugs) {
    const t = text(pages[`projects/${slug}`]);
    for (const part of ["The problem", "What we built", "How the 4 weeks went", "The result", "Stack"])
      assert.ok(t.includes(part), `${slug}: ${part}`);
  }
});

test("the old delivery-time contradictions are gone", () => {
  for (const [name, html] of Object.entries(pages))
    assert.doesNotMatch(text(html), /1 week\b|in a week|7 days average/i, name);
  assert.match(text(pages.about), /4 weeks/);
});

test("Pricing shows prices and says they are samples", () => {
  const t = text(pages.pricing);
  assert.ok((t.match(/₹[\d,]+/g) ?? []).length >= 3);
  assert.match(t, /sample prices/i);
});

test("every page says it is not affiliated and loads no raster images", () => {
  for (const [name, html] of Object.entries(pages)) {
    assert.match(text(html), /Assignment redesign, not affiliated/, name);
    assert.doesNotMatch(body(html), /<img|\.(png|jpe?g|webp|avif)/i, name);
  }
});
