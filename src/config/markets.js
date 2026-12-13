export const MARKETS = {
  ug: { origin: "https://weblery.com", language: "en-UG", locale: "en_UG", label: "Uganda", telephone: "+256746642075", phoneLabel: "+256 746 642 075" },
  us: { origin: "https://us.weblery.com", language: "en-US", locale: "en_US", label: "United States", telephone: "+16502507193", phoneLabel: "+1 650 250 7193" },
  ae: { origin: "https://ae.weblery.com", language: "en-AE", locale: "en_AE", label: "United Arab Emirates", telephone: "+256746642075", phoneLabel: "+256 746 642 075" },
};

export function resolveMarket(hostname = "", previewMarket = "") {
  // Never use an arbitrary Host value as a canonical URL.
  const host = hostname.toLowerCase().split(":")[0];
  if (["localhost", "127.0.0.1"].includes(host) && Object.hasOwn(MARKETS, previewMarket)) return previewMarket;
  if (host === "us.weblery.com") return "us";
  if (host === "ae.weblery.com") return "ae";
  return "ug";
}

export function marketAlternates(path) {
  return Object.fromEntries([
    ...Object.values(MARKETS)
      .filter(market => path !== "/pricing" || market.language !== "en-US")
      .map(market => [market.language, `${market.origin}${path === "/" ? "" : path}`]),
    ["x-default", `https://weblery.com${path === "/" ? "" : path}`],
  ]);
}
