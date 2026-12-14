import { GENERAL_FAQS } from "@/config/faqs";
import { pageMetadata } from "@/lib/seo";
import Closing from "../components/Closing";
import FaqSection from "../components/FaqSection";
import PageIntro from "../components/PageIntro";
import PageSchema from "../components/PageSchema";

export function generateMetadata() {
  return pageMetadata("/faq");
}

export default function GeneralQuestions() {
  return <>
    <PageSchema path="/faq" />
    <PageIntro title="General questions.">Find out how to start a project, share feedback and manage your website or WhatsApp replies after launch.</PageIntro>
    <FaqSection path="/faq" groups={GENERAL_FAQS} />
    <Closing />
  </>;
}
