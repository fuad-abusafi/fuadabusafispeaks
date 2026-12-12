import { SOCIAL } from "@/content/site";

const STRIP = ["rum-mc-yellow", "d2r-night", "contest-dtac", "rum-portrait"];

export default function Follow() {
  return (
    <section className="sec sec--stage" id="follow">
      <div className="wrap ig">
        <div className="ig__txt">
          <p className="eyebrow eyebrow--light">Instagram</p>
          <h2 className="h2 h2--light">Follow the journey<i className="stop" aria-hidden="true" /></h2>
          <p className="sec__lede sec__lede--light">
            New speaking reels every week: stage moments, MC clips from Wadi Rum, contest prep
            and long runs before sunrise. Posted as it happens.
          </p>
          <a className="btn btn--solid btn--big" href={SOCIAL.instagram} target="_blank" rel="noopener">
            Follow {SOCIAL.instagramHandle}
          </a>
        </div>
        <a className="ig__strip" href={SOCIAL.instagram} target="_blank" rel="noopener"
           aria-label={`Open ${SOCIAL.instagramHandle} on Instagram`}>
          {STRIP.map(s => (
            <img key={s} src={`/images/${s}-700.webp`} loading="lazy" decoding="async" alt="" />
          ))}
        </a>
      </div>
    </section>
  );
}
