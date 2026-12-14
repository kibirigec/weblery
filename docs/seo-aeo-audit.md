# Weblery search and AI visibility audit

Reviewed 14 December 2026 on the website design and WhatsApp automation redesign. This report covers the code and local Worker preview. The live domains still serve the earlier release at the time of review.

## What people and crawlers can find

| Area | Change | How to check |
| --- | --- | --- |
| Regional search | Each of the 16 public routes on each host has a canonical URL, an English regional language tag, three reciprocal regional links and an x-default link. The service titles, descriptions, examples and contact details follow the final host. | Compare each host's HTML head and sitemap. Test [country routing](./cloudflare-deployment.md#domains-and-runtime-settings) for visits to the root domain and www. Known search crawlers should reach all three versions directly. |
| Answers | The homepage, [general FAQs](http://localhost:3000/faq), service comparison and two service pages have 29 distinct questions per region. Visitors can link to individual answers, including an after-hours reply template. | Open [the WhatsApp template locally](http://localhost:3000/services/whatsapp-automation#after-hours-message) and [the search comparison](http://localhost:3000/services/website-design#search-differences). |
| Examples | All three interactive search examples appear in the HTML. With scripting disabled, visitors can read every example. Google snippet controls mark sample chat messages, handovers and mock results to reduce the chance of them appearing as Weblery’s own services. | Disable JavaScript and compare a homepage with the website design page. The illustrative hotel, garage and restaurant answers stay separate from studio FAQs. |
| Business identity | The site identifies one Kampala studio and its regional contact points. The page, website, service, project, breadcrumb and FAQ data use linked identifiers. Portfolio and service lists follow the links on the page. | Compare the JSON-LD with the visible text, phone numbers, project order and form links. The remote markets have no invented local offices. |
| Portfolio | Each project has a descriptive title and image alternatives. Image sitemaps list the original project photographs, screenshots and video poster. Small frames use generated WebP previews. The scrollable galleries keep the original images and reserve their space. | Run the production build and check the gallery, device mockups and image URLs in each sitemap. |
| Crawl controls | Missing projects and pages return HTTP 404 and noindex without borrowing the parent canonical. The visual lab and workers.dev previews are noindex. The default robots rule allows public pages and assets and excludes API paths. | Check the HTTP status, head, robots file and sitemap. A robots rule does not authenticate or protect an API. |

## Research behind these decisions

- [Google’s guide to generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) prioritize accessible, useful information that people can verify. The redesign pairs specific answers with real work and crawlable links. Google does not require special AI markup or an llms.txt file.
- [Google’s canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and [localized page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions) informed the host, redirect, sitemap and alternate-link checks. Query strings used to start a brief do not create additional canonical pages.
- [Google’s structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) call for markup consistent with the visible page. Every [Schema.org FAQPage](https://schema.org/FAQPage) answer comes from the same content as the expandable text. No search feature, ranking or citation is guaranteed. [Google’s snippet guidance](https://developers.google.com/search/docs/appearance/snippet) documents the limited scope of data-nosnippet.
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) and [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) identify OAI-SearchBot and PerplexityBot as search crawlers. The existing general allowance covers both. This release makes no new training-crawler choice.
- [Image sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps) aid discovery of gallery images. Several phone captures are 16,384 pixels tall, above [Cloudflare’s image transformation limits](https://developers.cloudflare.com/images/get-started/limits/) for the original formats. The build creates first-screen previews before Next.js runs.

## Repeatable checks

Use the Node version in `.node-version`. The npm hooks generate preview files before development and production builds. The OpenNext command runs the same production hook.

```sh
npm run lint
npm run build:cloudflare
npm run check:cloudflare
npm run preview:cloudflare -- --port 3108
```

From a second terminal, run `SEO_TEST_URL=http://127.0.0.1:3108 npm run test:seo`. Use a local production server or Worker that accepts the three regional Host headers. The tests compare 48 regional page responses, FAQ markup, crawler and browser text, preview directives, sitemaps, redirects, status codes, internal links and media sources. A substituted user-agent tests the app’s response only. It cannot establish that verified external bots get through Cloudflare.

## After release

1. Recheck each production host’s home, service pages, robots file, sitemap and project URLs in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters). Confirm the desired AI search settings, submit each sitemap and inspect which canonical URLs the engines select.
2. Check Cloudflare events for blocked verified search crawlers. Use provider verification guidance before making exceptions. Keep the existing security rules in force unless there is a confirmed issue.
3. Monitor indexed pages, search impressions and clicks, Bing AI citations, referral traffic and actual qualified enquiries. Compare mobile [Core Web Vitals](https://web.dev/articles/vitals) once field data exists.
4. Update case studies with first-hand outcomes only when supported by approved evidence. Keep project scope, regional contacts and answer text aligned with what the studio delivers.

For build and form delivery details, see [Cloudflare deployment](./cloudflare-deployment.md).
