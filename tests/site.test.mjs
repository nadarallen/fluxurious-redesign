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
  html.slice(html.indexOf("<body")).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<!--.*?-->/g, "");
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

test("every page says it is not affiliated and loads only pictures of our own 3D models", () => {
  for (const [name, html] of Object.entries(pages)) {
    assert.match(text(html), /Assignment redesign, not affiliated/, name);
    const images = [...body(html).matchAll(/<img[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(images.length, (body(html).match(/<img/g) ?? []).length, name);
    for (const source of images) assert.match(source, /^\/stills\/[a-z]+-\d\.webp$/, name);
    assert.doesNotMatch(body(html), /\.(png|jpe?g|avif)/i, name);
  }
});

test("every page shows the assignment banner and tells search engines to stay away", () => {
  for (const [name, html] of Object.entries(pages)) {
    assert.match(
      text(html),
      /Assignment redesign by Allen, not the official Fluxurious Tech site/,
      name,
    );
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/, name);
  }
  const routes = readFileSync(new URL("../../routes-manifest.json", root), "utf8");
  assert.match(routes, /X-Robots-Tag",\s*"value":\s*"noindex, nofollow"/i);
});

test("contact links match the ones on the studio's live site", () => {
  const expected = [
    "https://wa.me/918591903004?text=Hi%20Fluxurious%20Tech%2C%20I%27d%20like%20to%20discuss%20a%20new%20project.",
    "mailto:fluxurioustech@gmail.com",
    "tel:+918591903004",
  ];
  for (const [name, html] of Object.entries(pages)) {
    const found = [...body(html).matchAll(/href="((?:tel:|mailto:|https?:\/\/)[^"]*)"/g)];
    assert.deepEqual([...new Set(found.map((m) => m[1]))].sort(), expected, name);
  }
});

test("the contact form has nowhere to send data", () => {
  const form = body(pages.contact).match(/<form[^>]*>/)[0];
  assert.doesNotMatch(form, /action=|method=/);
  assert.match(text(pages.contact), /nothing you type here is sent or saved/);
  const source = readFileSync(new URL("../src/components/ContactForm.tsx", import.meta.url), "utf8");
  assert.match(source, /preventDefault/);
  assert.doesNotMatch(source, /fetch\(|XMLHttpRequest|sendBeacon|axios|WebSocket|localStorage/);
});

test("security headers are set on every path", () => {
  const { headers } = JSON.parse(readFileSync(new URL("../../routes-manifest.json", root), "utf8"));
  const all = Object.fromEntries(
    headers.find((rule) => rule.source === "/:path*").headers.map(({ key, value }) => [key, value]),
  );
  assert.equal(all["X-Content-Type-Options"], "nosniff");
  assert.equal(all["X-Frame-Options"], "DENY");
  assert.ok(all["Referrer-Policy"] && all["Permissions-Policy"] && all["Strict-Transport-Security"]);
  const policy = all["Content-Security-Policy"];
  for (const rule of ["default-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'"])
    assert.ok(policy.includes(rule), rule);
  assert.doesNotMatch(policy, /unsafe-eval|https?:|\*/);
});

test("moving pictures can be paused", () => {
  assert.match(body(pages.contact), /aria-label="Pause animation"/);
  assert.match(body(pages.index), /aria-label="Pause animation"/);
});
