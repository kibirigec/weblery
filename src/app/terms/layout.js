import { pageMetadata } from "@/lib/seo";
import { SEO_PAGES } from "@/config/seo-pages";
import PageSchema from "@/app/components/PageSchema";

export async function generateMetadata() {
  return pageMetadata({ ...SEO_PAGES["/terms"], path: "/terms" });
}

export default function Layout({ children }) {
  return <><PageSchema path="/terms" />{children}</>;
}
