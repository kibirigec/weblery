import Flight from "./Flight";
import { Reveal } from "./Motion";
import Actions from "./Actions";

export default function Closing({ interest }) {
  return <Reveal as="section" className="closing shell">
    <Flight />
    <h2>What are you working on?</h2>
    <Actions interest={interest} />
  </Reveal>;
}
