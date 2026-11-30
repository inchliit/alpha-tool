// Builds the standalone web app. index.html is written as a page body (the form a Claude
// artifact expects), so this wraps it in a full HTML document and writes site/index.html.
//
// `node build.mjs --redirect=https://alpha-tool.onrender.com` instead writes a page that
// forwards to that address, keeping the #alpha / #full hash. The old mangonel-lab service
// builds this way so links to the old address keep working.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

function write(doc) {
  mkdirSync(new URL('./site/', import.meta.url), { recursive: true });
  writeFileSync(new URL('./site/index.html', import.meta.url), doc);
  console.log(`site/index.html written (${Buffer.byteLength(doc)} bytes)`);
}

function redirectPage(to) {
  const host = to.replace(/^https:\/\//, '');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ALPHA Tool has moved</title>
<link rel="canonical" href="${to}/">
<script>location.replace(${JSON.stringify(to)} + '/' + location.search + location.hash);</script>
<noscript><meta http-equiv="refresh" content="0; url=${to}/"></noscript>
</head>
<body style="font-family:system-ui,sans-serif;margin:2rem;line-height:1.5">
<p>ALPHA Tool has moved to <a href="${to}/">${host}</a>.</p>
</body>
</html>
`;
}

function appPage() {
  const src = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const split = src.indexOf('<div class="wrap">');
  if (split < 0) throw new Error('index.html: could not find <div class="wrap"> to split head from body');

  const head = src.slice(0, split).replace(/<meta name="claude:viewport-fit-sides"[^>]*>\n?/, '');
  const body = src.slice(split);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
${head}</head>
<body>
${body}</body>
</html>
`;
}

const redirectArg = process.argv.find((a) => a.startsWith('--redirect='));
if (redirectArg) {
  const to = redirectArg.slice('--redirect='.length).replace(/\/+$/, '');
  if (!/^https:\/\/[a-z0-9.-]+$/i.test(to)) throw new Error(`--redirect needs a bare https origin, got "${to}"`);
  write(redirectPage(to));
} else {
  write(appPage());
}
