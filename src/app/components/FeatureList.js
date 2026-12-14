import { Reveal } from "./Motion";

export default function FeatureList({ items }) {
  return <div className="feature-list">
    {items.map(([Icon, title, description]) => (
      <Reveal as="article" className="feature-card" key={title}>
        <Icon aria-hidden="true" />
        <div>
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
      </Reveal>
    ))}
  </div>;
}
