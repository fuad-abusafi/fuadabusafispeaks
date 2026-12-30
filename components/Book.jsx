"use client";
import { useRef, useState } from "react";
import { SITE, SOCIAL } from "@/content/site";

const SERVICE_OPTS = ["MC or event host", "Keynote speaker", "Workshop facilitator",
  "Panel moderator", "Podcast or interview", "Media appearance", "Not sure yet"];
const TYPE_OPTS = ["Conference", "Corporate event", "Award ceremony", "University event",
  "Marathon, race or sports event", "Community event", "Online or hybrid event", "Other"];
const SIZE_OPTS = ["Under 50", "50 to 150", "150 to 500", "Over 500"];

const LABELS = [["name", "Name"], ["organisation", "Organisation"], ["email", "Email"],
  ["service", "Needs"], ["eventType", "Event type"], ["date", "Event date"], ["location", "Location"],
  ["audienceSize", "Audience size"], ["message", "About the event"]];

export default function Book() {
  const form = useRef(null);
  const [note, setNote] = useState("");
  const [bad, setBad] = useState([]);
  const [busy, setBusy] = useState(false);
  const [fallback, setFallback] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const el = form.current.elements;
    setFallback("");
    const missing = ["name", "email", "service"].filter(n => !el[n].value.trim());
    const wrongEmail = !missing.includes("email") && !el.email.validity.valid;
    setBad(wrongEmail ? [...missing, "email"] : missing);
    if (missing.length || wrongEmail) {
      setNote(missing.length
        ? "Add your name, email and what you need, and I'll take it from there."
        : "That email address doesn't look right. Check it, so I can reply to you.");
      el[missing[0] || "email"].focus();
      return;
    }
    if (el._honey.value) return;

    const data = {};
    const lines = [];
    LABELS.forEach(([k, label]) => {
      const v = el[k].value.trim();
      if (v) { data[k === "email" || k === "name" ? k : label] = v; lines.push(`${label}: ${v}`); }
    });
    const subject = `Booking request: ${el.service.value}, ${el.organisation.value.trim() || el.name.value.trim()}`;
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

    if (!SITE.formKey) {
      location.href = mailto;
      setNote("Opening your email app with the details filled in.");
      return;
    }

    setBusy(true);
    setNote("Sending…");
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 25000);
    try {
      const r = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: SITE.formKey, subject, from_name: "fuadspeaks.com booking form", ...data }),
        signal: stop.signal
      });
      const answer = await r.json();
      // The service can answer 200 without delivering, so read its own verdict.
      if (!r.ok || String(answer.success) !== "true") throw new Error(answer.message);
      form.current.reset();
      setNote("Thank you. Your request is with me, and I'll reply within two working days.");
    } catch {
      setNote("That didn't send, but nothing you typed is lost.");
      setFallback(mailto);
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  }

  const inv = n => (bad.includes(n) ? "true" : undefined);

  return (
    <section className="sec sec--ink" id="book">
      <div className="wrap book">
        <div className="book__intro">
          <p className="eyebrow eyebrow--light">Book or contact</p>
          <h2 className="h2 h2--light">Book Fuad<i className="stop" aria-hidden="true" /></h2>
          <p className="sec__lede sec__lede--light">
            Tell me about the room and I will tell you honestly whether I am the right person
            for it. I reply to every enquiry.
          </p>
          <ul className="book__facts">
            <li><b>Based in</b> Amman, Jordan. Available across the region and online.</li>
            <li><b>Languages</b> English and Arabic.</li>
            <li><b>Lead time</b> Two weeks is usually enough. Less, if it is a room I know.</li>
          </ul>
          <ul className="book__direct">
            <li>
              <b>Email</b>
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Speaking enquiry")}`}>{SITE.email}</a>
            </li>
            <li>
              <b>Phone</b>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <b>WhatsApp</b>
              <a href={SITE.whatsapp} target="_blank" rel="noopener">Message me on WhatsApp</a>
            </li>
            <li>
              <b>Instagram</b>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener">{SOCIAL.instagramHandle}</a>
            </li>
          </ul>
        </div>

        <form className="book__form" ref={form} onSubmit={submit} noValidate>
          <div className="f">
            <label htmlFor="f-name">Your name</label>
            <input id="f-name" name="name" type="text" autoComplete="name" aria-invalid={inv("name")} />
          </div>
          <div className="f">
            <label htmlFor="f-org">Organisation</label>
            <input id="f-org" name="organisation" type="text" autoComplete="organization" />
          </div>
          <div className="f">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={inv("email")} />
          </div>
          <div className="f">
            <label htmlFor="f-service">What do you need?</label>
            <select id="f-service" name="service" aria-invalid={inv("service")} defaultValue="">
              <option value="">Choose one</option>
              {SERVICE_OPTS.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="f">
            <label htmlFor="f-type">Event type</label>
            <select id="f-type" name="eventType" defaultValue="">
              <option value="">Choose one</option>
              {TYPE_OPTS.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="f">
            <label htmlFor="f-date">Event date</label>
            <input id="f-date" name="date" type="date" />
          </div>
          <div className="f">
            <label htmlFor="f-loc">Location</label>
            <input id="f-loc" name="location" type="text" placeholder="City, or &ldquo;online&rdquo;" />
          </div>
          <div className="f">
            <label htmlFor="f-size">Audience size</label>
            <select id="f-size" name="audienceSize" defaultValue="">
              <option value="">Choose one</option>
              {SIZE_OPTS.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="f f--wide">
            <label htmlFor="f-msg">Tell me about the event</label>
            <textarea id="f-msg" name="message" rows={5}
              placeholder="Who is in the room, what the event is for, and what you want people to leave with." />
          </div>
          <div className="f f--wide f--submit">
            <div className="f__hp" aria-hidden="true">
              <label htmlFor="f-honey">Leave this empty</label>
              <input id="f-honey" name="_honey" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <button className="btn btn--solid btn--big" type="submit" disabled={busy}>Send booking request</button>
            <p className="f__note" role="status">
              {note}
              {fallback && <> <a href={fallback}>Send it from your email app</a> or <a href={SITE.whatsapp} target="_blank" rel="noopener">message me on WhatsApp</a>.</>}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
