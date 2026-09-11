import { CREDS } from "@/content/site";

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <picture className="hero__pic">
          <source
            media="(max-width: 820px)"
            srcSet="/images/hero-stage-tall-700.webp 700w, /images/hero-stage-tall-1200.webp 1200w, /images/hero-stage-tall-1800.webp 1800w"
            sizes="100vw"
          />
          <img
            src="/images/hero-stage-1800.webp"
            srcSet="/images/hero-stage-700.webp 700w, /images/hero-stage-1200.webp 1200w, /images/hero-stage-1800.webp 1800w"
            sizes="100vw" width={3700} height={2519}
            fetchPriority="high" decoding="async"
            alt="Fuad Abu Safi speaking on a darkened stage, one hand open toward the audience"
          />
        </picture>

        <div className="hero__body">
          <p className="hero__status">
            <span className="dot" aria-hidden="true" />
            Booking events for 2026 — Amman and across the region
          </p>
          <h1 className="hero__name">
            <span className="rv"><span>Fuad</span></span>
            <span className="rv"><span>Abu Safi</span></span>
          </h1>
          <p className="hero__roles">MC. Facilitator. Speaker.</p>
          <p className="hero__lede">
            I keep a room together — through the agenda, the overrun, the silence after a hard
            question — so the people in it leave having said something worth saying.
          </p>
          <div className="hero__acts">
            <a className="btn btn--solid" href="#book">Book Fuad</a>
            <a className="btn btn--ghost" href="#watch">Watch Fuad in action</a>
          </div>
        </div>
      </section>

      <section className="creds" aria-label="Credentials">
        <dl className="creds__grid">
          {CREDS.map(c => (
            <div className="cred" key={c.value}>
              <dt>{c.value}</dt>
              <dd>{c.label}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
