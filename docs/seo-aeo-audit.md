# Weblery SEO and AEO audit

Researched and implemented December 13, 2026, against `main` at `4c43f219` (the May–June website). This audit records the deployment before the redesign.

The December 14 redesign replaces the four-service catalogue with website design and WhatsApp automation. Regional content follows the host without a visible switcher. Pricing and onboarding redirect to the project brief. The updated sitemap contains 15 public URLs per host, including the six published projects. For the current contact delivery options, see [Cloudflare deployment](./cloudflare-deployment.md).

## Findings and changes

| Area | Finding | Implementation |
| --- | --- | --- |
| Page identity | Every route inherited one generic title and description | Distinct metadata on public pages, regional homepage titles, absolute canonical URLs, Open Graph and Twitter cards |
| Social sharing | No default share image | Local 1200 × 630 PNG; published project pages use their real project image |
| Discovery | No sitemap or robots endpoint | Per-host XML sitemaps with reciprocal regional alternates; robots points to the matching sitemap |
| Canonical consistency | Query parameters and legacy portfolio URLs had no consolidation | Clean canonical URLs; permanent `/work` → `/our-work` redirects; permanent www → apex redirect |
| Regional rendering | Global client caches, session storage and effects decided the market after rendering | Server-seeded market context, allowlisted host resolution, correct initial content, HTML language and metadata for UG/US/AE |
| Regional crawling | Country detection redirected visitors and crawlers, including through an external IP service | Serve the requested region consistently; visible region links retain the current page; no crawler-specific content |
| Pricing | Pricing was blank until an effect ran | Render the selected region's packages on the server; retain the existing US contact-first policy with an HTTP redirect |
| Answers | Homepage FAQ answers did not exist in initial HTML | Native keyboard-accessible details/summary with all answers in initial HTML; 12 practical questions across four service pages |
| Entities | No structured description of the business or services | Organization, WebSite, Service, WebPage/AboutPage/ContactPage, BreadcrumbList, CreativeWork and FAQPage JSON-LD |
| Schema accuracy | Placeholder and unfinished project information could be treated as completed work | Only six published case studies get project metadata, schema, generated params and sitemap entries; unpublished slugs return 404 |
| Crawl errors | Invalid project slugs rendered “Project not found” with a successful response | Server `notFound()` and a useful recovery page |
| Index hygiene | Confirmation and internal design pages were indexable | `noindex, follow` on onboarding, confirmation and Visual Lab; omitted from sitemap and hreflang; crawl access retained so noindex can be read |
| Contact identity | UAE footer contained a placeholder phone that disagreed with the contact page | Use the existing Uganda contact for UAE; keep the existing US number; one shared source of region contact details |
| Images | Next image optimization disabled; portfolio images lacked responsive sizing | Enable WebP/AVIF optimization, responsive sizes and descriptive image alternatives; remove footer logo priority |
| Video | Below-the-fold showreel loaded UHD footage immediately | Load 1280px footage near the viewport, with a poster; no video request for reduced-motion visitors |
| JavaScript dependence | Headings started transparent and some pages rendered empty shells | Headings start visible; no-JavaScript fallback exposes animated content; pricing is server-rendered |
| Validation | Branch depended on Next 16 but used removed `next lint` | Use ESLint's native Next 16 config and CLI; keep existing React Compiler diagnostics visible as warnings in the specific legacy files |

## Research and decisions

- [Google: optimizing for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). AI visibility depends on the same crawlability, indexability, useful content and search fundamentals as SEO. No special AI schema or `llms.txt` is required. This change prioritizes real HTML answers and clear page/entity descriptions instead of speculative files or hidden keyword text.
- [Google: international and multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites). Provide explicit regional URLs and links, use language/region annotations, and avoid making access depend on IP-based redirects. Existing `weblery.com`, `us.weblery.com` and `ae.weblery.com` addresses remain the region URLs.
- [Google: canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). Redirects, canonical annotations and sitemap URLs should agree. Marketing/interest parameters aren't separate pages.
- [Google: structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies). Markup must represent the page. No invented ratings, awards, addresses, opening hours, prices or customer results were added. Organization is used rather than inventing a physical LocalBusiness office in each market.
- [Google: documentation updates](https://developers.google.com/search/updates) and [Search Console data notes](https://support.google.com/webmasters/answer/6211453). FAQ rich results stopped appearing May 7, 2026. The visible FAQs and matching Schema.org FAQPage data are for useful answers and semantic clarity; they do not promise Google FAQ rich results or assistant citations.
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a). Clear structure, crawlable links, canonical URLs, accurate content and consistent indexing signals support search and AI grounding.
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots). OAI-SearchBot handles search discovery independently from GPTBot training. The general robots rules allow search crawlers and public assets. No separate training preference was inferred or changed. A CDN/WAF can still block bots even when robots permits them.
- [Web Vitals](https://web.dev/articles/vitals). Performance work targets images, above-the-fold visibility and decorative media loading. Passing real-user LCP, INP and CLS thresholds requires field measurements after deployment; a local build cannot establish those results.
- [Next.js metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata). Server metadata resolves page identity before the client runs. Host-dependent content deliberately uses request-time server rendering to avoid sending one region's HTML to another region.

## Validation

Run `npm run build`, start the production server with `npm run start -- --port 3107`, then run `npm run test:seo`. Set `SEO_TEST_URL` to use a different local port. The test suite sends real HTTP requests with all three regional Host headers and checks:

- Distinct titles/descriptions, canonical URLs, regional language tags, social cards, one H1 and parseable JSON-LD across public routes.
- All three robots and sitemap endpoints, with only published canonical URLs.
- Native FAQ HTML and answers matching their JSON-LD.
- Correct HTTP status for unknown and unpublished projects.
- Noindex on internal pages without a conflicting crawl block.
- Legacy/www redirects, US pricing policy, clean query canonicalization, ignored geo headers and overwritten forged market headers.

Browser verification passed at 1440px and 390px with no page JavaScript errors, working keyboard FAQ controls, no horizontal overflow and real 404 responses. All three markets were checked with JavaScript disabled, including server-rendered UG/AED pricing. External media was blocked during functional browser checks; the Cloudinary poster endpoint separately returned HTTP 200. The HTTP crawl also checked internal links and local image availability. The 11 HTTP test groups pass. ESLint reports 0 errors and 12 existing animation/form warnings after enabling the Next 16 rules; they remain visible rather than requiring unrelated component rewrites. Production build and type checking pass.

## Deployment and work outside the repository

1. Deploy these changes to all three existing hosts and confirm their DNS, TLS and application routes work. Domain ownership and production routing were not changed here.
2. Verify all host properties in Google Search Console and Bing Webmaster Tools; submit each host's `/sitemap.xml`. Use URL Inspection and the Schema.org validator on deployed URLs. Recheck production 404s, redirects, canonicals, rendered content and regional alternates.
3. Check hosting/CDN bot controls and server logs for Googlebot, Bingbot and OAI-SearchBot access. Use the providers' published verification guidance; do not trust a user-agent string alone.
4. Measure actual mobile/desktop Core Web Vitals and query performance after deployment. Monitor qualified enquiries, search impressions/clicks, indexed URLs, Bing AI citation reporting and identifiable assistant referral traffic. Rankings/citations are not guaranteed by markup.
5. Maintain a verified Google Business Profile for the real eligible business location, consistent business directories/social profiles, and independently earned mentions. No fake UAE/US office, reviews or backlinks should be created.
6. Improve case studies with owner-approved original screenshots, methods and measurable outcomes. Have the team verify business claims, US phone ownership, service scopes and pricing before publishing more detailed claims. Avoid mass-generated city/industry doorway pages.
7. Add unique articles or guides only when the team can contribute useful experience. Use clear headings, direct answers, named authors when known, genuine dates and sources. Do not fabricate freshness timestamps in the sitemap.
8. Keep preview environments out of search using the hosting platform's access/noindex controls. Search verification tokens and external analytics were not guessed or inserted.

## Existing issues outside this SEO change

The contact form's normal submit button and the quote builder's dashboard button still simulate success rather than delivering a request. The existing Telegram endpoint needs delivery/validation work before connecting those flows. This affects conversion tracking and business operations, but is not repaired by search metadata. The quote builder's placeholder WhatsApp destination has been replaced with the already published business number.
