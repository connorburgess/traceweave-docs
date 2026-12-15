import assert from "node:assert/strict";
import { load } from "cheerio";
import { marked } from "marked";

const base = process.argv[2] || "http://127.0.0.1:3000";
async function get(path, type, agent = "Mozilla/5.0", accept = type) {
  const response = await fetch(new URL(path, base), {
    headers: { accept, "user-agent": agent },
    redirect: "error",
  });
  assert.equal(response.status, 200, path);
  assert.equal(response.headers.get("content-type").split(";")[0], type, path);
  if (type === "text/markdown" || agent === "ChatGPT-User/1.0") {
    const vary = response.headers.get("vary").toLowerCase().split(/,\s*/);
    assert(vary.includes("accept") && vary.includes("user-agent"));
  }
  return response.text();
}

function headings(html) {
  const $ = load(html);
  $(".heading-anchor").remove();
  return $(":header").map((_, el) => el.name + " " + $(el).text().replace(/\s+/g, " ").trim()).get();
}

const guide = await get("/llms.txt", "text/plain");
const corpus = await get("/llms-full.txt", "text/plain");
const map = load(await get("/sitemap.xml", "application/xml"), { xml: true });
const urls = map("loc").map((_, el) => map(el).text()).get();
const links = Array.from(guide.matchAll(/\]\(([^)]+)\)/g), match => match[1]);
assert(urls.length);
assert.deepEqual(links.sort(), [...urls, "https://docs.traceweave.org/llms-full.txt"].sort());
const pages = [];
for (const url of urls) {
  const { origin, pathname } = new URL(url);
  assert.equal(origin, "https://docs.traceweave.org");
  const original = await get(pathname, "text/html");
  const expected = headings(load(original)("main").html());
  assert(expected.length);
  const md = await get(pathname, "text/markdown");
  const reader = await get(pathname, "text/html", "ChatGPT-User/1.0", "*/*");
  assert.deepEqual(headings(marked.parse(md)), expected, url);
  assert.deepEqual(headings(reader), expected, url);
  assert.doesNotMatch(reader + md, /<script|mailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
  for (const ua of ["Googlebot", "Bingbot", "GPTBot"]) {
    assert(await get(pathname, "text/html", ua, "*/*") === original, ua);
  }
  assert(await get(pathname, "text/html", "Mozilla", "text/markdown;q=0,text/html") === original);
  pages.push(md);
  console.log(pathname, expected.length, "headings");
}
assert(corpus === pages.join("\n---\n\n"));
