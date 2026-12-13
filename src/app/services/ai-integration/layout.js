import { pageMetadata } from "@/lib/seo";
import { SEO_PAGES } from "@/config/seo-pages";
import PageSchema from "@/app/components/PageSchema";

export async function generateMetadata() {
  return pageMetadata({ ...SEO_PAGES["/services/ai-integration"], path: "/services/ai-integration" });
}

export default function Layout({ children }) {
  return <><PageSchema path="/services/ai-integration" />{children}</>;
}
