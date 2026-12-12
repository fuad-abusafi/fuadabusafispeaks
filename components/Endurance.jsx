import { ENDURANCE, RUM } from "@/content/site";

const pic = (name, w, h, alt, sizes, eager) => (
  <img
    src={`/images/${name}-1200.webp`}
    srcSet={`/images/${name}-700.webp 700w, /images/${name}-1200.webp 1200w, /images/${name}-1800.webp 1800w`}
    sizes={sizes} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" alt={alt}
  />
);

export default function Endurance() {
  return (
    <section className="sec sec--ink" id="endurance">
      <div className="wrap">
        <p className="eyebrow eyebrow--light">Endurance athlete</p>
        <h2 className="h2 h2--light">The voice of the RUM Marathon<i className="stop" aria-hidden="true" /></h2>
        <p className="sec__lede sec__lede--light">
          I run, and I host the race. For three editions I have been the MC of the RUM
          International Marathon in Wadi Rum: the night start under head torches, the race
          village, the finish line and the awards. Runners hear a voice that has done the
          distance too.
        </p>
      </div>

      <div className="wrap run">
        <figure className="run__a">
          {pic("rum-night-mic", 4000, 4680,
            "Fuad Abu Safi hosting the night start of the RUM International Marathon in Wadi Rum",
            "(max-width: 900px) 100vw, 30vw")}
        </figure>
        <figure className="run__b">
          {pic("rum-start-line", 3840, 2160,
            "Runners with head torches under the start arch of the RUM International Marathon at night",
            "(max-width: 900px) 100vw, 62vw")}
          <figcaption>Night start, 13th RUM International Marathon, November 2026. Still from the race film.</figcaption>
        </figure>
        <figure className="run__c">
          {pic("rum-finish-interview", 3840, 2160,
            "Fuad Abu Safi interviewing a runner at the RUM International Marathon finish in Wadi Rum",
            "(max-width: 900px) 100vw, 31vw")}
        </figure>
        <figure className="run__d">
          {pic("d2r-night", 4000, 5100,
            "Fuad Abu Safi in a relay vest during the Dead2Red relay from the Dead Sea to Aqaba",
            "(max-width: 900px) 100vw, 30vw")}
        </figure>
        <figure className="run__e">
          {pic("rum-fist", 3504, 1682,
            "Fuad Abu Safi celebrating with runners in the RUM International Marathon race village",
            "(max-width: 900px) 100vw, 31vw")}
        </figure>
      </div>

      <div className="wrap">
        <dl className="run__facts">
          {ENDURANCE.map(f => (
            <div key={f.value}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>

        <div className="run__next">
          <div>
            <p className="run__next-k">Next on the line</p>
            <p className="run__next-name">{RUM.nextRace.name}, {RUM.nextRace.dates}</p>
            <p className="run__next-d">{RUM.nextRace.detail}</p>
          </div>
          <a className="btn btn--solid" href="#book">Book Fuad for your race</a>
        </div>
      </div>
    </section>
  );
}
