"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { GALLERY, FILTERS } from "@/content/site";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [idx, setIdx] = useState(null);

  const shown = useMemo(
    () => GALLERY.filter(g => filter === "all" || g.tags.includes(filter)),
    [filter]
  );

  const move = useCallback(
    n => setIdx(i => (i === null ? null : (i + n + shown.length) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (idx === null) return;
    const onKey = e => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [idx, move]);

  const active = idx === null ? null : shown[idx];

  return (
    <>
      <section className="sec sec--paper" id="gallery">
        <div className="wrap">
          <h2 className="h2">See the room</h2>
          <p className="sec__lede">Stage, panel, contest, finish line.</p>
          <div className="filters" role="tablist" aria-label="Filter photographs">
            {FILTERS.map(f => (
              <button
                key={f.key} role="tab" aria-selected={filter === f.key}
                onClick={() => { setFilter(f.key); setIdx(null); }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {shown.map((g, i) => (
            <figure
              className="cell" key={g.img} role="button" tabIndex={0}
              onClick={() => setIdx(i)}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setIdx(i); }
              }}
            >
              <img
                src={`/images/${g.img}-700.webp`} width={g.w} height={g.h}
                loading="lazy" decoding="async" alt={g.alt}
              />
            </figure>
          ))}
        </div>
      </section>

      {active && (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Photograph viewer"
             onClick={e => { if (e.target === e.currentTarget) setIdx(null); }}>
          <button className="lb__x" aria-label="Close viewer" onClick={() => setIdx(null)} />
          <button className="lb__nav lb__prev" aria-label="Previous photograph" onClick={() => move(-1)} />
          <img className="lb__img" src={`/images/${active.img}-1800.webp`} alt={active.alt}
               onError={e => { e.currentTarget.src = `/images/${active.img}-1200.webp`; }} />
          <button className="lb__nav lb__next" aria-label="Next photograph" onClick={() => move(1)} />
        </div>
      )}
    </>
  );
}
