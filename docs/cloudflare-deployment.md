# Deploy Weblery to Cloudflare Workers

This is a server-rendered Next.js application. Use **Workers**, not a static Pages project. The regional pages, metadata, sitemap, robots file and Telegram API require the Worker runtime.

## Connect GitHub

In Cloudflare, create a **Worker**, choose the Git repository `kibirigec/weblery`, and use:

| Setting | Value |
| --- | --- |
| Worker name | `weblery` |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `npm run build:cloudflare` |
| Deploy command | `npm run deploy:cloudflare` |
| Node version | `22.23.2` (also recorded in `.node-version`) |

There is no Pages build-output-directory field in this flow. `wrangler.jsonc` declares the Worker entry as `.open-next/worker.js` and static assets as `.open-next/assets`. Neither the repository root nor `.next` is a static Pages website.

If the form asks for a Pages output directory, return to Workers & Pages and create a Worker rather than continuing with Pages. Changing a Pages output directory alone will not run this app.

The dashboard Worker name must match `name` in `wrangler.jsonc` and the `WORKER_SELF_REFERENCE` service binding. Change both together if a different Worker name is required.

## Domains and runtime settings

The deployed configuration routes `weblery.com/*` and `www.weblery.com/*` to the Worker in front of the existing proxied Pages DNS records. `us.weblery.com` and `ae.weblery.com` are Worker custom domains. These routes are declared in `wrangler.jsonc` so future deploys preserve them.

For visits to the root domain or www, the Worker reads Cloudflare's `CF-IPCountry` header and falls back to [the Worker's country field](https://developers.cloudflare.com/workers/runtime-apis/request/#incomingrequestcfproperties). US visitors go to `us.weblery.com`. Visitors from Bahrain, Kuwait, Oman, Qatar, Saudi Arabia and the UAE go to `ae.weblery.com`. Other or unknown locations use `weblery.com`. The temporary 307 redirects preserve paths and query parameters and use `private, no-store`. No third-party IP lookup or country cookie is involved.

Direct visits to either regional subdomain stay there. The final hostname determines the content, contact details and metadata. Known crawlers, sitemaps, robots files, API requests and static assets skip country redirects. The standard www redirect to the root domain remains permanent when no regional redirect applies.

The preview script uses `--infer-origin-from-routes=false` so Wrangler preserves each request host. On localhost, append `?market=us` or `?market=ae` to preview a page. The workers.dev preview defaults to Uganda and canonical URLs point to production.

The three-step project brief uses `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as Worker runtime secrets. With both configured, the form confirms delivery after Telegram accepts the message. Without them, step three opens an editable WhatsApp or email draft. The visitor sends the draft in their chosen app. If direct submission fails, the draft includes the details they entered. Keep credentials in the runtime or local ignored environment files.

The root layout loads Geist Sans from the pinned `geist` package. Next.js bundles the variable WOFF2 file with the site and preloads it on every route. Local and Cloudflare builds use the same font.

The `IMAGES` binding enables OpenNext's Cloudflare image optimization. Image transformations are subject to the account's Cloudflare Images availability and usage pricing. The self-reference service binding is used by OpenNext for same-application requests. No R2 cache bucket is required for this app's request-rendered pages.

The regional routing uses Edge middleware (`src/middleware.js`) because OpenNext labels Next.js Node middleware/proxy support experimental. Next.js may print a convention-deprecation warning during builds. The Edge path remains supported in the pinned version.

## Local verification

Use Node 22.19 or later (prefer the version in `.node-version`):

```sh
npm ci
npm run build:cloudflare
npm run check:cloudflare
npm run preview:cloudflare -- --port 3108
```

From another terminal:

```sh
SEO_TEST_URL=http://127.0.0.1:3108 npm run test:seo
```

`check:cloudflare` bundles and validates the configuration without uploading a Worker. `preview:cloudflare` starts the built application using Cloudflare's local runtime. `deploy:cloudflare` deploys the already-built output; it is intentionally a separate step so Workers Builds does not compile twice.

## Why the Pages upload failed

The submitted log reported “No build command specified,” then tried to publish repository files directly. It encountered `public/portfolio/blushe/desktop.mov` (30.2 MiB), exceeding the per-file limit. That video is not referenced by the current app; the Blushe gallery uses its Cloudinary MP4 instead.

`public/.assetsignore` excludes the unused `.mov` and unreferenced legacy `/streams/` directory from Worker asset uploads. They remain in Git. The build only uploads generated Worker assets, not the repository or `node_modules`.

## References

- [OpenNext: existing Next.js application setup](https://opennext.js.org/cloudflare/get-started)
- [OpenNext: Git-connected build and deploy commands](https://opennext.js.org/cloudflare/howtos/dev-deploy)
- [Cloudflare: Workers build settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [OpenNext: image optimization](https://opennext.js.org/cloudflare/howtos/image)

## Original integration checks on December 13, 2026

- OpenNext/Next production build passed.
- Wrangler upload dry-run passed with 187 deployable assets and a 1.33 MiB gzip Worker bundle. The oversized source video is ignored.
- All 11 SEO test groups pass against the local Cloudflare runtime. Requests simulate production Host and HTTPS forwarding headers.
- ESLint: zero errors, 14 legacy animation/form warnings under the upgraded rules.
- Dependencies are pinned to Next.js 16.4.5, OpenNext 1.21.0 and Wrangler 4.173.1.

## Live routing

The `weblery` Worker was deployed on December 13, 2026. The root domain and `www` run through Worker routes; US and UAE run through Worker custom domains. The former Pages project's production and preview automatic builds are disabled, avoiding repeated static-export failures. The project and its prior deployments remain intact.

Automatic GitHub builds are connected to `kibirigec/weblery`, production branch `main`, using `npm run build:cloudflare` and `npm run deploy:cloudflare`. Build caching is enabled and preview builds are disabled. The connection uses the owner-approved `weblery build token` created through Cloudflare. Future pushes to `main` deploy the Worker automatically; the old Pages project no longer builds on pushes.
