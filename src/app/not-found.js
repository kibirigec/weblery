import Link from "next/link";

export default function NotFound() {
  return <main className="global-padding py-40 min-h-[65vh]">
    <h1 className="text-display-m md:text-display-s mb-8">Page not found</h1>
    <p className="text-body mb-8">The page may have moved, or this project is not published yet.</p>
    <Link href="/" className="underline mr-8">Weblery home</Link>
    <Link href="/our-work" className="underline">Explore our work</Link>
  </main>;
}
