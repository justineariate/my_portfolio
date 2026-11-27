/**
 * Builds public/Justine-Ariate-Resume.pdf from the data in src/data/resume.js.
 *
 * The PDF is rendered by headless Chrome from a temporary print stylesheet so
 * the downloadable file stays in sync with the website's resume content.
 *
 * Usage: npm run resume
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { portfolio } from "../src/data/portfolio.js";
import { resume, resumeFile } from "../src/data/resume.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public", resumeFile.name);
const tmpHtml = path.join(tmpdir(), `resume-print-${Date.now()}.html`);

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const chrome = chromeCandidates.find((candidate) => existsSync(candidate));

if (!chrome) {
  console.error(
    "Could not find Chrome or Edge. Set CHROME_PATH to a Chromium browser executable."
  );
  process.exit(1);
}

const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const bulletList = (items) =>
  `<ul>${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`;

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${escape(portfolio.name)} — Resume</title>
    <style>
      @page { size: A4; margin: 14mm 16mm; }
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; }
      body {
        color: #171717;
        font-family: "EB Garamond", "Iowan Old Style", Georgia, "Times New Roman", serif;
        font-size: 10.5pt;
        line-height: 1.4;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      a { color: inherit; }
      .header { text-align: center; }
      h1 {
        margin: 0;
        font-size: 22pt;
        font-weight: 700;
        letter-spacing: 0.07em;
        text-transform: uppercase;
      }
      .location { margin-top: 2px; font-size: 8.8pt; color: #525252; }
      .contact {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 3px 12px;
        margin-top: 6px;
        font-size: 8.5pt;
        color: #404040;
      }
      .contact span { color: #d4d4d4; }
      .summary {
        max-width: 170mm;
        margin: 10px auto 0;
        color: #525252;
        font-style: italic;
        text-align: center;
      }
      section { margin-top: 14px; }
      h2 {
        margin: 0 0 6px;
        padding-bottom: 3px;
        border-bottom: 1px solid #a3a3a3;
        font-size: 9.4pt;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }
      p { margin: 0; color: #404040; }
      .entry + .entry { margin-top: 10px; }
      .entry-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
      }
      h3 { margin: 0; font-size: 10.2pt; }
      .period { flex: none; font-size: 8.8pt; color: #525252; }
      .subtitle { font-style: italic; color: #525252; font-size: 9.2pt; }
      ul { margin: 4px 0 0; padding-left: 16px; color: #404040; }
      li { margin: 1.5px 0; }
      .skills {
        display: grid;
        grid-template-columns: 120px 1fr;
        gap: 3px 14px;
      }
      .skills dt { font-weight: 700; }
      .skills dd { margin: 0; color: #404040; }
    </style>
  </head>
  <body>
    <header class="header">
      <h1>${escape(portfolio.name)}</h1>
      <div class="location">${escape(resume.contact.location)}</div>
      <div class="contact">
        <a href="tel:${escape(resume.contact.phone.replace(/[^+\d]/g, ""))}">${escape(resume.contact.phone)}</a>
        <span>|</span>
        <a href="mailto:${escape(resume.contact.email)}">${escape(resume.contact.email)}</a>
        ${resume.contact.links
          .map(
            (link) =>
              `<span>|</span><a href="${escape(link.href)}">${escape(link.label)}</a>`
          )
          .join("")}
      </div>
      <p class="summary">${escape(resume.summary)}</p>
    </header>

    <section>
      <h2>Education</h2>
      ${resume.education
        .map(
          (entry) => `<div class="entry">
            <div class="entry-head">
              <h3>${escape(entry.school)}</h3>
              <span class="period">${escape(entry.period)}</span>
            </div>
            <div class="subtitle">${escape(entry.degree)} · ${escape(entry.location)}</div>
            ${bulletList(entry.bullets)}
          </div>`
        )
        .join("")}
    </section>

    <section>
      <h2>Experience</h2>
      ${resume.experience
        .map(
          (entry) => `<div class="entry">
            <div class="entry-head">
              <h3>${escape(entry.role)}</h3>
              <span class="period">${escape(entry.period)}</span>
            </div>
            <div class="subtitle">${escape(entry.company)}</div>
            ${bulletList(entry.bullets)}
          </div>`
        )
        .join("")}
    </section>

    <section>
      <h2>Selected Projects</h2>
      ${resume.projects
        .map(
          (project) => `<div class="entry">
            <div class="entry-head">
              <h3>${escape(project.name)}</h3>
              <span class="period">${escape(project.period)}</span>
            </div>
            <div class="subtitle">${escape(project.subtitle)} · ${escape(project.stack)}</div>
            ${bulletList(project.bullets)}
          </div>`
        )
        .join("")}
    </section>

    <section>
      <h2>Technical Skills</h2>
      <dl class="skills">
        ${resume.skills
          .map(
            (group) =>
              `<dt>${escape(group.label)}</dt><dd>${escape(group.items.join(" · "))}</dd>`
          )
          .join("")}
      </dl>
    </section>
  </body>
</html>`;

mkdirSync(path.dirname(output), { recursive: true });
writeFileSync(tmpHtml, html, "utf8");

try {
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      "--virtual-time-budget=1500",
      `--print-to-pdf=${output}`,
      pathToFileURL(tmpHtml).href,
    ],
    { stdio: "inherit" }
  );
  console.log(`Wrote ${path.relative(root, output)}`);
} finally {
  rmSync(tmpHtml, { force: true });
}
