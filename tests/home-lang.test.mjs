import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderApp, hash, setImageFormat } from '../assets/js/render.js';
import { localizedContent } from '../assets/js/content.i18n.js';
import { homePath, homeHref } from '../assets/js/blog-content.js';
import * as c from '../assets/js/content.js';

const BASE = c.site.url.replace(/\/+$/, '');
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const PAGES = { sr: 'index.html', en: 'en/index.html', ru: 'ru/index.html' };
const HTML_LANG = { sr: 'sr-Latn-ME', en: 'en', ru: 'ru' };
const meta = (html, re) => (re.exec(html)?.[1] ?? '').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

test('putanje početne: / , /en/ , /ru/ i linkovi sa bloga', () => {
  assert.deepEqual(['sr', 'en', 'ru'].map(homePath), ['/', '/en/', '/ru/']);
  assert.equal(homeHref('en', '#apartman-olive'), '/en/#apartman-olive');
  assert.equal(homeHref('sr'), '/');
});

test('početna na svakom jeziku: title, description, canonical, hreflang, og, JSON-LD', () => {
  const titles = new Set();
  for (const [lang, page] of Object.entries(PAGES)) {
    const html = read(page);
    const L = localizedContent(lang);
    assert.ok(html.includes(`<html lang="${HTML_LANG[lang]}"`), `${lang} lang`);
    assert.equal(meta(html, /<title>([^<]*)<\/title>/), L.site.title);
    assert.equal(meta(html, /<meta name="description" content="([^"]*)"/), L.site.description);
    assert.ok(html.includes(`<link rel="canonical" href="${BASE}${homePath(lang)}">`), `${lang} canonical`);
    for (const l of ['sr', 'en', 'ru']) assert.ok(html.includes(`hreflang="${HTML_LANG[l]}" href="${BASE}${homePath(l)}"`), `${lang} hreflang ${l}`);
    assert.ok(html.includes(`hreflang="x-default" href="${BASE}/"`));
    assert.ok(html.includes(`<meta property="og:url" content="${BASE}${homePath(lang)}">`));
    const ld = JSON.parse(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/.exec(html)[1]);
    assert.equal(ld.inLanguage, HTML_LANG[lang]);
    assert.equal(ld.url, `${BASE}${homePath(lang)}`);
    assert.equal(ld.description, L.site.description);
    titles.add(L.site.title);
  }
  assert.equal(titles.size, 3, 'svaki jezik ima svoj naslov');
});

test('početna: prerender je na svom jeziku i hash se poklapa sa klijentskim renderom', () => {
  for (const [lang, page] of Object.entries(PAGES)) {
    const html = read(page);
    setImageFormat(/<html[^>]*data-img="webp"/.test(html) ? 'webp' : null);
    const stored = /id="app" data-hash="([^"]+)"/.exec(html)[1];
    assert.equal(stored, hash(renderApp(lang)), `${lang}: hash prerendera`);
    assert.ok(html.includes(localizedContent(lang).hero.subtitle), `${lang}: podnaslov hero na svom jeziku`);
  }
  assert.ok(read('en/index.html').includes('Send an inquiry') || read('en/index.html').includes('Apartments'));
});

test('početna: sve putanje su od korijena (rade i na /en/ i /ru/)', () => {
  for (const page of Object.values(PAGES)) {
    const html = read(page);
    const noComments = html.replace(/<!--[\s\S]*?-->/g, '');
    assert.deepEqual(noComments.match(/(?<![\w/.\-])assets\//g) ?? [], [], `${page}: relativne putanje`);
    assert.ok(!/(src|href|srcset)="assets\//.test(html), `${page}: src/href`);
    assert.ok(!/href="politika-privatnosti\.html"/.test(html), `${page}: politika`);
  }
});

test('sitemap povezuje početne stranice alternativama; netlify preusmjerava stare ?lang= linkove', () => {
  const sm = read('sitemap.xml');
  for (const l of ['sr', 'en', 'ru']) {
    assert.ok(sm.includes(`<url><loc>${BASE}${homePath(l)}</loc>`), `sitemap ${l}`);
  }
  const block = sm.slice(sm.indexOf(`<loc>${BASE}/en/</loc>`), sm.indexOf('</url>', sm.indexOf(`<loc>${BASE}/en/</loc>`)));
  for (const l of ['sr-Latn-ME', 'en', 'ru', 'x-default']) assert.ok(block.includes(`hreflang="${l}"`), `alt ${l}`);
  const toml = read('netlify.toml');
  assert.match(toml, /to = "\/en\/"[\s\S]*?query = \{lang = "en"\}/);
  assert.match(toml, /to = "\/ru\/"[\s\S]*?query = \{lang = "ru"\}/);
});
