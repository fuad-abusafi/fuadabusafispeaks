import { HOSTED } from "@/content/site";

export default function Hosted() {
  return (
    <section className="sec sec--paper" id="hosted">
      <div className="wrap">
        <p className="eyebrow">On the mic</p>
        <h2 className="h2">Events I have hosted<i className="stop" aria-hidden="true" /></h2>
        <p className="sec__lede">
          Races, ceremonies and conferences where I held the microphone. Every one of them ran
          to time.
        </p>

        <div className="hosted">
          {HOSTED.map((e, i) => (
            <article className={`host${i === 0 ? " host--lead" : ""}`} key={e.name}>
              <figure className="host__fig">
                <img
                  src={`/images/${e.img}-1200.webp`}
                  srcSet={`/images/${e.img}-700.webp 700w, /images/${e.img}-1200.webp 1200w`}
                  sizes="(max-width: 900px) 100vw, 40vw" width={e.w} height={e.h}
                  loading="lazy" decoding="async" alt={e.alt}
                />
              </figure>
              <div className="host__txt">
                <p className="host__role">{e.role}</p>
                <h3 className="host__name">{e.name}</h3>
                <p className="host__meta">{e.when} · {e.where}</p>
                <p className="host__body">{e.body}</p>
                {e.clips && (
                  <div className="host__clips">
                    {e.clips.map(c => (
                      <figure className="host__wclip" key={c.src}>
                        <video controls preload="none" playsInline poster={c.poster}
                               width="960" height="540" aria-label={c.label}>
                          <source src={c.src} type="video/mp4" />
                          {c.captions && (
                            <track kind="captions" src={c.captions} srcLang="en" label="English" default />
                          )}
                        </video>
                        <figcaption>
                          <strong>{c.label}</strong>
                          <span>{c.note}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {e.clip && (
                  <figure className="host__clip">
                    <video controls preload="none" playsInline poster={e.clip.poster}
                           width="720" height="1280" aria-label={e.clip.label}>
                      <source src={e.clip.src} type="video/mp4" />
                    </video>
                    <figcaption>
                      <strong>{e.clip.label}</strong>
                      <span>{e.clip.note}</span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="hosted__cta">
          Hosting a race, a conference or a ceremony?{" "}
          <a href="#book">Tell me about it</a>.
        </p>
      </div>
    </section>
  );
}
