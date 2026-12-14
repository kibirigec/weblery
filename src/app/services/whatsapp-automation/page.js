import { pageMetadata } from "@/lib/seo";
import ServiceDetail from "@/app/components/ServiceDetail";

export function generateMetadata() {
  return pageMetadata("/services/whatsapp-automation");
}

export default function WhatsAppAutomation() {
  return <ServiceDetail service="whatsapp" />;
}
