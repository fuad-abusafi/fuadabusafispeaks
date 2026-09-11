"use client";
import { useState } from "react";
import { TOPICS } from "@/content/site";

export default function Topics() {
  const [open, setOpen] = useState(null);

  return (
    <section className="sec sec--paper" id="topics">
      <div className="wrap">
        <h2 className="h2">Talks I give</h2>
        <p className="sec__lede">
          Every one of these is built on something that actually happened. Two of them you can watch
          above. Each can be cut to a twenty-minute slot or opened out into a workshop.
        </p>

        <ul className="topics">
          {TOPICS.map((t, i) => (
            <li className="topic" key={t.title}>
              <button
                className="topic__btn"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="topic__head">
                  <span className="topic__title">{t.title}</span>
                  <span className="topic__sub">{t.sub}</span>
                </span>
                <span className="topic__sign" aria-hidden="true" />
              </button>
              {open === i && (
                <div className="topic__panel">
                  <p>{t.body}</p>
                  <p className="topic__meta">
                    <b>Best for</b> {t.forWho}<br />
                    <b>Length</b> {t.length}
                    {t.video && (
                      <>
                        <br /><b>Watch it</b>{" "}
                        <a href="#watch">See this talk in the video section</a>
                      </>
                    )}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
