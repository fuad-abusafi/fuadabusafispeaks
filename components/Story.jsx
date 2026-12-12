export default function Story() {
  return (
    <section className="sec sec--stage" id="story">
      <div className="wrap story">
        <h2 className="h2 h2--light">Why I speak</h2>

        <div className="story__grid">
          <div className="story__col">
            <p className="story__drop">
              My job is to break things on purpose. As a performance engineer I put software under
              load until it fails, and then I write down exactly where it gave way and why. I have
              been doing it for years. It is a strange kind of training: you stop asking whether
              something works and start asking how much it can take.
            </p>
            <p>
              Running found me the same question in a different body. First a few kilometres. Then
              half marathons. Then full ones, including a start line in Valencia that I had trained
              months for and that did not go the way it was supposed to. Somewhere around kilometre
              thirty, with everything in me arguing, I learned the difference between determination
              and judgement — a difference I had been measuring in systems for years without ever
              applying it to myself.
            </p>
            <p>
              Speaking came last, and it came badly at first. I joined Toastmasters expecting to
              pick up a technique. What I found was the same test again: a room, a clock, a limit,
              and nowhere to hide. The first speeches were rough. So I did what I do with a failing
              system. I measured. I found where it broke — pace collapsing at the emotional moments,
              breath running out on the line that mattered most — and I worked on that specific
              thing rather than on being generally more confident.
            </p>
          </div>

          <figure className="story__fig story__fig--a">
            <img
              src="/images/portrait-studio-1200.webp"
              srcSet="/images/portrait-studio-700.webp 700w, /images/portrait-studio-1200.webp 1200w"
              sizes="(max-width: 900px) 100vw, 34vw" width={4429} height={6227}
              loading="lazy" decoding="async"
              alt="Studio portrait of Fuad Abu Safi in a checked jacket"
            />
          </figure>

          <div className="story__col story__col--b">
            <p>
              That is the method behind &ldquo;The Cost of Yes&rdquo;, the speech I carried through
              area and division rounds of the 2025–2026 season, rebuilt between every contest, with
              the recordings on this page for anyone to compare. It is what I brought to
              New Horizons Toastmasters Club in Amman as Vice President Public Relations and then as
              President for 2026–2027, and to District 105 as Assistant Director for Club Growth. And it is why,
              in May 2026, I was standing on a stage in Abu Dhabi, representing Division A at the
              District 105 conference, Connecting Minds.
            </p>
            <p>
              Along the way something shifted. I stopped enjoying the winning part most. What I
              actually wanted was the moment a nervous member finishes their first speech and looks
              up — the moment someone finds out they have more room than they thought. That is why I
              now build workshops instead of only speeches, and why I take a microphone at other
              people&apos;s events rather than only my own.
            </p>
            <p className="story__end">
              So: why do I speak? Because I spend my working life finding out where things break,
              and I would rather help people find their limits on purpose, in a room where it is
              safe to, than by accident at kilometre thirty.
            </p>
          </div>

          <figure className="story__fig story__fig--b">
            <img
              src="/images/trophy-division-1200.webp"
              srcSet="/images/trophy-division-700.webp 700w, /images/trophy-division-1200.webp 1200w"
              sizes="(max-width: 900px) 100vw, 28vw" width={2268} height={4032}
              loading="lazy" decoding="async"
              alt="Fuad Abu Safi holding a contest trophy beside a Toastmasters Division A banner for Jordan and Palestine"
            />
          </figure>
        </div>

        <figure className="story__wide">
          <img
            src="/images/audience-applause-1800.webp"
            srcSet="/images/audience-applause-700.webp 700w, /images/audience-applause-1200.webp 1200w, /images/audience-applause-1800.webp 1800w"
            sizes="100vw" width={3936} height={2624} loading="lazy" decoding="async"
            alt="Fuad Abu Safi applauding among delegates at a conference dinner in Abu Dhabi"
          />
          <figcaption>District 105 Annual Conference, Abu Dhabi, May 2026.</figcaption>
        </figure>
      </div>
    </section>
  );
}
