import PageSchema from "../components/PageSchema";
import PageIntro from "../components/PageIntro";
import ServicesOverview from "../components/ServicesOverview";
import ProcessNotes from "../components/ProcessNotes";
import FaqSection from "../components/FaqSection";
import Closing from "../components/Closing";
import { HOME_FAQS } from "@/config/faqs";

export default function Services() {
  return <>
    <PageSchema path="/services" />
    <PageIntro title="Our services">Help customers find you online and get an answer the moment they reach out. Start with one service or bring the two together.</PageIntro>
    <ServicesOverview />
    <ProcessNotes />
    <FaqSection items={HOME_FAQS} />
    <Closing />
  </>;
}
