import FaqSection from "./FaqSection";
import { HOME_FAQS } from "../../config/faqs";

export default function ClayFAQ() {
  return <FaqSection id="home-faq" items={HOME_FAQS} dark />;
}
