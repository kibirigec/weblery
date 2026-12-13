import "./globals.css";
import Footer from "./components/Footer";
import { TransitionProvider } from "./context/TransitionContext";
import { MarketProvider } from "../lib/market";
import { getMarket, pageMetadata } from "../lib/seo";
import { MARKETS } from "../config/markets";
import { SEO_PAGES } from "../config/seo-pages";
import JsonLd from "./components/JsonLd";

export async function generateMetadata() {
  const market = MARKETS[await getMarket()];
  return {
    ...await pageMetadata({ ...SEO_PAGES["/"], path: "/" }),
    metadataBase: new URL(market.origin),
    icons: { icon: "/FAVICON.svg" },
  };
}

export default async function RootLayout({ children }) {
  const marketKey = await getMarket();
  const market = MARKETS[marketKey];
  const organizationId = "https://weblery.com/#organization";
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": organizationId,
        name: "Weblery", url: "https://weblery.com", email: "hello@weblery.com",
        logo: "https://weblery.com/FINAL_LOGO_BLACK_BG.png",
        description: "Kampala-based branding and UX design agency offering website design, social media marketing, AI integration and 3D modelling.",
        telephone: "+256746642075",
        sameAs: ["https://instagram.com/weblery", "https://tiktok.com/@weblery"],
        areaServed: Object.values(MARKETS).map(item => ({ "@type": "Country", name: item.label })),
      },
      { "@type": "WebSite", "@id": `${market.origin}/#website`, name: "Weblery", url: market.origin, inLanguage: market.language, publisher: { "@id": organizationId } },
    ],
  };
  return (
    <html lang={market.language}>
      <body className="antialiased">
        <JsonLd data={structuredData} />
        <noscript><style>{`[style*="opacity:0"] { opacity: 1 !important; transform: none !important; } [style*="background-size:100% 0%"] { background-size: 100% 100% !important; }`}</style></noscript>
        <MarketProvider market={marketKey}>
          <TransitionProvider>{children}<Footer /></TransitionProvider>
        </MarketProvider>
      </body>
    </html>
  );
}
