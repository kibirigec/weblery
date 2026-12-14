import "./globals.css";
import Footer from "./components/Footer";
import { SiteMotion } from "./components/Motion";
import Navigation from "./components/Navigation";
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
        description: "Weblery designs websites with SEO, AEO and GEO and builds WhatsApp automations for enquiries, bookings and follow-ups.",
        telephone: market.telephone,
        sameAs: ["https://instagram.com/weblery", "https://tiktok.com/@weblery"],
        areaServed: Object.values(MARKETS).map(item => ({ "@type": "Country", name: item.label })),
      },
      { "@type": "WebSite", "@id": `${market.origin}/#website`, name: "Weblery", url: market.origin, inLanguage: market.language, publisher: { "@id": organizationId } },
    ],
  };
  return (
    <html lang={market.language} data-scroll-behavior="smooth">
      <body className={process.env.HAS_GT_AMERICA === "true" ? "gt-america" : undefined}>
        <JsonLd data={structuredData} />
        <MarketProvider market={marketKey}>
          <SiteMotion>
            <a className="skip-link" href="#main">Skip to content</a>
            <Navigation />
            <main id="main">{children}</main>
            <Footer />
          </SiteMotion>
        </MarketProvider>
      </body>
    </html>
  );
}
