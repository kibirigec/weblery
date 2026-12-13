import { pageMetadata } from "@/lib/seo";
import { SEO_PAGES } from "@/config/seo-pages";
import PageSchema from "@/app/components/PageSchema";

export async function generateMetadata() {
  return pageMetadata({ ...SEO_PAGES["/services/3d-modelling"], path: "/services/3d-modelling" });
}

export default function Layout({ children }) {
  return <><PageSchema path="/services/3d-modelling" />{children}</>;
}
