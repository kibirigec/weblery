import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Pages are rendered per request for regional content; no remote ISR cache is needed.
export default defineCloudflareConfig();
