import { pageMetadata } from "@/lib/seo";
import { SEO_PAGES } from "@/config/seo-pages";


export async function generateMetadata() {
  return pageMetadata({ ...SEO_PAGES["/visual-lab"], path: "/visual-lab" });
}

export default function Layout({ children }) {
  return <>{children}</>;
}
