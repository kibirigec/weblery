import { getMarket } from "@/lib/seo";
import { REGIONS } from "@/config/regions";
import { HOME_FAQS } from "@/config/faqs";
import Headline from "./components/Headline";
import { WorkRibbon } from "./components/Work";
import ServicesOverview from "./components/ServicesOverview";
import FaqSection from "./components/FaqSection";
import Actions from "./components/Actions";
import Closing from "./components/Closing";

export default async function Home() {
  const region = REGIONS[await getMarket()];
  return <>
    <Headline>
      <p>{region.intro}</p>
      <Actions />
    </Headline>
    <WorkRibbon />
    <ServicesOverview />
    <FaqSection items={HOME_FAQS} />
    <Closing />
  </>;
}
