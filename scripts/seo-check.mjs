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
const paths = ['/', '/about', '/faq', '/services', '/services/website-design', '/services/whatsapp-automation', '/our-work', '/contact', '/privacy', '/terms', '/our-work/fort-haven', '/our-work/flex-impressions', '/our-work/hg-garage', '/our-work/nirvan-restaurant', '/our-work/blushe', '/our-work/mjkprints'];
const htmlTag = (html, name, value) => [...html.matchAll(/<meta\s+[^>]*>/g)].map(match => match[0]).find(tag => tag.includes(`${name}="${value}"`));
const schemaObjects = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
  const schema = JSON.parse(match[1]);
  assert.equal(schema['@context'], 'https://schema.org');
  return schema['@graph'] ?? [schema];
});
const plainText = html => html.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
const mainHtml = html => (html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
const canonicalUrl = (host, path) => 'https://' + host + (path === '/' ? '' : path);
function checkAlternates(markup, path) {
  const links = [...markup.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)];
  assert.equal(links.length, markets.length + 1, 'regional links for ' + path);
  const actual = Object.fromEntries(links.map(([, lang, url]) => [lang, url]));
  for (const { language, host } of markets) assert.equal(actual[language], canonicalUrl(host, path));
  assert.equal(actual['x-default'], canonicalUrl(markets[0].host, path));
}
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
      const canonical = canonicalUrl(market.host, path);
      const head = html.split('</head>')[0];
      assert.deepEqual([...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(match => match[1]), [canonical]);
      checkAlternates(head, path);
      assert.ok(!htmlTag(html, 'name', 'robots')?.includes('noindex'), path);
      const title = html.match(/<title>(.*?)<\/title>/)?.[1];
      assert.ok(title && !titles.has(title), `unique title: ${path}`); titles.add(title);
      const description = htmlTag(html, 'name', 'description');
      assert.ok(description && !descriptions.has(description), `unique description: ${path}`); descriptions.add(description);
      const image = htmlTag(head, 'property', 'og:image')?.match(/content="([^"]+)"/)?.[1];
      assert.equal(new URL(image).host, market.host);
      assert.ok(existsSync('public' + new URL(image).pathname), image);
      assert.ok(htmlTag(head, 'property', 'og:image:alt') && htmlTag(head, 'name', 'twitter:image:alt'), path);
      const graph = schemaObjects(html);
      const page = graph.find(item => item['@id'] === canonical + '#webpage');
      assert.equal(page?.url, canonical);
      assert.equal(page.inLanguage, market.language);
      assert.equal(page.isPartOf['@id'], graph.find(item => item['@type'] === 'WebSite')['@id']);
      const org = graph.find(item => item['@type'] === 'Organization');
      assert.equal(page.publisher['@id'], org['@id']);
      const local = org.contactPoint.find(contact => contact.url === 'https://' + market.host + '/contact');
      assert.ok(html.includes('href="tel:' + local.telephone + '"'), path);
      assert.equal(plainText(title), page.name + ' | Weblery');
      if (path !== '/') {
        const trail = graph.find(item => item['@id'] === page.breadcrumb['@id']);
        assert.equal(trail.itemListElement.at(-1).item, canonical);
      }
      if (path.startsWith('/services/') || path.startsWith('/our-work/')) {
        const entity = graph.find(item => item['@id'] === page.mainEntity['@id']);
        assert.equal(entity.url, canonical);
        assert.equal(entity.mainEntityOfPage['@id'], page['@id']);
        assert.equal((entity.provider ?? entity.creator)['@id'], org['@id']);
        assert.ok(plainText(mainHtml(html)).includes(entity.description), path);
        if (entity['@type'] === 'Service') assert.equal(entity.areaServed.name, local.areaServed.name);
      }
      if (page['@type'] === 'CollectionPage') {
        const list = page.mainEntity.itemListElement.map(entry => entry.item);
        const visible = [...mainHtml(html).matchAll(/<a\b[^>]*href="(\/(?:services|our-work)\/[^"]+)"/g)];
        assert.deepEqual(list, visible.map(match => canonicalUrl(market.host, match[1])));
      }
      assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `one main heading: ${path}`);
    }
  });
  test(`${market.host}: sitemap and robots expose canonical public pages only`, async () => {
    const { html: sitemap, response } = await read('/sitemap.xml', market);
    assert.equal(response.status, 200);
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
    assert.equal(locations.length, paths.length);
    assert.deepEqual(new Set(locations), new Set(paths.map(path => `https://${market.host}${path === '/' ? '' : path}`)));
    for (const [, entry] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const path = new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]).pathname;
      checkAlternates(entry, path);
      if (path.startsWith('/our-work/')) {
        const images = [...entry.matchAll(/<image:loc>(.*?)<\/image:loc>/g)];
        assert.ok(images.length >= 2, path);
        for (const [, src] of images) {
          const url = new URL(src);
          assert.equal(url.host, market.host);
          assert.ok(existsSync('public' + decodeURIComponent(url.pathname)), src);
        }
      }
    }
    assert.ok(!/onboarding|visual-lab|harding-and-co|hope-foundation/.test(sitemap));
    const { html: robots } = await read('/robots.txt', market);
    assert.ok(robots.includes(`Sitemap: https://${market.host}/sitemap.xml`));
    assert.deepEqual(robots.match(/^(?:User-agent|Allow|Disallow):.*$/gim)?.map(line => line.toLowerCase()),
      ['user-agent: *', 'allow: /', 'disallow: /api/']);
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
    const questions = new Set();
    assert.match(html, /<footer\b[^>]*>[\s\S]*?href="\/faq">FAQs<\/a>/);
    for (const path of ['/', '/faq', '/services', '/services/website-design', '/services/whatsapp-automation']) {
      const doc = path === '/' ? html : (await read(path, market)).html;
      const faq = schemaObjects(doc).find(item => item['@type'] === 'FAQPage');
      const url = canonicalUrl(market.host, path);
      assert.equal(faq['@id'], url + '#faq');
      assert.equal(faq.isPartOf['@id'], url + '#webpage');
      const answers = [...mainHtml(doc).matchAll(/<details id="([^"]+)"><summary>(.*?)<\/summary><p>(.*?)<\/p>/g)];
      assert.ok(answers.length >= 4, path);
      assert.deepEqual(faq.mainEntity.map(q => [q['@id'], q.name, q.acceptedAnswer.text]),
        answers.map(([, id, question, answer]) => [url + '#' + id, plainText(question), plainText(answer)]));
      for (const { name } of faq.mainEntity) {
        assert.ok(!questions.has(name), 'repeated question: ' + name);
        questions.add(name);
      }
    }
  }
  for (const slug of ['website-design', 'whatsapp-automation']) {
    const { html } = await read(`/services/${slug}`);
    const schemas = schemaObjects(html);
    assert.ok(schemas.some(item => item['@type'] === 'Service'));
  }
});

test('unknown and unpublished projects return HTTP 404', async () => {
  for (const path of ['/our-work/does-not-exist', '/our-work/harding-and-co', '/does-not-exist']) {
    const { response, html } = await read(path);
    assert.equal(response.status, 404, path);
    const head = html.split('</head>')[0];
    assert.ok(htmlTag(head, 'name', 'robots')?.includes('noindex'), path);
    assert.doesNotMatch(head, /rel="(?:canonical|alternate)"|content="index, follow/);
    assert.match(head, /<title>Page not found/);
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

test('US and Gulf visitors get temporary redirects with the full path and campaign query', async () => {
  const path = '/services/website-design?utm_source=google&utm_term=web%20design&tag=a&tag=b%2Bc%26d';
  for (const country of ['US', 'AE', 'BH', 'KW', 'OM', 'QA', 'SA']) {
    const target = country === 'US' ? markets[1] : markets[2];
    const headers = { 'user-agent': 'Mozilla/5.0', 'cf-ipcountry': country, 'sec-fetch-dest': 'document' };
    for (const host of ['weblery.com', 'www.weblery.com']) {
      const { response } = await read(path, { host }, headers);
      assert.equal(response.status, 307, host + ' ' + country);
      const location = new URL(response.headers.get('location'));
      const expected = new URL(path, 'https://' + target.host);
      assert.equal(location.origin, expected.origin);
      assert.equal(location.pathname, expected.pathname);
      // Next.js may encode spaces as + instead of %20. Compare every decoded pair in order.
      assert.deepEqual([...location.searchParams], [...expected.searchParams]);
      assert.match(response.headers.get('cache-control'), /no-store/);
    }
    const { response, html } = await read(path, target, headers);
    assert.equal(response.status, 200);
    assert.ok(html.includes(`<html lang="${target.language}"`));
    assert.ok(html.includes(`rel="canonical" href="https://${target.host}/services/website-design"`));
    checkAlternates(html, '/services/website-design');
  }
});

test('other countries keep the Uganda site and explicit regional domains always win', async () => {
  const browser = { 'user-agent': 'Mozilla/5.0', 'x-vercel-ip-country': 'US', 'x-country': 'AE' };
  for (const country of ['UG', 'KE', 'CA', 'XX', 'T1']) {
    const { response, html } = await read('/', markets[0], { ...browser, 'cf-ipcountry': country });
    assert.equal(response.status, 200, country);
    assert.ok(html.includes('<html lang="en-UG"'));
  }
  for (const [market, country] of [[markets[1], 'AE'], [markets[2], 'US']]) {
    const { response, html } = await read('/contact', market, { ...browser, 'cf-ipcountry': country });
    assert.equal(response.status, 200);
    assert.ok(html.includes(`<html lang="${market.language}"`));
  }
});

test('country redirects skip search crawlers, metadata, background requests and previews', async () => {
  const headers = { 'user-agent': 'Mozilla/5.0', 'cf-ipcountry': 'US' };
  for (const bot of ['Googlebot', 'bingbot', 'OAI-SearchBot', 'PerplexityBot', 'ChatGPT-User']) {
    const { response, html } = await read('/', markets[0], { ...headers, 'user-agent': bot });
    assert.equal(response.status, 200, bot);
    assert.ok(html.includes('<link rel="canonical" href="https://weblery.com"'));
  }
  for (const path of ['/robots.txt', '/sitemap.xml', '/social-preview.png']) {
    const { response } = await read(path, markets[0], headers);
    assert.equal(response.status, 200, path);
  }
  const { response: flight } = await read('/contact?_rsc', markets[0], { ...headers, 'sec-fetch-dest': 'empty', rsc: '1' });
  assert.equal(flight.status, 200);
  assert.match(flight.headers.get('content-type'), /text\/x-component/);
  const { response: prefetch } = await read('/contact', markets[0], { ...headers, purpose: 'prefetch' });
  assert.equal(prefetch.status, 200);
  const { response: api } = await read('/api/telegram', markets[0], headers);
  assert.equal(api.status, 405);
  const { response } = await read('/', { host: 'weblery.preview.workers.dev' }, headers);
  assert.equal(response.status, 200);
});

test('legacy URLs redirect and preview queries canonicalize', async () => {
  const { response: old } = await read('/work/fort-haven');
  assert.equal(old.status, 308);
  assert.equal(new URL(old.headers.get('location'), base).pathname, '/our-work/fort-haven');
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
    const content = mainHtml(html);
    assert.match(content, /WhatsApp example/);
    assert.ok(content.includes(['Weekend stays in Kampala', 'Oil change near me', 'Terrace restaurant Dubai'][i]));
    assert.match(content, /Answer engine optimization/);
    assert.match(content, /Generative engine optimization/);
    assert.equal((content.match(/class="example-query"/g) || []).length, 3);
    assert.match(content, /class="search-window"[^>]+data-nosnippet/);
    assert.match(content, /Selected work/);
    assert.doesNotMatch(content, /style="[^"]*opacity:0[;"]/);
  }
  const { html } = await read('/our-work');
  const slugs = new Set([...html.matchAll(/<a\b[^>]*href="(\/our-work\/[^"]+)"/g)].map(match => match[1]));
  assert.deepEqual(slugs, new Set(paths.filter(path => path.startsWith('/our-work/'))));
});

test('Worker previews stay out of search and point to the production page', async () => {
  const { html } = await read('/services/website-design', { host: 'weblery.preview.workers.dev' });
  assert.ok(htmlTag(html, 'name', 'robots')?.includes('noindex'));
  assert.ok(html.includes('rel="canonical" href="https://weblery.com/services/website-design"'));
  assert.ok(!html.includes('rel="alternate" hrefLang='));
});

test('search crawlers and visitors receive identical regional answers without JS', async () => {
  for (const market of markets) {
    for (const path of ['/', '/services/website-design', '/services/whatsapp-automation']) {
      const { html } = await read(path, market, { 'user-agent': 'Mozilla/5.0', 'cf-ipcountry': 'UG' });
      const text = plainText(mainHtml(html));
      for (const bot of ['Googlebot', 'bingbot', 'OAI-SearchBot', 'PerplexityBot']) {
        const { response, html: body } = await read(path, market, { 'user-agent': bot });
        assert.equal(response.status, 200, bot);
        assert.ok(!response.headers.get('x-robots-tag')?.includes('noindex'));
        const head = body.split('</head>')[0];
        assert.ok(head.includes('rel="canonical" href="' + canonicalUrl(market.host, path) + '"'), bot);
        assert.ok(head.includes('<title>') && htmlTag(head, 'name', 'description'), bot);
        assert.doesNotMatch(head, /noindex|nosnippet|nocache/i);
        assert.equal(plainText(mainHtml(body)), text, bot + ' content ' + path);
      }
    }
  }
});

test('the ribbon and phone frames use generated previews, not full gallery captures', async () => {
  for (const market of markets) {
    const { html } = await read('/', market);
    const sources = [...mainHtml(html).matchAll(/<img\b[^>]*src="([^"]+)"/g)].map(([, src]) => {
      const url = new URL(src.replaceAll('&amp;', '&'), base);
      return url.searchParams.get('url') || url.pathname;
    });
    const previews = sources.filter(src => src.startsWith('/portfolio/previews/'));
    assert.ok(previews.some(src => src.endsWith('-desktop.webp')));
    assert.ok(previews.some(src => src.endsWith('-mobile.webp')));
    for (const src of previews) assert.ok(existsSync('public' + src), src);
    assert.ok(!sources.some(src => /capture|iPhone|mobile\.(?:jpg|png)$/i.test(src)));
  }
});
