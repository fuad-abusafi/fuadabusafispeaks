import { ENDURANCE, RUM, RESULTS, SOCIAL } from "@/content/site";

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
        <h2 className="h2 h2--light">I race<i className="stop" aria-hidden="true" /></h2>
        <p className="sec__lede sec__lede--light">
          Fourteen-plus races across Jordan, Spain, Saudi Arabia and Egypt since 2024, on road
          and trail. When I talk about pressure and limits on stage, this is where it comes from.
        </p>
      </div>

      <div className="wrap ath">
        <figure className="ath__win">
          {pic("rum-2025-win", 1920, 1080,
            "Fuad Abu Safi with his arms wide under the race clock after winning the 12th RUM International Marathon",
            "(max-width: 900px) 100vw, 58vw")}
          <figcaption>Winning the 12th RUM International Marathon, Wadi Rum, 2025. Still from the finish-line video.</figcaption>
        </figure>
        <div className="ath__res">
          <table className="res">
            <caption className="sr">Selected race results</caption>
            <thead><tr><th scope="col">Race</th><th scope="col">Time</th><th scope="col">Result</th></tr></thead>
            <tbody>
              {RESULTS.map(r => (
                <tr key={r.race}>
                  <th scope="row">{r.race}<span>{r.year} · {r.dist}</span></th>
                  <td>{r.time}</td>
                  <td>{r.place}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ath__links">
            {SOCIAL.strava && <a href={SOCIAL.strava} target="_blank" rel="noopener">Training on Strava</a>}
            {SOCIAL.itra && <a href={SOCIAL.itra} target="_blank" rel="noopener">ITRA runner profile</a>}
          </p>
        </div>
        <div className="ath__strip">
          {pic("race-valencia-finisher", 1050, 1400, "Fuad Abu Safi with his medal at the Valencia Marathon finish", "(max-width: 900px) 50vw, 24vw")}
          {pic("race-alula-podium", 1600, 1066, "Fuad Abu Safi on the podium in third place at the AlUla Ultra Trail", "(max-width: 900px) 50vw, 24vw")}
          {pic("race-pyramids", 900, 1200, "Fuad Abu Safi racing past the Giza pyramids", "(max-width: 900px) 50vw, 24vw")}
          {pic("race-rum-desert", 2400, 1000, "Fuad Abu Safi running across the Wadi Rum desert", "(max-width: 900px) 50vw, 24vw")}
        </div>
      </div>

      <div className="wrap run__intro">
        <p className="eyebrow eyebrow--light">Race MC</p>
        <h2 className="h2 h2--light">Then I host the race<i className="stop" aria-hidden="true" /></h2>
        <p className="sec__lede sec__lede--light">
          For three editions I have been the MC of the RUM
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
