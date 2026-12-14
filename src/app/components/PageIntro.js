export default function PageIntro({ title, children, label }) {
  return <header className="page-intro shell">
    {label && <div className="page-label">{label}</div>}
    <h1>{title}</h1>
    {children && <p>{children}</p>}
  </header>;
}
