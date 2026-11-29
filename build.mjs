// Builds the standalone web app. index.html is written as a page body (the form a Claude
// artifact expects), so this wraps it in a full HTML document and writes site/index.html.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const src = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const split = src.indexOf('<div class="wrap">');
if (split < 0) throw new Error('index.html: could not find <div class="wrap"> to split head from body');

const head = src.slice(0, split).replace(/<meta name="claude:viewport-fit-sides"[^>]*>\n?/, '');
const body = src.slice(split);

const doc = `<!doctype html>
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

mkdirSync(new URL('./site/', import.meta.url), { recursive: true });
writeFileSync(new URL('./site/index.html', import.meta.url), doc);
console.log(`site/index.html written (${Buffer.byteLength(doc)} bytes)`);
