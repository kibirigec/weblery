import PageSchema from "@/app/components/PageSchema";
import { getMarket, pageMetadata } from "@/lib/seo";
import { REGIONS } from "@/config/regions";
import { HOME_FAQS } from "@/config/faqs";
import { HeroCopy } from "./components/PageIntro";
import Headline from "./components/Headline";
import { SelectedWork, WorkRibbon } from "./components/Work";
import SearchExample from "./components/SearchExample";
import ServicesOverview, { example } from "./components/ServicesOverview";
import FaqSection from "./components/FaqSection";
import Actions from "./components/Actions";
import Closing from "./components/Closing";

export function generateMetadata() {
  return pageMetadata("/");
}

export default async function Home() {
  const market = await getMarket();
  const region = REGIONS[market];
  return <>
    <PageSchema path="/" />
    <Headline>
      <HeroCopy>{region.intro}</HeroCopy>
      <Actions />
    </Headline>
    <WorkRibbon />
    <ServicesOverview />
    <SelectedWork />
    <SearchExample market={market} photo={example(market).image} />
    <FaqSection path="/" items={HOME_FAQS} />
    <Closing />
  </>;
}
