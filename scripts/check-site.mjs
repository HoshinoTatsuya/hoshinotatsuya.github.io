// Checks the built site in dist/ before it is deployed:
// - every HTML page has exactly one canonical link on https://hoshinotatsuya.github.io (copies on other
//   platforms point here, so a missing or wrong canonical gives the search credit away);
// - no client-side JavaScript at all (Astro bundles even an external <script src> into a local file, so a tag
//   check alone would miss it), no external iframes or images, no external url() in CSS (the footer promises
//   "no analytics, no trackers");
// - rss.xml and the sitemap exist;
// - the sample did not degenerate: at least the home page was checked.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = 'https://hoshinotatsuya.github.io';
const dist = new URL('../dist/', import.meta.url).pathname;

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const files = walk(dist);
const pages = files.filter((file) => file.endsWith('.html'));
const problems = [];

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const name = relative(dist, page);
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((match) => match[1]);
  if (canonicals.length !== 1 || !canonicals[0].startsWith(`${SITE}/`)) {
    problems.push(`${name}: expected one canonical link on ${SITE}, found ${JSON.stringify(canonicals)}`);
  }
  for (const match of html.matchAll(/<(script|iframe|img)\b[^>]*\bsrc="([^"]+)"/g)) {
    if (/^(https?:)?\/\//.test(match[2]) && !match[2].startsWith(SITE)) {
      problems.push(`${name}: external ${match[1]} ${match[2]}`);
    }
  }
}

for (const file of files) {
  const name = relative(dist, file);
  if (/\.m?js$/.test(name)) {
    problems.push(`${name}: client-side JavaScript (the site is static by design)`);
  }
  // Astro inlines small stylesheets into the page, so url() is looked for in HTML as well as CSS.
  if (name.endsWith('.css') || name.endsWith('.html')) {
    for (const match of readFileSync(file, 'utf8').matchAll(/url\(\s*['"]?((?:https?:)?\/\/[^)'"]+)/g)) {
      problems.push(`${name}: external url(${match[1]})`);
    }
  }
}

for (const required of ['index.html', 'rss.xml', 'sitemap-index.xml']) {
  if (!files.some((file) => relative(dist, file) === required)) {
    problems.push(`missing ${required}`);
  }
}

if (pages.length === 0) {
  problems.push('no HTML pages were built');
}

if (problems.length > 0) {
  console.error(`site check FAILED:\n  ${problems.join('\n  ')}`);
  process.exitCode = 1;
} else {
  console.log(`site check: ${pages.length} pages, ${files.length} files: canonical links, no client JavaScript, no third-party resources`);
}
