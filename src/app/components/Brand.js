import Link from "next/link";

export default function Brand({ onClick }) {
  return <Link onClick={onClick} className="brand" href="/" aria-label="Weblery home">
    <span aria-hidden="true" />Weblery
  </Link>;
}
