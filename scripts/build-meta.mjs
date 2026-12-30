// ============================================================
//  Build skripta: iz assets/js/content.js generiše
//   - SEO <head> (title, meta, canonical, Open Graph, JSON-LD) u index.html
//   - prerender sadržaja (#app) u index.html
//   - manifest.webmanifest, robots.txt, sitemap.xml
//  Idempotentna je: menja samo delove između build:* markera.
// ============================================================
import { readFile, writeFile } from 'node:fs/promises';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as c from '../assets/js/content.js';
import { renderApp, hash, esc, isPlaceholder, setImageFormat, toWebp } from '../assets/js/render.js';
import { blogLangs, blogIndexPath, postPath, homePath } from '../assets/js/blog-content.js';
import { localizedContent, translations } from '../assets/js/content.i18n.js';
import { allPosts as posts } from '../assets/js/guides-content.js';
import { renderBlogIndexPage, renderPostPage } from '../assets/js/blog-render.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = (p) => path.join(root, p);

// ---------- WebP: uz svaku JPG/PNG sliku pravi se .webp (manji fajlovi, brži sajt) ----------
// JPG/PNG ostaju glavni (izvorni) fajlovi; .webp se ne šalje u git, nego se pravi pri svakom buildu.
// Ako konverzija ne uspije (npr. nema sharp), sajt ostaje na JPG/PNG.
const KEEP = /(^|\/)(og|favicon(-\d+)?|apple-touch-icon|icon-\d+)\.(jpe?g|png)$/i; // dijeljenje linkova i ikone aplikacije ostaju kakvi jesu
const SKIP = new Set(['hero.jpeg']); // veliki izvorni fajl koji sajt ne koristi
async function makeWebp() {
  try {
    const { readdir } = await import('node:fs/promises');
    const sharp = (await import('sharp')).default;
    const dir = file('assets/img');
    const files = (await readdir(dir, { recursive: true }))
      .map((f) => path.join(dir, f))
      .filter((f) => /\.(jpe?g|png)$/i.test(f) && !KEEP.test(f) && !SKIP.has(path.basename(f)));
    await Promise.all(files.map((f) => sharp(f).webp({ quality: 76, alphaQuality: 90, effort: 5 }).toFile(f.replace(/\.(jpe?g|png)$/i, '.webp'))));
    console.log(`✓ WebP: ${files.length} slika`);
    return true;
  } catch (e) {
    console.warn(`⚠  WebP nije napravljen (${e.message}) – sajt koristi JPG/PNG.`);
    return false;
  }
}
const webpOk = await makeWebp();
setImageFormat(webpOk ? 'webp' : null);

const base = c.site.url.replace(/\/+$/, '');
const abs = (p) => `${base}/${p.replace(/^\/+/, '')}`;
if (isPlaceholder(base)) {
  console.warn('⚠  site.url u content.js je još placeholder – canonical, og:image i sitemap nisu pravi.');
}

// ---------- SEO <head> po jeziku: /, /en/, /ru/ ----------
const nonPlaceholder = (v) => (isPlaceholder(v) ? undefined : v);
const HTML_LANG = { sr: 'sr-Latn-ME', en: 'en', ru: 'ru' };
const OG_LOCALE = { sr: c.site.locale, en: 'en_GB', ru: 'ru_RU' };
const homeUrl = (lang) => `${base}${homePath(lang)}`;

function homeJsonLd(lang) {
  const L = localizedContent(lang);
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: c.site.brand,
    description: L.site.description,
    url: homeUrl(lang),
    inLanguage: HTML_LANG[lang],
    image: abs(c.site.ogImage),
    telephone: nonPlaceholder(c.contact.phone),
    checkinTime: c.config.checkIn,
    checkoutTime: c.config.checkOut,
    email: nonPlaceholder(c.contact.email),
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.contact.address,
      addressLocality: c.contact.city,
      addressCountry: c.contact.country,
    },
    geo: c.contact.lat && c.contact.lng ? { '@type': 'GeoCoordinates', latitude: c.contact.lat, longitude: c.contact.lng } : undefined,
    sameAs: nonPlaceholder(c.social.instagram) ? [c.social.instagram] : undefined,
    containsPlace: L.apartments.map((a) => ({
      '@type': 'Apartment',
      name: a.fullName ?? a.name,
      description: a.summary,
      floorSize: a.area ? { '@type': 'QuantitativeValue', value: parseFloat(a.area), unitCode: 'MTK' } : undefined,
    })),
  };
}

function homeHead(lang) {
  const L = localizedContent(lang);
  const ogDescription = translations[lang]?.site?.ogDescription ?? (lang === 'sr' ? c.site.ogDescription : L.site.description);
  const ld = JSON.stringify(homeJsonLd(lang), null, 2).replace(/</g, '\\u003c');
  const hreflangs = [
    ...blogLangs.map((l) => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${esc(homeUrl(l))}">`),
    `<link rel="alternate" hreflang="x-default" href="${esc(homeUrl('sr'))}">`,
  ].join('\n  ');
  return `<title>${esc(L.site.title)}</title>
  <meta name="description" content="${esc(L.site.description)}">
  <meta name="theme-color" content="${esc(c.site.themeColor)}">
  <link rel="canonical" href="${esc(homeUrl(lang))}">
  ${hreflangs}
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${esc(OG_LOCALE[lang])}">
  <meta property="og:site_name" content="${esc(c.site.brand)}">
  <meta property="og:title" content="${esc(L.site.title)}">
  <meta property="og:description" content="${esc(ogDescription)}">
  <meta property="og:url" content="${esc(homeUrl(lang))}">
  <meta property="og:image" content="${esc(abs(c.site.ogImage))}">
  <meta property="og:image:secure_url" content="${esc(abs(c.site.ogImage))}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(c.site.brand)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${esc(abs(c.site.ogImage))}">
  <link rel="preload" href="/${esc(toWebp(c.hero.mobileSrc))}" as="image" media="(max-width: 767px)" fetchpriority="high">
  <link rel="preload" href="/${esc(toWebp(c.hero.image.src))}" as="image" media="(min-width: 768px)" fetchpriority="high">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/img/favicon-32.png">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/img/favicon-48.png">
  <link rel="icon" type="image/png" sizes="64x64" href="/assets/img/favicon.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/img/favicon-96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.webmanifest">
  <script type="application/ld+json">
${ld}
  </script>`;
}

// ---------- index.html ----------
const replaceBlock = (html, name, inner) => {
  const re = new RegExp(`(<!-- build:${name} -->)[\\s\\S]*?(<!-- /build:${name} -->)`);
  if (!re.test(html)) throw new Error(`Marker build:${name} ne postoji u index.html`);
  return html.replace(re, (_, a, b) => `${a}\n${inner}\n  ${b}`);
};

// JS: jedan minifikovan fajl umjesto ~12 modula (manje zahtjeva i bajtova); Firebase se i dalje učitava lazy sa CDN-a
// Početna ne čita tekstove članaka (samo naslove, opise i slike za 3 kartice), pa se `body` izbacuje iz paketa.
const stripBlogBodies = {
  name: 'strip-blog-bodies',
  setup(build) {
    build.onLoad({ filter: /blog-content\.js$/ }, async (args) => {
      const src = await readFile(args.path, 'utf8');
      const out = src.replace(/\n {6}body: \[\n[\s\S]*?\n {6}\],/g, '\n      body: [],');
      if (/\n {8}\['(p|h2|h3|ul)'/.test(out)) throw new Error('strip-blog-bodies: tijelo članka nije uklonjeno');
      return { contents: out, loader: 'js' };
    });
  },
};
await (await import('esbuild')).build({
  plugins: [stripBlogBodies],
  entryPoints: [file('assets/js/main.js')],
  outfile: file('assets/js/app.min.js'),
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2020',
  legalComments: 'none',
  charset: 'utf8',
  logLevel: 'warning',
});

// CSS: ugrađen u <head> (bez render-blocking zahtjeva); putanje fontova su relativne na stranicu
const css = (await readFile(file('assets/css/style.css'), 'utf8')).replaceAll('../fonts/', '/assets/fonts/').replace(/\/\*[\s\S]*?\*\//g, '');

// Početna se pravi za svaki jezik iz istog šablona (index.html sa build:* markerima):
// / (crnogorski, piše se u index.html), /en/index.html i /ru/index.html.
const template = await readFile(file('index.html'), 'utf8');
for (const lang of blogLangs) {
  const app = renderApp(lang);
  let html = template.replace(/<html[^>]*>/, `<html lang="${HTML_LANG[lang]}"${webpOk ? ' data-img="webp"' : ''}>`);
  html = replaceBlock(html, 'head', `  ${homeHead(lang)}`);
  html = replaceBlock(html, 'css', `  <style>${css}</style>`);
  html = replaceBlock(html, 'app', `  <div id="app" data-hash="${hash(app)}">${app}  </div>`);
  const out = lang === 'sr' ? file('index.html') : file(`${homePath(lang).slice(1)}index.html`);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html);
}

// ---------- manifest ----------
const manifest = {
  name: c.site.title,
  short_name: c.site.brand,
  start_url: './',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: c.site.themeColor,
  icons: [
    { src: '/assets/img/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
};
await writeFile(file('manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');

// ---------- robots + sitemap ----------
await writeFile(file('robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${base}/sitemap.xml\n`);
// ---------- blog: spisak i članci na sva tri jezika ----------
const HREFLANG = { sr: 'sr-Latn-ME', en: 'en', ru: 'ru' };
const writePage = async (urlPath, html) => {
  const out = file(urlPath.endsWith('/') ? `${urlPath.slice(1)}index.html` : urlPath.slice(1));
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html);
};
for (const lang of blogLangs) {
  await writePage(blogIndexPath(lang), renderBlogIndexPage(lang, base));
  for (const post of posts) await writePage(postPath(post, lang), renderPostPage(post, lang, base));
}

const alt = (pathFor) =>
  [...blogLangs.map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${esc(base + pathFor(l))}"/>`), `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(base + pathFor('sr'))}"/>`].join('\n');
const entries = [
  ...blogLangs.map((l) => `  <url><loc>${esc(homeUrl(l))}</loc>\n${alt((x) => homePath(x))}\n  </url>`),
  `  <url><loc>${esc(`${base}/${c.footer.privacyHref}`)}</loc></url>`,
  ...blogLangs.map((l) => `  <url><loc>${esc(base + blogIndexPath(l))}</loc>\n${alt(blogIndexPath)}\n  </url>`),
  ...posts.flatMap((post) =>
    blogLangs.map((l) => `  <url><loc>${esc(base + postPath(post, l))}</loc><lastmod>${post.modified ?? post.date}</lastmod>\n${alt((x) => postPath(post, x))}\n  </url>`)
  ),
];
await writeFile(
  file('sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`
);

console.log(`✓ meta, prerender, manifest, robots.txt, sitemap.xml i blog (${posts.length * blogLangs.length + blogLangs.length} stranica) generisani`);
