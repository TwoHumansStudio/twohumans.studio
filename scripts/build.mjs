import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const read = file => readFile(file, 'utf8');
const [html, css, js, config] = await Promise.all(
  ['index.html', 'styles.css', 'app.js', 'vercel.json'].map(read)
);
const revision = process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], {encoding:'utf8'}).trim();
assert.match(revision, /^[a-f0-9]{40}$/);
assert(!/<(?:script|img|source|video)\b[^>]*?src="(?:https?:)?\/\//i.test(html));
assert(!/fonts\.(googleapis|gstatic)\.com|@import\b/.test(html + css));
assert.match(html, /<video\s[^>]*preload="none"/);
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
  assert(html.includes('id="' + id + '"'), 'Missing anchor ' + id);
}
for (const [, key] of html.matchAll(/data-(?:i18n|alt|label)="([^"]+)"/g)) {
  assert.equal(js.split('"' + key + '":').length, 3, 'Missing translation for ' + key);
}
for (const link of ['https://ballistic.linsama.com/', 'https://www.taptap.cn/app/1204829',
  'https://www.crazygames.com/game/ballistic-gp']) {
  assert(html.includes('href="' + link + '"'), 'Missing game link ' + link);
}

// Inline the small stylesheet and script so neither costs a round trip.
let page = html
  .replace('<link rel="stylesheet" href="styles.css">', () => '<style>\n' + css + '</style>')
  .replace('<script src="app.js" defer></script>', () => '<script>\n' + js + '</script>')
  .replace('</head>', '  <meta name="revision" content="' + revision + '">\n</head>');
assert(page.includes(js) && page.includes(css));
const out = '.vercel/output';
await rm(out, {recursive:true, force:true});
await mkdir(out + '/static/assets/images', {recursive:true});
await mkdir(out + '/static/assets/media', {recursive:true});

// Publish only referenced assets. Content hashes make the one-year cache safe.
const files = new Set(page.match(/assets\/(?:images|media)\/[\w-]+\.(?:webp|png|jpg|mp4)/g));
for (const file of files) {
  const data = await readFile(file);
  assert(data.length > 0, 'Empty file ' + file);
  const hash = createHash('sha256').update(data).digest('hex').slice(0, 12);
  const versioned = file.replace(/(\.\w+)$/, '.' + hash + '$1');
  await writeFile(out + '/static/' + versioned, data);
  page = page.replaceAll(file, versioned);
}
const routes = JSON.parse(config).headers.map(({source,headers}) => ({
  src: '^' + source + '$',
  headers: Object.fromEntries(headers.map(({key,value}) => [key,value])),
  continue: true
}));
await writeFile(out + '/config.json', JSON.stringify({version:3, routes}, null, 2));
await writeFile(out + '/static/index.html', page);
console.log('Checked and built', revision, 'with', files.size, 'media files.');
