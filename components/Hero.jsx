import { CREDS, SITE, SOCIAL } from "@/content/site";

/* Split hero, per the brand book: solid ink on the left with the name, title
   line and themes; the photograph on the right with a hard edge and nothing
   laid over it, so no text ever sits on Fuad's face. */
export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero__body">
          <p className="hero__status">
            <span className="dot" aria-hidden="true" />
            Booking 2027: Amman, across the region and online
          </p>
          <h1 className="hero__name">
            <span className="rv"><span>Fuad</span></span>
            <span className="rv"><span>Abu Safi<i className="stop" aria-hidden="true" /></span></span>
          </h1>
          <p className="hero__roles">
            Keynote speaker<span className="ip" aria-hidden="true"> · </span>
            MC<span className="ip" aria-hidden="true"> · </span>Facilitator
          </p>
          <p className="themes">Leadership · Performance · Resilience</p>
          <p className="hero__lede">
            I keep a room together, from a conference stage to a desert start line at night,
            so the people in it leave having said something worth saying. I run long distances
            too, and that is where most of my talks come from.
          </p>
          <div className="hero__acts">
            <a className="btn btn--solid" href="#book">Book Fuad to speak</a>
            <a className="btn btn--ghost" href={SITE.whatsapp} target="_blank" rel="noopener">
              WhatsApp {SITE.phone}
            </a>
          </div>
          <p className="hero__ig">
            Follow on Instagram{" "}
            <a href={SOCIAL.instagram} target="_blank" rel="noopener">{SOCIAL.instagramHandle}</a>
          </p>
        </div>

        <picture className="hero__pic">
          <img
            src="/images/rum-mc-keffiyeh-1800.webp"
            srcSet="/images/rum-mc-keffiyeh-700.webp 700w, /images/rum-mc-keffiyeh-1200.webp 1200w, /images/rum-mc-keffiyeh-1800.webp 1800w"
            sizes="(max-width: 900px) 100vw, 50vw" width={3504} height={1682}
            fetchPriority="high" decoding="async"
            alt="Fuad Abu Safi laughing into the microphone while hosting the RUM International Marathon in Wadi Rum"
          />
        </picture>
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
