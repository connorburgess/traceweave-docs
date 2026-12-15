import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { load } from "cheerio";
import matter from "gray-matter";
import Turndown from "turndown";

const hosted = existsSync(".next/output/static/sitemap.xml");
const assets = hosted ? ".next/output/static" : "public";
const map = load(await readFile(hosted ? assets + "/sitemap.xml" : ".next/server/app/sitemap.xml.body"), { xml: true });
const corpus = [];
const converter = new Turndown({ headingStyle: "atx" });

for (const loc of map("loc")) {
  const url = new URL(map(loc).text());
  const name = url.pathname.slice(1) || "index";
  const html = hosted
    ? `.next/output/functions/${name}.prerender-fallback.html`
    : `.next/server/app/${name}.html`;
  const $ = load(await readFile(html));
  const main = $("main");
  if (!main.find("h1").length) throw new Error(url.href);
  main.find("a[href^='mailto:']").closest("li").remove();
  main.find("nav, .heading-anchor, svg, script, style, button, source, [hidden], [aria-hidden=true], img[alt='']").remove();
  main.find("a + a").before(" ");
  main.find("*").each((_, el) => {
    for (const key of Object.keys(el.attribs)) {
      if (key === "href" || key === "src") $(el).attr(key, new URL(el.attribs[key], url).href);
      else if (!["alt", "id", "scope", "lang"].includes(key)) $(el).removeAttr(key);
    }
  });
  $("head").children().not("title, link[rel=canonical], meta[charset]").remove();
  $("body").removeAttr("class").empty().append(main);

  let markdown;
  if (name === "index") {
    markdown = converter.turndown(main.html());
  } else {
    const file = "content/" + name;
    const { data, content } = matter(await readFile(existsSync(file + ".md") ? file + ".md" : file + "/index.md", "utf8"));
    markdown = ["# " + data.title, data.description, data.status,
      content.replace(/^.*mailto:.*$/gm, "").trim()].filter(Boolean).join("\n\n");
  }
  markdown += `\n\n[Source](${url})\n`;
  const prefix = assets + "/read/" + name;
  await mkdir(dirname(prefix), { recursive: true });
  await writeFile(prefix + ".md", markdown);
  await writeFile(prefix + ".html", $.html());
  corpus.push(markdown);
}
await writeFile(assets + "/llms-full.txt", corpus.join("\n---\n\n"));
