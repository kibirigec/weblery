import Image from "next/image";
import { Clock3, UserRound, CalendarDays, MessageCircle, ArrowDownRight } from "lucide-react";
import { Reveal } from "./Motion";
import { ChatExample } from "./ServicesOverview";

const handoffs = {
  ug: ["Room request", "Two guests, double room", "Friday for two nights", "Confirm availability and the nightly rate."],
  us: ["Service request", "Oil change, 2021 Honda Civic", "Tomorrow at 9 AM", "Check the appointment and confirm the price."],
  ae: ["Table request", "Four guests, terrace seating", "Tomorrow at 8 pm", "Confirm the table and ask about dietary needs."],
};

export function AfterHours({ photo }) {
  return <section className="shell section after-hours">
    <Image src={photo} alt="" fill loading="eager" sizes="(max-width: 1500px) 90vw, 1440px" />
    <Reveal className="after-intro">
      <span><Clock3 size={20} /> 10:41 pm</span>
      <h2>Your team is off the clock.</h2>
      <p>Try a reply to see how an assistant gathers details or brings a person into the conversation. This demo stays on this page.</p>
    </Reveal>
    <ChatExample />
  </section>;
}

export function Handoff({ market }) {
  const [title, request, when, next] = handoffs[market];
  return <Reveal className="handoff" data-nosnippet="">
    <span>Sample handover <ArrowDownRight /></span>
    <h3>{title}</h3>
    <p><UserRound />{request}</p>
    <p><CalendarDays />{when}</p>
    <p><MessageCircle />{next}</p>
  </Reveal>;
}
