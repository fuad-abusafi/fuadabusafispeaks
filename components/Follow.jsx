import { SOCIAL } from "@/content/site";

const STRIP = ["trophies-two", "speaking-medal", "contest-dtac", "tedx-backdrop"];

export default function Follow() {
  return (
    <section className="sec sec--stage" id="follow">
      <div className="wrap ig">
        <div className="ig__txt">
          <h2 className="h2 h2--light">Follow the journey</h2>
          <p className="sec__lede sec__lede--light">
            Contest prep, workshop days, long runs before sunrise, and the occasional trophy.
            Posted as it happens.
          </p>
          <a className="btn btn--solid" href={SOCIAL.instagram} target="_blank" rel="noopener">
            {SOCIAL.instagramHandle}
          </a>
        </div>
        <div className="ig__strip" aria-hidden="true">
          {STRIP.map(s => (
            <img key={s} src={`/images/${s}-700.webp`} loading="lazy" decoding="async" alt="" />
          ))}
        </div>
      </div>
    </section>
  );
}
