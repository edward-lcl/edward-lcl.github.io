import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join, sep } from "node:path";
import { decodeHTML } from "entities";
import { parse, TEXT_NODE } from "ultrahtml";
import { querySelector as one, querySelectorAll as all } from "ultrahtml/selector";
import { links, resume, resumePath } from "../src/data/links.ts";
import { profile, highlights } from "../src/data/profile.ts";
import { earlier, engineering } from "../src/data/experience.ts";
import { education } from "../src/data/education.ts";
import { stack } from "../src/data/stack.ts";
import { selectedSystems } from "../src/data/projects.ts";
import { publications } from "../src/data/publications.ts";
import { auditFigure, auditLinks } from "../src/data/benchmark-audit.ts";

function content(node) {
  if (!node) return "";
  if (node.type === TEXT_NODE) return node.value;
  if (node.name === "script" || node.name === "style") return "";
  return node.children?.map(content).join("") ?? "";
}
const text = node => decodeHTML(content(node)).replace(/\s+/g, " ").trim();
const href = node => decodeHTML(node.attributes.href);
const slugs = publications.map(paper => paper.slug);
const publicAuditUrls = new Set(Object.values(auditLinks));
const auditHost = new URL(auditLinks.site).hostname;
assert(slugs.length && new Set(slugs).size === slugs.length, "Expected unique publication slugs");

function checkIdentityAndPapers(page, path) {
  assert.equal(text(one(page, "h1")), profile.name, `${path} name`);
  const main = text(one(page, "main"));
  assert(main.includes(profile.headline) && main.includes(profile.location), `${path} headline or location`);
  const contacts = all(page, "a[data-contact]").map(a => [a.attributes["data-contact"], href(a)]);
  assert.deepEqual(Object.fromEntries(contacts), links, `${path} contact links`);
  const rows = all(page, "li[data-paper]");
  assert.deepEqual(rows.map(row => row.attributes["data-paper"]), slugs, `${path} paper order`);
  rows.forEach((row, index) => {
    const paper = publications[index];
    const label = `${path} ${paper.slug}`;
    assert.equal(text(one(row, "h3")), paper.title, `${label} title`);
    assert.equal(row.attributes["data-role"], paper.role, `${label} role`);
    const citation = text(row);
    assert(citation.includes(paper.role), `${label} visible credit`);
    if (paper.note) assert(citation.includes(paper.note), `${label} presentation`);
    if (paper.venueNote) assert(citation.includes(paper.venueNote), `${label} venue note`);
    assert(paper.venue.split(" · ").every(part => citation.includes(part)), `${label} venue`);
    if (paper.authors) assert(citation.includes(paper.authors), `${label} byline`);
    assert.equal(all(row, "strong").some(el => text(el) === profile.name), !!paper.authors, `${label} highlighted author`);
    const urls = all(row, "a[href]").map(href);
    for (const url of [...paper.resources.map(item => item.url), paper.codeUrl, paper.url].filter(Boolean)) {
      assert(urls.includes(url), `${label} missing ${url}`);
    }
  });
}

const files = (await readdir("dist", { recursive: true })).map(file => "/" + file.split(sep).join("/"));
const pages = files.filter(file => file.endsWith(".html"));
const privateProjects = selectedSystems.filter(project => !project.public);
for (const project of privateProjects) {
  assert(!pages.includes(project.url + "index.html"), `Private project generated: ${project.slug}`);
}
assert.deepEqual(files.filter(file => /^\/resume\/.*\.pdf$/i.test(file)), resume ? [resumePath] : [], "Unexpected resume files");
if (resume) {
  const pdf = await readFile(join("dist", resumePath));
  assert(pdf.subarray(0, 5).equals(Buffer.from("%PDF-")), "Expected a PDF at the resume path");
}

const indexes = ["/index.html", "/cv/index.html"];
const digest = "/research/terminal-bench/index.html";
const project = "/work/eval-evidence/index.html";
for (const path of [...indexes, digest, project]) assert(pages.includes(path), `Missing ${path}`);
for (const path of pages) {
  const html = await readFile(join("dist", path), "utf8");
  const page = parse(html);
  const body = text(one(page, "body"));
  assert(!/\bTODO\b|\b(?:tel|sms|weixin):|wechat|微信|home address/i.test(decodeHTML(html)), `${path} TODO or private contact`);
  assert(!/\b(?:1?\d{3}[ .)-]*\d{3}[ .-]?\d{4}|1[3-9]\d[ -]?\d{4}[ -]?\d{4})\b/.test(body), `${path} possible phone number`);
  for (const project of privateProjects) {
    const exposed = [project.url, project.sourceUrl, project.lede].some(value => value && (html.includes(value) || body.includes(value)));
    assert(!exposed, `${path} private project: ${project.slug}`);
  }
  const anchors = all(page, "a[href]");
  for (const a of anchors) {
    if (/^https?:\/\//i.test(href(a))) {
      assert(a.attributes.rel?.split(/\s+/).includes("noopener"), `${path} missing rel="noopener" on ${href(a)}`);
      if (new URL(href(a)).hostname === auditHost) {
        assert(publicAuditUrls.has(href(a)), `${path} unapproved audit URL ${href(a)}`);
      }
    }
  }
  const downloads = anchors.filter(a => href(a).startsWith("/resume/"));
  assert(downloads.every(a => href(a) === resumePath && text(a).includes("Resume (PDF)")), `${path} incorrect resume link`);
  assert.equal(downloads.length > 0, !!resume, `${path} resume availability`);
  if (indexes.includes(path)) checkIdentityAndPapers(page, path);
  if (indexes.includes(path) || path === project) {
    assert.doesNotMatch(body, /runs can be re-executed and verified/i, `${path} overstates Eval Evidence capabilities`);
  }
  if (path === "/zh/index.html") {
    const dates = all(one(page, "#notebook"), ".date").map(text);
    assert(dates.length && dates.every(date => /^\d{4}年\d{1,2}月\d{1,2}日/.test(date)), "Expected Chinese revision dates");
  }
  if (path === digest || path === project) {
    const urls = anchors.map(href);
    const expected = path === digest
      ? ["site", "posterPdf", "poster", "tb3", "tb2", "research"]
      : ["research", "explorer", "software", "notes", "tb3", "tb2"];
    for (const key of expected) assert(urls.includes(auditLinks[key]), `${path} missing ${auditLinks[key]}`);
    if (path === digest) {
      const outcomes = all(one(page, "figure"), "tbody tr").map(row => all(row, "th, td").map(text));
      assert.deepEqual(outcomes, auditFigure.outcomes.map(row => [row.label, String(row.count), row.percent + "%"]), "Audit outcome table");
    }
  }
  if (path === "/cv/index.html") {
    const facts = [
      ...highlights.map(({ label, text }) => `${label} — ${text}`),
      ...engineering.flatMap(job => [job.org, job.when, job.role, ...job.bullets.map(pair => pair.join(" "))]),
      ...earlier.flatMap(job => [job.org, job.when, job.role, job.detail]),
      ...Object.entries(stack).flat(),
      ...education.flatMap(item => Object.values(item)),
    ];
    for (const fact of facts) assert(body.includes(fact), `Missing CV text: ${fact}`);
    assert(!/\b(?:Claude Code|Codex)\b/i.test(body), "Excluded tools on CV");
    if (resume) assert(all(page, "main a[href]").some(a => href(a) === resumePath), "Missing CV resume link");
  }
}
console.log(`Content checks passed for ${pages.length} pages and ${slugs.length} publications. Resume ${resume ? "linked" : "omitted"}.`);
