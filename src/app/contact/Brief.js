"use client";

import { motion } from "motion/react";
import { ease, Reveal, Swap, useQuiet } from "../components/Motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Globe, Layers, Mail } from "lucide-react";
import { useMarket } from "@/lib/market";
import { chatUrl } from "@/lib/whatsapp";
import { SERVICES, GOALS, briefMessage, validContact } from "@/config/enquiry";
import WhatsApp from "../components/WhatsApp";

const icons = { website: Globe, whatsapp: WhatsApp, both: Layers };

function DeliveryOptions({ data }) {
  const market = useMarket();
  const text = briefMessage(data);
  return <>
    <p>Open your draft and press send in WhatsApp or your email app.</p>
    <div className="brief-options">
      <a href={chatUrl(market, text)} target="_blank" rel="noopener noreferrer"><WhatsApp /> Open WhatsApp <ArrowRight /></a>
      <a href={`mailto:hello@weblery.com?subject=Project%20brief&body=${encodeURIComponent(text)}`}><Mail /> Open email <ArrowRight /></a>
    </div>
  </>;
}

export default function Brief({ initialService, direct }) {
  const quiet = useQuiet();
  const [direction, setDirection] = useState(1);
  const [step, setStep] = useState(initialService ? 2 : 1);
  const [service, setService] = useState(initialService);
  const [goal, setGoal] = useState("");
  const [note, setNote] = useState("");
  const [contact, setContact] = useState("");
  const [state, setState] = useState("idle");
  const title = useRef(null);
  const data = { service, goal, note, contact };

  function go(next) {
    setState("idle");
    setDirection(next > step ? 1 : -1);
    setStep(next);
    requestAnimationFrame(() => title.current?.focus());
  }

  async function send(event) {
    event.preventDefault();
    if (state === "sending") return;
    if (!validContact(contact)) { setState("invalid"); return; }
    setState("sending");
    try {
      const response = await fetch("/api/telegram", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), signal: AbortSignal.timeout(12000),
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      go(4);
    } catch {
      setState("failed");
    }
  }

  const details = <>
    <label htmlFor="note">Anything else? <span>Optional</span></label>
    <textarea id="note" rows={2} maxLength={500} placeholder="A link, a question or a few details"
      value={note} disabled={state === "sending"} onChange={event => setNote(event.target.value)} />
  </>;
  const questions = ["What do you need?", "What’s your main goal?", direct ? "Where can we reach you?" : "How would you like to send it?", "We’ve got your brief."];
  return (
    <Reveal className="brief">
      <div className="brief-progress">
        <div aria-hidden="true">
          {[1, 2, 3].map(i => <span key={i}>
            <motion.i initial={false} animate={{ scaleX: i <= step ? 1 : 0 }}
              transition={{ ease, duration: quiet ? 0 : 0.37 }} />
          </span>)}
        </div>
        {step <= 3 ? `Step ${step} of 3` : <Check aria-label="Sent" />}
      </div>
      <Swap key={step} direction={direction}>
        <h2 tabIndex={-1} ref={title}>{questions[step - 1]}</h2>
        {step === 1 && <div className="brief-options">
          {Object.entries(SERVICES).map(([key, label]) => {
            const Icon = icons[key];
            return <button key={key} onClick={() => {
              if (service !== key) setGoal("");
              setService(key); go(2);
            }}><Icon size={22} /> {label} <ArrowRight /></button>;
          })}
        </div>}
        {step === 2 && <>
          <p>{SERVICES[service]}</p>
          <div className="brief-options">
            {GOALS[service].map(item => <button key={item} onClick={() => { setGoal(item); go(3); }}>
              {item} <ArrowRight />
            </button>)}
          </div>
          <button className="brief-skip" onClick={() => { setGoal(""); go(3); }}>I’m still deciding</button>
        </>}
        {step === 3 && <>
          <p className="summary">{[SERVICES[service], goal].filter(Boolean).join(" · ")}</p>
          {direct && <form onSubmit={send}>
            <label htmlFor="reply">Email or phone number</label>
            <input id="reply" value={contact} type="text" required maxLength={160} autoCapitalize="none" autoCorrect="off"
              placeholder="you@company.com or +…" aria-invalid={state === "invalid"} disabled={state === "sending"}
              onChange={event => { setContact(event.target.value); setState("idle"); }} />
            {state === "invalid" && <p role="alert">Enter an email address or a phone number with 7 to 15 digits.</p>}
            {details}
            <button className="button ink" disabled={state === "sending"} type="submit">
              {state === "sending" ? "Sending…" : "Send my brief"} <ArrowRight />
            </button>
            <Link href="/privacy">Privacy policy</Link>
            {state === "failed" && <p role="alert">We couldn’t confirm delivery. Please try again or send your brief directly.</p>}
          </form>}
          {!direct && details}
          {(!direct || state === "failed") && <DeliveryOptions data={data} />}
        </>}
        {step === 4 && <>
          <p>Thanks for telling us about your project. We’ll reply using the contact details you gave us.</p>
          <Link href="/our-work" className="text-link">See our work <ArrowRight /></Link>
        </>}
        {step > 1 && step < 4 && <button className="brief-back" disabled={state === "sending"} onClick={() => go(step - 1)}>
          <ArrowLeft size={17} /> Back
        </button>}
      </Swap>
    </Reveal>
  );
}
