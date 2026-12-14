import Actions from "./Actions";

export default function Closing({ interest }) {
  return <section className="closing shell">
    <h2>What are you working on?</h2>
    <Actions interest={interest} />
  </section>;
}
