import { LEDGER, EVENT_TYPES, DATES, QUOTES } from "@/content/site";

export function Ledger() {
  return (
    <section className="sec sec--paper" id="proof">
      <div className="wrap">
        <h2 className="h2">The record</h2>
        <div className="ledger">
          {LEDGER.map(g => (
            <div className="ledger__grp" key={g.head}>
              <h3 className="ledger__head">{g.head}</h3>
              <ul>
                {g.items.map(i => (
                  <li key={i.t}><b>{i.t}</b><span>{i.m}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Events() {
  const up = DATES.filter(d => d.upcoming);
  const past = DATES.filter(d => !d.upcoming);
  const row = d => (
    <li key={d.title + d.date}>
      <b>{d.date}</b>
      <span>
        <b>{d.title}</b>{d.role ? ` — ${d.role}` : ""}
        {d.place && <><br />{d.place}</>}
      </span>
    </li>
  );

  return (
    <section className="sec sec--stage" id="events">
      <div className="wrap events">
        <div className="events__txt">
          <h2 className="h2 h2--light">Rooms I work</h2>
          <p className="sec__lede sec__lede--light">
            If your event has an audience, an agenda and a clock, I can help hold it together.
            These are the formats I have worked in or built for.
          </p>
          <ul className="chips">
            {EVENT_TYPES.map(t => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <figure className="events__fig">
          <img
            src="/images/rum-mc-orange-1200.webp"
            srcSet="/images/rum-mc-orange-700.webp 700w, /images/rum-mc-orange-1200.webp 1200w"
            sizes="(max-width: 900px) 100vw, 36vw" width={4000} height={4680}
            loading="lazy" decoding="async"
            alt="Fuad Abu Safi on the microphone in the RUM International Marathon race village, Wadi Rum"
          />
        </figure>
      </div>

      {DATES.length > 0 && (
        <div className="wrap">
          <div className="dates">
            {up.length > 0 && <><h3>Coming up</h3><ul>{up.map(row)}</ul></>}
            {past.length > 0 && <><h3>Recently</h3><ul>{past.map(row)}</ul></>}
          </div>
        </div>
      )}
    </section>
  );
}

export function Quotes() {
  if (!QUOTES.length) return null;
  return (
    <section className="sec sec--paper" id="voices">
      <div className="wrap">
        <h2 className="h2">What organisers say</h2>
        <div className="quotes">
          {QUOTES.map(q => (
            <figure className="quote" key={q.name + q.quote.slice(0, 12)}>
              <blockquote>{q.quote}</blockquote>
              <figcaption>
                <b>{q.name}</b>
                {[q.role, q.org].filter(Boolean).join(", ")}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
