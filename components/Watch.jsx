"use client";
import { useState } from "react";
import { VIDEOS, SHORTS, YOUTUBE_CHANNEL } from "@/content/site";

/* A click-to-load facade. Nothing is requested from YouTube until a visitor
   presses play, so the page stays fast and sets no third-party cookies.
   The poster comes from Fuad's own photography rather than a YouTube thumbnail,
   which keeps the section on-brand and avoids a blocking external request. */
function Video({ v, featured, short }) {
  const [playing, setPlaying] = useState(false);
  const label = short ? v.title : `${v.title} — ${v.round}, ${v.year}`;

  return (
    <figure className={`vid${featured ? " vid--feat" : ""}${short ? " vid--short" : ""}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button className="vfr" type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${label}`}>
          <img
            src={short ? `/images/shorts/${v.id}.webp` : `/images/${v.poster}-1200.webp`}
            alt="" loading={featured ? "eager" : "lazy"} decoding="async"
          />
          <span className="vfr__play" aria-hidden="true" />
        </button>
      )}
      <figcaption>
        <h3 className="vid__title">{v.title}</h3>
        {!short && <p className="vid__round">{v.round}, {v.year}</p>}
        {v.note && <p className="vid__note">{v.note}</p>}
        {v.why && <p className="vid__why">{v.why}</p>}
      </figcaption>
    </figure>
  );
}

export default function Watch() {
  const list = VIDEOS.filter(v => v && v.id && !v.id.startsWith("PASTE")).slice(0, 6);

  return (
    <section className="sec sec--ink" id="watch">
      <div className="wrap">
        <h2 className="h2 h2--light">Watch Fuad in action</h2>
        <p className="sec__lede sec__lede--light">
          Start with the 90-second showreel. Below it are full contest speeches from the
          2025–2026 Toastmasters season: two from the district stage in Abu Dhabi, representing
          Division A, and one speech taken through the area and division rounds.
        </p>

        {list.length ? (
          <div className="vids vids--set">
            {list.map((v, i) => <Video key={v.id} v={v} featured={i === 0} />)}
          </div>
        ) : (
          <div className="setup">
            <h3>Add your videos here</h3>
            <p>
              This panel disappears the moment you add a video, and a featured player plus a row of
              supporting videos takes its place.
            </p>
            <ol>
              <li>Open <code>content/site.js</code>.</li>
              <li>Find the <code>VIDEOS</code> list.</li>
              <li>Paste the ID from your YouTube link — the part after <code>youtu.be/</code> — into <code>id</code>.</li>
              <li>Run <code>npm run build</code> and redeploy.</li>
            </ol>
          </div>
        )}

        {SHORTS.length > 0 && (
          <div className="shorts">
            <h3 className="shorts__h">Latest Shorts</h3>
            <div className="shorts__row">
              {SHORTS.map(v => <Video key={v.id} v={v} short />)}
            </div>
          </div>
        )}

        {YOUTUBE_CHANNEL && (
          <p className="watch__cta">
            <a className="btn btn--ghost btn--light" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener">
              Watch more on YouTube
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
