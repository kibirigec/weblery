import { pageMetadata } from "@/lib/seo";
import PageIntro from "../components/PageIntro";
import PageSchema from "../components/PageSchema";
import { WorkGrid } from "../components/Work";
import Closing from "../components/Closing";

export function generateMetadata() {
  return pageMetadata("/our-work");
}

export default function Work() {
  return <>
    <PageSchema path="/our-work" />
    <PageIntro title={["Our work"]}>Explore the websites we’ve designed for stays, shops, restaurants and more.</PageIntro>
    <WorkGrid />
    <Closing />
  </>;
}
