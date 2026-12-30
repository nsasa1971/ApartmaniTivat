import test from 'node:test';
import assert from 'node:assert/strict';
import { blog, blogLangs, postPath, blogIndexPath } from '../assets/js/blog-content.js';
import { allPosts as posts } from '../assets/js/guides-content.js';
import { renderPostPage, renderBlogIndexPage } from '../assets/js/blog-render.js';

const BASE = 'https://example.test';

test('svaki članak ima sva tri jezika sa kompletnim poljima', () => {
  for (const p of posts) {
    for (const l of blogLangs) {
      const x = p[l];
      for (const k of ['slug', 'title', 'description', 'excerpt', 'imageAlt']) assert.ok(String(x[k]).trim(), `${p.id}/${l}/${k}`);
      assert.match(x.slug, /^[a-z0-9-]+$/, `slug ${p.id}/${l}`);
      assert.ok(x.description.length <= 170, `opis predug ${p.id}/${l} (${x.description.length})`);
      assert.ok(x.body.length >= 5, `kratak članak ${p.id}/${l}`);
    }
    // isti raspored blokova u svim jezicima (isti broj naslova i lista)
    const shape = (l) => p[l].body.map(([t]) => t).join(',');
    assert.equal(shape('en'), shape('sr'), `${p.id} en`);
    assert.equal(shape('ru'), shape('sr'), `${p.id} ru`);
  }
});

test('putanje su jedinstvene', () => {
  const all = [...blogLangs.map((l) => blogIndexPath(l)), ...posts.flatMap((p) => blogLangs.map((l) => postPath(p, l)))];
  assert.equal(new Set(all).size, all.length);
  assert.equal(postPath(posts[0], 'en'), `/en/blog/${posts[0].en.slug}.html`);
});

test('stranice imaju canonical, hreflang, članak i spisak', () => {
  for (const l of blogLangs) {
    const idx = renderBlogIndexPage(l, BASE);
    assert.ok(idx.includes(`<h1`) && idx.includes(blog.title[l]));
    for (const p of posts) {
      const html = renderPostPage(p, l, BASE);
      assert.ok(html.includes(`rel="canonical" href="${BASE}${postPath(p, l)}"`), `canonical ${p.id}/${l}`);
      for (const x of blogLangs) assert.ok(html.includes(`href="${BASE}${postPath(p, x)}"`), `hreflang ${x}`);
      assert.ok(html.includes('"@type": "Article"'));
      assert.ok(html.includes(`<h1`) && html.includes(p[l].title.replace(/&/g, '&amp;')));
    }
  }
});

// ---------- SEO članci (Search Console: šta videti u Tivtu, tivat beaches, budva tivat) ----------
import { readFileSync } from 'node:fs';
import { seo } from '../assets/js/blog-seo.js';

const SEO_IDS = Object.keys(seo);
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'");
const meta = (html, re) => decode(re.exec(html)?.[1] ?? '');

test('SEO članci: naslov ≤ 60, opis ≤ 155, H1, 3–4 FAQ pitanja u sva tri jezika', () => {
  assert.deepEqual(SEO_IDS.sort(), ['plaze-lustica', 'vodic-budva', 'vodic-tivat']);
  for (const id of SEO_IDS) {
    const p = posts.find((x) => x.id === id);
    assert.ok(p.modified && p.related?.length === 3, `${id} modified/related`);
    for (const l of blogLangs) {
      const x = p[l];
      assert.ok(x.seoTitle.length <= 60, `${id}/${l} naslov ${x.seoTitle.length}`);
      assert.ok(x.description.length <= 155, `${id}/${l} opis ${x.description.length}`);
      assert.ok(x.h1.trim());
      assert.ok(x.faq.length >= 3 && x.faq.length <= 4, `${id}/${l} faq`);
      for (const f of x.faq) assert.ok(f.q.trim().endsWith('?') && f.a.trim().length > 40, `${id}/${l} faq tekst`);
    }
    // naslov i opis su na svakom jeziku svoji (nema kopije srpskog u en/ru)
    assert.equal(new Set(blogLangs.map((l) => p[l].seoTitle)).size, 3);
    assert.equal(new Set(blogLangs.map((l) => p[l].description)).size, 3);
  }
});

test('SEO članci: <title>, H1, FAQPage JSON-LD, hreflang, canonical i blok "Smještaj u Tivtu"', () => {
  for (const id of SEO_IDS) {
    const p = posts.find((x) => x.id === id);
    for (const l of blogLangs) {
      const html = renderPostPage(p, l, BASE);
      const title = meta(html, /<title>([^<]*)<\/title>/);
      assert.ok(title.startsWith(p[l].seoTitle) && title.length <= 60, `${id}/${l} title: ${title}`);
      assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `${id}/${l} jedan H1`);
      assert.equal(meta(html, /<h1[^>]*>([^<]*)<\/h1>/), p[l].h1);
      assert.equal(meta(html, /<meta name="description" content="([^"]*)"/), p[l].description);
      assert.ok(html.includes(`<html lang="${{ sr: 'sr-Latn-ME', en: 'en', ru: 'ru' }[l]}"`));
      assert.ok(html.includes(`rel="canonical" href="${BASE}${postPath(p, l)}"`));
      for (const x of blogLangs) assert.ok(html.includes(`hreflang="${{ sr: 'sr-Latn-ME', en: 'en', ru: 'ru' }[x]}" href="${BASE}${postPath(p, x)}"`), `${id}/${l} hreflang ${x}`);
      assert.ok(html.includes('hreflang="x-default"'));
      // FAQPage JSON-LD i vidljiv FAQ imaju ista pitanja
      const ld = JSON.parse(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/.exec(html)[1]);
      const faq = ld.find((n) => n['@type'] === 'FAQPage');
      assert.equal(faq.mainEntity.length, p[l].faq.length);
      for (const f of p[l].faq) assert.ok(html.includes(`<dt class="font-bold">${f.q.replace(/&/g, '&amp;')}</dt>`), `${id}/${l} vidljivo pitanje`);
      assert.equal(ld.find((n) => n['@type'] === 'Article').dateModified, p.modified);
      // blok Smještaj: tri apartmana + srodni članci (3 kartice)
      for (const apt of ['olive', 'lavanda', 'lemoni']) assert.ok(html.includes(`#apartman-${apt}"`), `${id}/${l} link ${apt}`);
      assert.equal((html.match(/<article class="group flex flex-col">/g) ?? []).length, 3, `${id}/${l} srodni članci`);
      for (const rid of p.related) assert.ok(html.includes(`href="${postPath(posts.find((x) => x.id === rid), l)}"`), `${id}/${l} srodni ${rid}`);
    }
  }
});

test('sidra apartmana iz bloka "Smještaj" postoje na početnoj stranici', () => {
  const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const apt of ['olive', 'lavanda', 'lemoni']) assert.ok(home.includes(`id="apartman-${apt}"`), apt);
});

// ---------- istaknuti članci: prvi na /blog/ i u sekciji "Savjeti" na početnoj ----------
import { featuredIds, H1, guideCards } from '../assets/js/blog-featured.js';

test('istaknuti članci: prvi na spisku bloga, sa H1 kao naslovom kartice', () => {
  assert.deepEqual([...featuredIds].sort(), [...SEO_IDS].sort());
  for (const l of blogLangs) {
    const html = renderBlogIndexPage(l, BASE);
    const hrefs = [...html.matchAll(/<h2[^>]*><a href="([^"]*)"/g)].map((m) => m[1]);
    assert.equal(hrefs.length, posts.length);
    featuredIds.forEach((id, i) => assert.equal(hrefs[i], postPath(posts.find((x) => x.id === id), l), `${l} pozicija ${i + 1}`));
    for (const id of featuredIds) assert.ok(html.includes(`>${H1[id][l].replace(/&/g, '&amp;')}</a></h2>`), `${l} ${id} naslov kartice`);
  }
});

test('istaknuti članci: podaci za kartice na početnoj odgovaraju člancima i stoje u index.html', () => {
  for (const id of Object.keys(guideCards)) {
    const p = posts.find((x) => x.id === id);
    assert.deepEqual(guideCards[id].image, p.image, `${id} slika`);
    for (const l of blogLangs) {
      assert.equal(guideCards[id][l].slug, p[l].slug, `${id}/${l} slug`);
      assert.equal(guideCards[id][l].excerpt, p[l].excerpt, `${id}/${l} excerpt`);
      assert.equal(guideCards[id][l].imageAlt, p[l].imageAlt, `${id}/${l} imageAlt`);
    }
  }
  for (const id of featuredIds) for (const l of blogLangs) assert.equal(posts.find((x) => x.id === id)[l].h1, H1[id][l]);
  const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const id of featuredIds) assert.ok(home.includes(`href="${postPath(posts.find((x) => x.id === id), 'sr')}"`), `početna: ${id}`);
});
