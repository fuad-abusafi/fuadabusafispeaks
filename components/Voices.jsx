import { TESTIMONIALS } from "@/content/site";

export default function Voices() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section className="sec sec--paper voices" aria-labelledby="voices-h">
      <div className="wrap">
        <p className="eyebrow">In their words</p>
        <h2 className="h2" id="voices-h">What people say<i className="stop" aria-hidden="true" /></h2>
        <div className="voices__list">
          {TESTIMONIALS.map(t => (
            <figure className="voice" key={t.name}>
              <blockquote>
                <p className="voice__q">“{t.quote}”</p>
                {t.ar && <p className="voice__ar" lang="ar" dir="rtl">«{t.ar}»</p>}
              </blockquote>
              <figcaption><b>{t.name}</b><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
