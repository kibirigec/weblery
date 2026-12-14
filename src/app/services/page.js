import { pageMetadata } from "@/lib/seo";
import PageSchema from "../components/PageSchema";
import PageIntro from "../components/PageIntro";
import ServicesOverview from "../components/ServicesOverview";
import ProcessNotes from "../components/ProcessNotes";
import FaqSection from "../components/FaqSection";
import Closing from "../components/Closing";
import { PLANNING_FAQS } from "@/config/faqs";

export function generateMetadata() {
  return pageMetadata("/services");
}

export default function Services() {
  return <>
    <PageSchema path="/services" />
    <PageIntro title="Our services">Weblery designs websites and automates WhatsApp replies. Choose one or connect both so customers can go from a search to a booking request.</PageIntro>
    <ServicesOverview />
    <ProcessNotes />
    <FaqSection path="/services" items={PLANNING_FAQS} />
    <Closing />
  </>;
}
