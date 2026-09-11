/* ==========================================================================
   FUAD ABU SAFI SPEAKS — CONTENT
   --------------------------------------------------------------------------
   This is the only file you need for routine updates. Save it, run
   `npm run build`, redeploy. Nothing else has to be touched.

     1. SITE     — domain, contact, form destination
     2. VIDEOS   — YouTube videos for "Watch Fuad in action"
     3. QUOTES   — testimonials from event organisers
     4. DATES    — upcoming and past speaking engagements
     5. SOCIAL   — profile links
   Below those, the page copy itself (services, talks, the record).
   ========================================================================== */


/* ---------- 1. SITE ------------------------------------------------------ */
export const SITE = {
  url: "https://fuadabusafispeaks.com",      // change if you use another domain
  email: "hello@fuadabusafispeaks.com",      // <-- REPLACE with your real address
  location: "Amman, Jordan",
  // Leave formEndpoint as "" and the booking form opens the visitor's email app
  // with every field filled in. For emailed submissions, create a free form at
  // https://formspree.io and paste the endpoint URL here.
  formEndpoint: ""
};


/* ---------- 2. VIDEOS ----------------------------------------------------
   The FIRST video is the large featured player; the rest form the row below.
   `id` is the part of a YouTube link after youtu.be/ or watch?v=
   `published` is used for Google's video structured data — YYYY-MM-DD.
-------------------------------------------------------------------------- */
export const VIDEOS = [
  {
    id: "GrXt__GKwwI",
    title: "Say It Wisely",
    round: "District 105 Annual Conference, Abu Dhabi",
    year: "2026",
    note: "The International Speech Contest, delivered on the district stage in Abu Dhabi.",
    why: "The biggest room I have spoken in, and the speech I would want an organiser to judge me on.",
    published: "2026-05-10",
    poster: "contest-dtac"
  },
  {
    id: "gQTdeKMCz-s",
    title: "The Cost of YES",
    round: "District 105, Area 4 International Speech Contest",
    year: "2026",
    note: "Where the speech started — the area round.",
    why: "The first outing of the material, before three months of rebuilding it.",
    published: "2026-03-01",
    poster: "speaking-gesture"
  },
  {
    id: "ok5GaMTDf-0",
    title: "The Cost of YES",
    round: "District 105, Division A Jordan",
    year: "2026",
    note: "The same speech at division level, tightened and re-timed.",
    why: "Watch it against the area round to see what changes between contests.",
    published: "2026-04-01",
    poster: "stage-walk"
  },
  {
    // NOTE: this link had the same title as the one above. Retitle the `round`
    // and `note` lines to say what makes it different, or delete this whole
    // block (from the { to the }) to remove it from the site.
    id: "I8GPPTvCqBg",
    title: "The Cost of YES",
    round: "District 105, Division A Jordan",
    year: "2026",
    note: "A second recording from the division contest.",
    why: "A different angle on the same performance.",
    published: "2026-04-01",
    poster: "hero-stage"
  }
];

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@FuadAbuSafiSpeaks";


/* ---------- 3. QUOTES ----------------------------------------------------
   Real quotes only. The section stays hidden while this is empty, which is
   better than filler. Ask for one by email right after each event.
-------------------------------------------------------------------------- */
export const QUOTES = [
  // { quote: "…", name: "Full Name", role: "Head of Events", org: "Organisation" }
];


/* ---------- 4. DATES ----------------------------------------------------- */
export const DATES = [
  // { date: "May 2026", title: "District 105 Annual Conference",
  //   role: "International Speech Contest", place: "Abu Dhabi, UAE", upcoming: false }
];


/* ---------- 5. SOCIAL ---------------------------------------------------- */
export const SOCIAL = {
  instagram: "https://www.instagram.com/fuadabusafispeaks/",
  instagramHandle: "@fuadabusafispeaks",
  youtube: YOUTUBE_CHANNEL,
  linkedin: "",   // optional — paste your LinkedIn profile URL
  strava: ""      // optional
};


/* ==========================================================================
   PAGE COPY
   Edit the wording freely. The structure is used by the components.
   ========================================================================== */

export const CREDS = [
  { value: "First place", label: "Area 4 International Speech Contest, District 105" },
  { value: "Division and district", label: "International Speech Contest, through to Abu Dhabi" },
  { value: "President", label: "New Horizons Toastmasters Club, Amman" },
  { value: "English and Arabic", label: "Hosting and facilitating in both" }
];

export const SERVICES = [
  {
    id: "mc",
    name: "MC and event host",
    lede: "Someone has to own the room between the sessions. That is the job.",
    body: "I run conferences, corporate events, award ceremonies and community nights. Opening the room. Introducing speakers properly. Covering the gap when the AV fails. Reading whether the audience needs energy or needs to breathe, and bringing the agenda back on time without anyone feeling rushed.",
    forWho: "Conferences, corporate events, award ceremonies, sports and community events",
    img: "stage-walk", w: 4032, h: 3024,
    alt: "Fuad Abu Safi walking the stage mid-sentence while hosting an event"
  },
  {
    id: "facilitator",
    name: "Facilitator",
    lede: "A workshop is not a talk with the chairs in a circle.",
    body: "I design and run sessions where the participants do the work: structured group activity, panel moderation that keeps panellists honest and to time, and discussion that draws out the quiet half of the room. In person or on Zoom, in English or in Arabic.",
    forWho: "Team workshops, leadership programmes, panel discussions, online and hybrid sessions",
    img: "panel-discussion", w: 1600, h: 1066, flip: true,
    alt: "Fuad Abu Safi seated on a panel with four other speakers under stage lights"
  },
  {
    id: "speaker",
    name: "Speaker",
    lede: "Contest-tested material, built to survive a real audience.",
    body: "My speeches are written the way contest speeches are written: one message, earned through a story, rehearsed until the timing is exact. I have taken the same speech through area, division and district rounds, rebuilding it between each one. That is the discipline that arrives at a conference keynote or a university hall.",
    forWho: "Conferences, corporate away-days, universities, professional associations, youth events",
    img: "speaking-gesture", w: 3227, h: 2572,
    alt: "Fuad Abu Safi speaking on stage with an open-handed gesture toward the audience"
  },
  {
    id: "keynotes",
    name: "Keynotes on pressure",
    lede: "I test software to find the point where it breaks. Then I go and run marathons.",
    body: "My keynotes come out of that overlap. Not slogans about mindset — specific stories about load, limits, judgement, and the moments where you have to decide whether to push or to stop. People get something they can argue with on the drive home.",
    forWho: "Leadership offsites, engineering and quality teams, endurance and sports events",
    img: "speaking-medal", w: 2624, h: 3936, flip: true, tall: true,
    alt: "Fuad Abu Safi on stage holding up a marathon finisher medal"
  }
];

export const TOPICS = [
  {
    title: "The Cost of Yes",
    sub: "What saying yes to everything actually charges you",
    body: "The speech I took through three contest rounds in 2026. Every role I hold started as something I agreed to before I was ready, and that has been the making of me — but yes is never free, and most people never work out what they are paying. This is the honest version, including the parts that cost more than they were worth.",
    forWho: "Conferences, corporate events, universities, early-career and youth audiences",
    length: "20–35 minutes",
    video: "gQTdeKMCz-s"
  },
  {
    title: "Say It Wisely",
    sub: "A marathon that did not go to plan, and the cost of pushing through",
    body: "Valencia. Months of training. And a body that had already decided otherwise. This is a story about the gap between determination and judgement, and how expensive it is to confuse the two — at kilometre thirty, and in every meeting where nobody wants to be the person who says stop. I took it to the district stage in Abu Dhabi.",
    forWho: "Conferences, corporate events, endurance and sports audiences",
    length: "20–40 minutes",
    video: "GrXt__GKwwI"
  },
  {
    title: "The Breaking Point",
    sub: "What stress-testing software taught me about people under load",
    body: "My job is to push systems until they fail, then report exactly where and why. Teams do the same thing to themselves without noticing, and without the report. This talk gives an audience a language for their own limits — load, capacity, the difference between a slow system and a broken one — and a way to see the failure coming.",
    forWho: "Leadership teams, engineering and quality organisations, high-pressure workplaces",
    length: "35–45 minutes, keynote or workshop"
  },
  {
    title: "From Comfort Zone to Finish Line",
    sub: "Endurance, translated for people who do not run",
    body: "Distance running is not about being tough. It is a repeatable relationship with discomfort, built one unremarkable session at a time. I translate what that actually looks like — the training block, the taper, the bad week — into terms a team can use on a long project.",
    forWho: "Corporate away-days, university events, wellness and sports programmes",
    length: "30–45 minutes"
  },
  {
    title: "The Power of Five Minutes",
    sub: "Why the short speech is the hard one",
    body: "Five minutes is long enough to lose a room and short enough that every sentence has to earn its place. This takes an audience through how a five-minute speech is really built, and why the constraint makes people better communicators than any amount of stage time.",
    forWho: "Professional associations, universities, communication and leadership programmes",
    length: "30 minutes, or 90 minutes as a workshop"
  }
];

export const LEDGER = [
  {
    head: "Contest record",
    items: [
      { t: "First place, Area 4 International Speech Contest", m: "District 105" },
      { t: "Division A International Speech Contest", m: "Jordan and Palestine" },
      { t: "International Speech Contest, District 105 Annual Conference", m: "Abu Dhabi, 2026" },
      { t: "Table Topics Contest, English", m: "District 105 Annual Conference, Abu Dhabi, 2026" },
      { t: "Triple Crown Award", m: "Toastmasters International" }
    ]
  },
  {
    head: "Leadership",
    items: [
      { t: "President, New Horizons Toastmasters Club", m: "Area 4, Division A, Amman" },
      { t: "Vice President Public Relations", m: "New Horizons Toastmasters Club" },
      { t: "Assistant Director for Club Growth", m: "District 105" }
    ]
  },
  {
    head: "Workshops and work",
    items: [
      { t: "The Power of Voice: Mastering Table Topics", m: "Workshop delivered online for Damascus Toastmasters Club" },
      { t: "Leadership and mentorship workshops", m: "New Horizons Toastmasters Club" },
      { t: "Senior Performance Engineer", m: "QPros, Amman" },
      { t: "Co-founder, Dalil 180", m: "Tourism and hospitality" },
      { t: "Marathon finisher, including Valencia", m: "Endurance running" }
    ]
  }
];

export const EVENT_TYPES = [
  "Conferences", "Corporate events", "Award ceremonies", "Panel discussions",
  "Workshops and training days", "University and student events", "Marathons and sports events",
  "Community and networking nights", "Formal ceremonies", "Online and hybrid events",
  "Podcasts and interviews", "Media appearances"
];

export const GALLERY = [
  { img: "hero-stage",        w: 3700, h: 2519, tags: ["speaking"],                alt: "Fuad Abu Safi addressing an audience from a darkened stage" },
  { img: "contest-dtac",      w: 4000, h: 6000, tags: ["speaking", "toastmasters"], alt: "Fuad Abu Safi on stage as contestant number four at the District 105 Annual Conference" },
  { img: "speaking-gesture",  w: 3227, h: 2572, tags: ["speaking"],                alt: "Fuad Abu Safi mid-speech, gesturing to make a point" },
  { img: "speaking-medal",    w: 2624, h: 3936, tags: ["speaking", "endurance"],   alt: "Fuad Abu Safi holding a marathon medal out to the audience during a speech" },
  { img: "panel-discussion",  w: 1600, h: 1066, tags: ["events"],                  alt: "Fuad Abu Safi on a panel of five speakers" },
  { img: "stage-walk",        w: 4032, h: 3024, tags: ["speaking", "events"],      alt: "Fuad Abu Safi crossing the stage while hosting" },
  { img: "trophy-division",   w: 2268, h: 4032, tags: ["toastmasters"],            alt: "Fuad Abu Safi holding a contest trophy beside a Toastmasters Division A banner for Jordan and Palestine" },
  { img: "audience-applause", w: 3936, h: 2624, tags: ["events"],                  alt: "Fuad Abu Safi applauding among delegates at a conference dinner" },
  { img: "dtac-backdrop",     w: 6000, h: 4000, tags: ["events", "toastmasters"],  alt: "Fuad Abu Safi at the District Toastmasters Annual Conference 2026 backdrop in Abu Dhabi" },
  { img: "trophies-two",      w: 2268, h: 4032, tags: ["toastmasters"],            alt: "Fuad Abu Safi holding two contest trophies" },
  { img: "tedx-backdrop",     w: 4000, h: 6000, tags: ["events", "portraits"],     alt: "Fuad Abu Safi at a TEDx event backdrop" },
  { img: "portrait-studio",   w: 4429, h: 6227, tags: ["portraits"],               alt: "Studio portrait of Fuad Abu Safi in a checked jacket" },
  { img: "portrait-headshot", w: 3232, h: 4525, tags: ["portraits"],               alt: "Formal headshot of Fuad Abu Safi" }
];

export const FILTERS = [
  { key: "all", label: "Everything" },
  { key: "speaking", label: "On stage" },
  { key: "events", label: "Events and panels" },
  { key: "toastmasters", label: "Toastmasters" },
  { key: "endurance", label: "Endurance" },
  { key: "portraits", label: "Portraits" }
];
