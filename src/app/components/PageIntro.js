import { Reveal } from "./Motion";

export default function PageIntro({ title, children, label }) {
  return <Reveal as="header" className="page-intro shell">
    {label && <div className="page-label">{label}</div>}
    <h1>{title}</h1>
    {children && <p>{children}</p>}
  </Reveal>;
}
