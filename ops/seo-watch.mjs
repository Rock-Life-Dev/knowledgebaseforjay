// seo-watch: daily check that every live site can be crawled and indexed, and that blogs keep publishing.
// Reads each sitemap live, fetches every URL, and flags: non-200, noindex, canonical pointing elsewhere,
// robots.txt or sitemap blocked (for example a Cloudflare challenge), and blogs with no new post in N days.
// Writes a Markdown report to stdout and to seo-watch-report.md. Exit code 1 means something needs fixing.
// No dependencies. Node 20+.
import { writeFileSync } from 'node:fs';

const SITES = [
  { host: 'tradesmadeeasy.com', blog: /\/blog\/.+/, maxBlogAgeDays: 7 },
  { host: 'defusely.com', blog: /\/blog\/.+/, maxBlogAgeDays: 30 },
  { host: 'startfromdone.com', blog: /\/(blog|answers)\/.+/, maxBlogAgeDays: 30 },
  { host: 'reversejournal.com', blog: null },
  { host: 'jayrockliffe.com', blog: /\/insights\/.+/, maxBlogAgeDays: 30 },
  { host: 'backtoyouthebook.com', blog: null },
  { host: 'tradessuperpowers.com', blog: null },
];
const UA = 'Mozilla/5.0 (compatible; RockLifeSeoWatch/1.0)';
const CONCURRENCY = 6;

async function get(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'manual', signal: AbortSignal.timeout(20000) });
    const body = res.status === 200 ? await res.text() : '';
    return { status: res.status, location: res.headers.get('location') || '', mitigated: res.headers.get('cf-mitigated') || '', body };
  } catch (e) {
    return { status: 0, error: String(e?.message || e).slice(0, 100), body: '' };
  }
}

function locs(xml) {
  const out = [];
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = (m[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/) || [])[1];
    const lastmod = (m[1].match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/) || [])[1];
    if (loc) out.push({ loc, lastmod });
  }
  return out;
}

async function pool(items, fn) {
  const results = []; let i = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => { while (i < items.length) { const k = i++; results[k] = await fn(items[k]); } }));
  return results;
}

const report = []; let problems = 0;
const flag = (s) => { problems++; report.push(`- ${s}`); };

for (const site of SITES) {
  report.push(`\n## ${site.host}`);
  const robots = await get(`https://${site.host}/robots.txt`);
  if (robots.status !== 200) flag(`robots.txt returned ${robots.status}${robots.mitigated ? ` (Cloudflare ${robots.mitigated})` : ''}`);
  else if (/Disallow:\s*\/\s*$/m.test(robots.body.split(/User-agent:\s*Googlebot/i)[0] || '')) flag('robots.txt disallows the whole site');
  let entries = [];
  const sm = await get(`https://${site.host}/sitemap.xml`);
  if (sm.status !== 200) { flag(`sitemap.xml returned ${sm.status}${sm.mitigated ? ` (Cloudflare ${sm.mitigated})` : ''}`); continue; }
  if (/<sitemapindex/.test(sm.body)) {
    for (const s of locs(sm.body.replace(/sitemap>/g, 'url>'))) { const sub = await get(s.loc); entries.push(...locs(sub.body)); }
  } else entries = locs(sm.body);
  if (!entries.length) { flag('sitemap has no URLs'); continue; }
  const checks = await pool(entries, async (e) => {
    const r = await get(e.loc);
    const issues = [];
    if (r.status !== 200) issues.push(`HTTP ${r.status}${r.location ? ` to ${r.location}` : ''}${r.mitigated ? ` (Cloudflare ${r.mitigated})` : ''}${r.error ? ` ${r.error}` : ''}`);
    else {
      if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(r.body)) issues.push('noindex');
      const can = (r.body.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || r.body.match(/<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i) || [])[1];
      if (!can) issues.push('no canonical');
      else if (can !== e.loc) issues.push(`canonical is ${can}`);
    }
    return { ...e, issues };
  });
  const bad = checks.filter(c => c.issues.length);
  report.push(`- ${entries.length} URLs in sitemap, ${entries.length - bad.length} clean`);
  for (const b of bad.slice(0, 25)) flag(`${b.loc}: ${b.issues.join(', ')}`);
  if (bad.length > 25) flag(`and ${bad.length - 25} more`);
  if (site.blog) {
    const posts = entries.filter(e => site.blog.test(new URL(e.loc).pathname) && e.lastmod).map(e => e.lastmod.slice(0, 10)).sort();
    const newest = posts.at(-1);
    const age = newest ? Math.floor((Date.now() - Date.parse(newest)) / 864e5) : null;
    if (!newest) flag('no dated blog posts in the sitemap');
    else if (age > site.maxBlogAgeDays) flag(`newest blog post is ${age} days old (${newest}); target is a new post at least every ${site.maxBlogAgeDays} days`);
    else report.push(`- newest blog post ${newest} (${age} days ago), ${posts.length} posts`);
  }
}

const head = `# SEO watch, ${new Date().toISOString().slice(0, 10)}\n\n${problems ? `${problems} item(s) need attention.` : 'All clear: every sitemap URL is live, indexable and self-canonical, and blogs are on cadence.'}\n`;
const md = head + report.join('\n') + '\n';
writeFileSync('seo-watch-report.md', md);
console.log(md);
process.exit(problems ? 1 : 0);
