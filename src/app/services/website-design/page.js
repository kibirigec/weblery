import { pageMetadata } from "@/lib/seo";
import ServiceDetail from "@/app/components/ServiceDetail";

export function generateMetadata() {
  return pageMetadata("/services/website-design");
}

export default function WebsiteDesign() {
  return <ServiceDetail service="website" />;
}
