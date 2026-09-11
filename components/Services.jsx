import { SERVICES } from "@/content/site";

export default function Services() {
  return (
    <section className="sec sec--paper" id="work">
      <div className="wrap">
        <h2 className="h2">Four ways I work a room</h2>
        <p className="sec__lede">
          Same skill underneath, four different jobs. Most events need more than one of them.
        </p>
      </div>

      {SERVICES.map(s => (
        <div
          key={s.id} id={`svc-${s.id}`}
          className={`svc${s.flip ? " svc--flip" : ""}${s.tall ? " svc--tall" : ""}`}
        >
          <figure className="svc__fig">
            <img
              src={`/images/${s.img}-1200.webp`}
              srcSet={`/images/${s.img}-700.webp 700w, /images/${s.img}-1200.webp 1200w`}
              sizes={s.tall ? "(max-width: 900px) 100vw, 40vw" : "(max-width: 900px) 100vw, 45vw"}
              width={s.w} height={s.h} loading="lazy" decoding="async" alt={s.alt}
            />
          </figure>
          <div className="svc__txt">
            <h3 className="svc__name">{s.name}</h3>
            <p className="svc__lede">{s.lede}</p>
            <p>{s.body}</p>
            <p className="svc__for">{s.forWho}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
