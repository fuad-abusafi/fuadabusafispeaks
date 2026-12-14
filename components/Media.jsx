"use client";
import { useState } from "react";
import { MEDIA } from "@/content/site";

function Player({ id, title }) {
  const [on, setOn] = useState(false);
  return on ? (
    <iframe
      className="media__frame"
      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
      allowFullScreen
    />
  ) : (
    <button className="vfr media__frame" type="button" onClick={() => setOn(true)} aria-label={`Play: ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
      <span className="vfr__play" aria-hidden="true" />
    </button>
  );
}

export default function Media() {
  return (
    <section className="sec sec--stage" id="media">
      <div className="wrap">
        <p className="eyebrow eyebrow--light">Radio, podcasts, panels and writing</p>
        <h2 className="h2 h2--light">In the media<i className="stop" aria-hidden="true" /></h2>
        <p className="sec__lede sec__lede--light">
          Radio and podcast conversations about running, pressure and speaking, and a panel for
          young founders.
        </p>

        <div className="media">
          {MEDIA.map(m => (
            <article className={`media__item${m.youtube ? " media__item--lead" : ""}`} key={m.title}>
              {m.youtube && <Player id={m.youtube} title={`${m.title} — ${m.outlet}`} />}
              <div className="media__txt">
                <p className="media__kind">{m.kind}</p>
                <h3 className="media__title">{m.title}</h3>
                <p className="media__outlet">{m.outlet}</p>
                <p className="media__note">{m.note}</p>
                {m.clips && (
                  <div className="media__clips">
                    {m.clips.map(c => (
                      <figure className="host__clip media__clip" key={c.src}>
                        <video controls preload="none" playsInline poster={c.poster}
                               width="720" height="1280" aria-label={c.label}>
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
                {m.links.length > 0 && (
                  <p className="media__links">
                    {m.links.map(([label, href]) => (
                      <a key={href} href={href} target="_blank" rel="noopener">{label}</a>
                    ))}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
