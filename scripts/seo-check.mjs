import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import https from 'node:https';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const base = process.env.SEO_TEST_URL || 'http://localhost:3107';
const markets = [
  { host: 'weblery.com', language: 'en-UG' },
  { host: 'us.weblery.com', language: 'en-US' },
  { host: 'ae.weblery.com', language: 'en-AE' },
];
const paths = ['/', '/about', '/services', '/services/website-design', '/services/whatsapp-automation', '/our-work', '/contact', '/privacy', '/terms', '/our-work/fort-haven', '/our-work/flex-impressions', '/our-work/hg-garage', '/our-work/nirvan-restaurant', '/our-work/blushe', '/our-work/mjkprints'];
const htmlTag = (html, name, value) => [...html.matchAll(/<meta\s+[^>]*>/g)].map(match => match[0]).find(tag => tag.includes(`${name}="${value}"`));
const schemaObjects = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
async function read(path, market = markets[0], headers = {}) {
  // Node 22 fetch ignores custom Host headers; use HTTP directly to exercise real hosts.
  return new Promise((resolve, reject) => {
    const target = new URL(`${base}${path}`);
    const transport = target.protocol === 'https:' ? https : http;
    const req = transport.get(target, { headers: { host: market.host, 'x-forwarded-proto': 'https', 'user-agent': 'Googlebot', ...headers } }, res => {
      let html = '';
      res.setEncoding('utf8');
      res.on('data', chunk => { html += chunk; });
      res.on('end', () => resolve({ html, response: { status: res.statusCode, headers: new Headers(res.headers) } }));
    });
    req.on('error', reject);
  });
}

for (const market of markets) {
  test(`${market.host}: indexable pages have distinct metadata, canonical URLs and valid JSON-LD`, async () => {
    const titles = new Set();
    const descriptions = new Set();
    for (const path of paths) {
      const { response, html } = await read(path, market);
      assert.equal(response.status, 200, path);
      assert.ok(html.includes(`<html lang="${market.language}"`), path);
      const canonical = `https://${market.host}${path === '/' ? '' : path}`;
      assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`), `canonical: ${path}`);
      assert.ok(html.includes('hrefLang="x-default"') || html.includes('hreflang="x-default"'), `hreflang: ${path}`);
      assert.ok(!htmlTag(html, 'name', 'robots')?.includes('noindex'), path);
      const title = html.match(/<title>(.*?)<\/title>/)?.[1];
      assert.ok(title && !titles.has(title), `unique title: ${path}`); titles.add(title);
      const description = htmlTag(html, 'name', 'description');
      assert.ok(description && !descriptions.has(description), `unique description: ${path}`); descriptions.add(description);
      assert.ok(htmlTag(html, 'property', 'og:image'), `social image: ${path}`);
      assert.ok(schemaObjects(html).length, `structured data: ${path}`);
      assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `one main heading: ${path}`);
    }
  });
  test(`${market.host}: sitemap and robots expose canonical public pages only`, async () => {
    const { html: sitemap, response } = await read('/sitemap.xml', market);
    assert.equal(response.status, 200);
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    assert.equal(locations.length, paths.length);
    assert.deepEqual(new Set(locations), new Set(paths.map(path => `https://${market.host}${path === '/' ? '' : path}`)));
    assert.ok(!/onboarding|visual-lab|harding-and-co|hope-foundation/.test(sitemap));
    const { html: robots } = await read('/robots.txt', market);
    assert.ok(robots.includes(`Sitemap: https://${market.host}/sitemap.xml`));
    assert.ok(robots.includes('Allow: /'));
    assert.ok(!robots.includes('Disallow: /_next'));
  });
}

test('FAQs and correct region content are available in the initial HTML', async () => {
  for (const market of markets) {
    const { html } = await read('/', market, { 'user-agent': 'OAI-SearchBot' });
    assert.match(html, /<details/);
    assert.doesNotMatch(html, /Choose your region|social media marketing|3D modelling/i);
    assert.ok(html.includes('https://wa.me/' + (market.language === 'en-US' ? '16502507193' : '256746642075')));
    assert.ok(html.includes(({ 'en-UG': 'room for two', 'en-US': 'oil change', 'en-AE': 'reserve a table' })[market.language]));
    assert.match(html, /SEO, AEO and GEO/);
    assert.match(html, /WhatsApp automation/);
    const faq = schemaObjects(html).find(item => item['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, 5);
    for (const item of faq.mainEntity) assert.ok(html.includes(item.acceptedAnswer.text.replace(/'/g, '&#x27;')) || html.includes(item.acceptedAnswer.text));
  }
  for (const slug of ['website-design', 'whatsapp-automation']) {
    const { html } = await read(`/services/${slug}`);
    const schemas = schemaObjects(html);
    assert.equal(schemas.find(item => item['@type'] === 'FAQPage').mainEntity.length, 3);
    assert.ok(schemas.some(item => item['@type'] === 'Service'));
  }
});

test('unknown and unpublished projects return HTTP 404', async () => {
  for (const path of ['/our-work/does-not-exist', '/our-work/harding-and-co', '/does-not-exist']) {
    const { response, html } = await read(path);
    assert.equal(response.status, 404, path);
    assert.ok(html.includes('noindex'), path);
  }
});

test('internal tools are noindex, but remain crawlable so robots can see the directive', async () => {
  for (const path of ['/visual-lab']) {
    const { response, html } = await read(path);
    assert.equal(response.status, 200, path);
    assert.ok(htmlTag(html, 'name', 'robots')?.includes('noindex'), path);
    assert.ok(!/<link rel="alternate"[^>]+hrefLang=/i.test(html), path);
  }
});

test('legacy URLs redirect, geo headers do not force a different region, and preview queries canonicalize', async () => {
  const { response: old } = await read('/work/fort-haven');
  assert.equal(old.status, 308);
  assert.equal(new URL(old.headers.get('location'), base).pathname, '/our-work/fort-haven');
  const { response: geo } = await read('/', markets[0], { 'x-vercel-ip-country': 'US', 'cf-ipcountry': 'AE' });
  assert.equal(geo.status, 200);
  const { response: www } = await read('/about?utm_source=test', { host: 'www.weblery.com' });
  assert.equal(www.status, 308);
  assert.equal(www.headers.get('location'), 'https://weblery.com/about?utm_source=test');
  for (const [path, destination] of [
    ['/pricing', '/contact'], ['/onboarding', '/contact'], ['/onboarding/confirmation', '/contact'],
    ['/services/3d-modelling', '/services'], ['/services/social-media-marketing', '/services'],
    ['/services/ai-integration', '/services/whatsapp-automation'],
  ]) {
    for (const market of markets) {
      const { response } = await read(path, market);
      assert.equal(response.status, 308, path);
      assert.equal(new URL(response.headers.get('location'), base).pathname, destination);
    }
  }
  const { html } = await read('/contact?interest=website&utm_source=test');
  assert.ok(html.includes('<link rel="canonical" href="https://weblery.com/contact"'));
  const { html: spoof } = await read('/about', markets[0], { 'x-weblery-market': 'ae' });
  assert.ok(spoof.includes('<link rel="canonical" href="https://weblery.com/about"'));
});


test('rendered internal links resolve and local image sources exist', async () => {
  const links = new Set();
  const images = new Set();
  for (const path of paths) {
    const { html } = await read(path);
    for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"#]*)"/g)) links.add(href.replaceAll('&amp;', '&').split('#')[0]);
    for (const [, src] of html.matchAll(/<img\b[^>]*src="(\/[^"]+)"/g)) {
      const url = new URL(src.replaceAll('&amp;', '&'), base);
      const source = url.pathname === '/_next/image' ? url.searchParams.get('url') : url.pathname;
      if (source?.startsWith('/') && !source.startsWith('/_next/')) images.add(decodeURIComponent(source));
    }
  }
  for (const href of links) {
    const { response } = await read(href);
    assert.ok(response.status < 400, `${href}: ${response.status}`);
  }
  for (const image of images) assert.ok(existsSync(resolve('public', `.${image}`)), `missing local image: ${image}`);
});

test('the animated service examples and published case studies have readable server content', async () => {
  for (const [i, market] of markets.entries()) {
    const { html } = await read('/', market);
    const content = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    assert.match(content, /WhatsApp example/);
    assert.ok(content.includes(['Weekend stays in Kampala', 'Oil change near me', 'Terrace restaurant Dubai'][i]));
    assert.match(content, /Selected work/);
    assert.doesNotMatch(content, /style="[^"]*opacity:0[;"]/);
  }
  const { html } = await read('/our-work');
  const slugs = new Set([...html.matchAll(/<a\b[^>]*href="(\/our-work\/[^"]+)"/g)].map(match => match[1]));
  assert.deepEqual(slugs, new Set(paths.filter(path => path.startsWith('/our-work/'))));
});
