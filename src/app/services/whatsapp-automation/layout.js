import { pageMetadata } from "@/lib/seo";
import { SEO_PAGES } from "@/config/seo-pages";
import PageSchema from "@/app/components/PageSchema";

const path = "/services/whatsapp-automation";

export async function generateMetadata() {
  return pageMetadata({ ...SEO_PAGES[path], path });
}

export default function Layout({ children }) {
  return <><PageSchema path={path} />{children}</>;
}
