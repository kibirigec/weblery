import Link from "next/link";
import PageIntro from "./components/PageIntro";

export const metadata = { title: "Page not found | Weblery" };

export default function NotFound() {
  return <div className="section">
    <PageIntro label="404" title={["Page", "not found."]}>This page may have moved, or the project hasn’t been published yet.</PageIntro>
    <div className="actions"><Link href="/" className="button ink">Back home</Link><Link href="/our-work" className="button light">Our work</Link></div>
  </div>;
}
