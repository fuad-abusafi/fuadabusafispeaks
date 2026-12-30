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
  url: "https://www.fuadspeaks.com",
  email: "fuadspeaks1@gmail.com",
  phone: "+962 79 907 6684",
  phoneHref: "tel:+962799076684",
  whatsapp: "https://wa.me/962799076684",
  location: "Amman, Jordan",
  // The booking form is delivered to this inbox by FormSubmit (formsubmit.co, free,
  // no account). If SITE.email changes, change it here too and send one test: the
  // new inbox gets an "Activate Form" email that must be clicked once.
  // Leave it as "" and the form opens the visitor's own email app instead.
  // 30 Dec 2026: FormSubmit gave a server error, then timed out. Off until a live test arrives.
  // formEndpoint: "https://formsubmit.co/ajax/fuadspeaks1@gmail.com"
  formEndpoint: ""
};


/* ---------- 2. VIDEOS ----------------------------------------------------
   The FIRST video is the large featured player; the rest form the row below.
   `id` is the part of a YouTube link after youtu.be/ or watch?v=
   `published` is used for Google's video structured data — YYYY-MM-DD.
-------------------------------------------------------------------------- */
export const VIDEOS = [
  {
    id: "kmNeiIvQMG4",
    title: "Speaker showreel",
    round: "Keynotes, hosting, interviews and panels",
    year: "2026",
    note: "Ninety seconds from the District 105 stage in Abu Dhabi, the start line of the RUM International Marathon in Wadi Rum, and a panel on entrepreneurship.",
    why: "Short on time? Watch this one first.",
    published: "2026-12-30",
    poster: "showreel-cover"
  },
  {
    id: "GrXt__GKwwI",
    title: "Say It Wisely",
    round: "District 105 Annual Conference, Abu Dhabi",
    year: "2026",
    note: "Representing Division A at DTAC 2026, the District 105 Annual Conference, themed Connecting Minds.",
    why: "The biggest room I have spoken in, and the speech I would want an organiser to judge me on.",
    published: "2026-05-28",
    poster: "contest-dtac"
  },
  {
    id: "gQTdeKMCz-s",
    title: "The Cost of YES",
    round: "District 105, Area 4 International Speech Contest",
    year: "2026",
    note: "Where the speech started — the area round.",
    why: "The first outing of the material, before three months of rebuilding it.",
    published: "2026-05-28",
    poster: "speaking-gesture"
  },
  {
    id: "ok5GaMTDf-0",
    title: "The Cost of YES",
    round: "District 105, Division A Jordan",
    year: "2026",
    note: "The same speech at division level, tightened and re-timed.",
    why: "Watch it against the area round to see what changes between contests.",
    published: "2026-05-28",
    poster: "stage-walk"
  },
  {
    id: "I8GPPTvCqBg",
    title: "Table Topics Contest",
    round: "District 105 Annual Conference, Abu Dhabi",
    year: "2026",
    note: "An impromptu answer to the topic “Stories connect more powerfully than facts.”",
    why: "No script and no preparation: this is how I think on my feet.",
    published: "2026-05-28",
    poster: "hero-stage"
  }
];

/* The newest public Shorts. Written by site_sync.py in the YouTube Autopilot
   folder after each publishing day — do not edit shorts.json by hand. */
export { default as SHORTS } from "./shorts.json";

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
  strava: "https://strava.app.link/bFOKg5Hqg2b",
  itra: "https://itra.run/RunnerSpace/abusafi.fuad.6164941"
};


/* ==========================================================================
   PAGE COPY
   Edit the wording freely. The structure is used by the components.
   ========================================================================== */

export const CREDS = [
  { value: "RUM Marathon MC", label: "11th, 12th and 13th editions of the RUM International Marathon, Wadi Rum" },
  { value: "Race winner", label: "1st overall, 12th RUM International Marathon, 2025" },
  { value: "2:50:57", label: "Sub-three-hour debut, Valencia Marathon 2025" },
  { value: "First place", label: "Area 4 International Speech Contest, District 105" }
];

export const SERVICES = [
  {
    id: "mc",
    name: "MC and event host",
    lede: "Someone has to own the room between the sessions. That is the job.",
    body: "I run conferences, corporate events, award ceremonies and community nights. Opening the room. Introducing speakers properly. Covering the gap when the AV fails. Reading whether the audience needs energy or needs to breathe, and bringing the agenda back on time without anyone feeling rushed.",
    forWho: "Conferences, corporate events, award ceremonies, sports and community events",
    img: "rum-mc-stage", w: 3504, h: 1682,
    alt: "Fuad Abu Safi hosting the RUM International Marathon in Wadi Rum, microphone in hand among sponsor flags"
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
    body: "My speeches are written the way contest speeches are written: one message, earned through a story, rehearsed until the timing is exact. I have taken the same speech through the area and division rounds and on to the district stage, rebuilding it between each one. That is the discipline that arrives at a conference keynote or a university hall.",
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
    body: "Valencia. Months of training. And a body that had already decided otherwise. This is a story about the gap between determination and judgement, and how expensive it is to confuse the two — at kilometre thirty, and in every meeting where nobody wants to be the person who says stop. I took it to the district stage in Abu Dhabi, representing Division A.",
    forWho: "Conferences, corporate events, endurance and sports audiences",
    length: "20–40 minutes",
    video: "GrXt__GKwwI"
  },
  {
    title: "The Unfinished Finish Line",
    sub: "How a 50 km ultramarathon I was told I could not finish taught me to say yes",
    body: "I signed up for a 50 km ultramarathon before I was ready, and a friend who had run 100 km twice told me exactly that. I started running at 13, in a school race nobody trained me for, and a coach who saw something in me before I did. This is the story of that race and of the people who believe in you early: what it costs to say yes to a challenge, and what you find at the line.",
    forWho: "Sports and running events, schools and universities, youth and community audiences",
    length: "15–30 minutes"
  },
  {
    title: "From Listener to Motivator",
    sub: "What happens when the words that saved you become the words you say",
    body: "In 2020 I was going through a hard time, and I got through it by listening to other people speak. Somewhere along the way I stopped only listening. This talk is about the power of words to make people believe in a goal, and the step from being moved by a speaker to being the one at the front of the room.",
    forWho: "Conferences, universities, Toastmasters and communication programmes",
    length: "15–30 minutes"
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
      { t: "First place, Area 4 International Speech Contest", m: "District 105, 2025–2026" },
      { t: "Second place, Area 4 Evaluation Contest", m: "District 105, 2025" },
      { t: "Third place, Division A International Speech Contest", m: "Jordan and Palestine, 2025–2026" },
      { t: "Second place, Division A Table Topics Contest", m: "Jordan and Palestine, 2025–2026" },
      { t: "Represented Division A at DTAC 2026", m: "District 105 Annual Conference, Abu Dhabi. Theme: Connecting Minds" },
      { t: "Triple Crown Award", m: "Toastmasters International" }
    ]
  },
  {
    head: "Leadership",
    items: [
      { t: "President, New Horizons Toastmasters Club", m: "2026–2027, Area 4, Division A, Amman" },
      { t: "Vice President Public Relations", m: "New Horizons Toastmasters Club, 2025–2026" },
      { t: "Assistant Director for Club Growth", m: "District 105" }
    ]
  },
  {
    head: "Workshops and work",
    items: [
      { t: "The Power of Voice: Mastering Table Topics", m: "Workshop delivered online for Damascus Toastmasters Club" },
      { t: "The Art of Mentorship", m: "Educational session, New Horizons Toastmasters Club" },
      { t: "Panel speaker, Future Pathway", m: "Jordan Youth Innovation Forum with GAME" },
      { t: "Senior Performance Engineer", m: "QPros, Amman" },
      { t: "Co-founder, Dalil 180", m: "Tourism and hospitality" },
      { t: "MC, RUM International Marathon", m: "11th, 12th and 13th editions, Wadi Rum" },
      { t: "1st overall, 12th RUM International Marathon", m: "2025" },
      { t: "Valencia Marathon in 2:50:57, and a 50 km ultra", m: "Endurance running, 14+ races in four countries" },
      { t: "Dead2Red relay, Dead Sea to Aqaba", m: "Generations For Peace, 2026" }
    ]
  }
];

export const EVENT_TYPES = [
  "Conferences", "Corporate events", "Award ceremonies", "Panel discussions",
  "Workshops and training days", "University and student events", "Marathons, ultras and sports events",
  "Community and networking nights", "Formal ceremonies", "Galas and product launches", "Online and hybrid events",
  "Podcasts and interviews", "Media appearances"
];

export const GALLERY = [
  { img: "ecotrail-crowd",    w: 5184, h: 3456, tags: ["events", "endurance"],     alt: "Fuad Abu Safi, microphone raised, leading runners in a cheer at the Jordan Eco Trail Race" },
  { img: "ecotrail-lifted",   w: 4284, h: 5712, tags: ["events", "endurance"],     alt: "Runners lifting Fuad Abu Safi, microphone in hand, under the finish arch of the Jordan Eco Trail Race" },
  { img: "panel-stage",       w: 1980, h: 3520, tags: ["events"],                  alt: "Fuad Abu Safi speaking on a panel, his name and portrait on the screen behind him" },
  { img: "ecotrail-briefing", w: 3456, h: 5184, tags: ["events"],                  alt: "Fuad Abu Safi reading the race briefing to runners at the Jordan Eco Trail Race" },
  { img: "ecotrail-cheer",     w: 1080, h: 1920, tags: ["events", "endurance"], alt: "Fuad Abu Safi shouting with joy in a selfie with finishers at the Jordan Eco Trail Race" },
  { img: "ecotrail-startline", w: 2160, h: 3840, tags: ["events", "endurance"], alt: "Runners with arms raised under the start arch of the Jordan Eco Trail Race" },
  { img: "ecotrail-onmic",     w: 1080, h: 1920, tags: ["events"], alt: "Fuad Abu Safi on the microphone among runners at the Jordan Eco Trail Race" },
  { img: "rum-2025-win",      w: 1920, h: 1080, tags: ["endurance"],               alt: "Fuad Abu Safi arms wide under the race clock after winning the 12th RUM International Marathon" },
  { img: "race-valencia-finisher", w: 1050, h: 1400, tags: ["endurance"],          alt: "Fuad Abu Safi with his medal at the Valencia Marathon finish" },
  { img: "race-alula-podium", w: 1600, h: 1066, tags: ["endurance"],               alt: "Fuad Abu Safi on the third step of the podium at the AlUla Ultra Trail" },
  { img: "race-pyramids",     w: 900,  h: 1200, tags: ["endurance"],               alt: "Fuad Abu Safi racing past the Giza pyramids at the Marakez Pyramids Half Marathon" },
  { img: "race-rum-desert",   w: 2400, h: 1000, tags: ["endurance"],               alt: "Fuad Abu Safi running across the Wadi Rum desert with camels behind" },
  { img: "race-valencia-flag",  w: 1918, h: 2878, tags: ["endurance"],           alt: "Fuad Abu Safi running down the Valencia Marathon finish straight with a flag across his shoulders" },
  { img: "race-alula-joy",      w: 2997, h: 1983, tags: ["endurance"],           alt: "Fuad Abu Safi shouting with joy, arms wide and medal on, after the AlUla Ultra Trail" },
  { img: "race-rum-medal",      w: 2560, h: 1706, tags: ["endurance"],           alt: "Fuad Abu Safi laughing with his medal and arms wide in the Wadi Rum race village" },
  { img: "race-ecotrail-climb", w: 1440, h: 1440, tags: ["endurance"],           alt: "Fuad Abu Safi leading two runners up a rocky climb at the Jordan Eco Trail Race" },
  { img: "race-ecotrail-mic",   w: 4000, h: 6000, tags: ["events", "endurance"], alt: "Fuad Abu Safi still in his race bib, smiling with a microphone in hand at the Jordan Eco Trail Race" },
  { img: "race-pyramids-jump",  w: 2268, h: 4032, tags: ["endurance"],           alt: "Fuad Abu Safi leaping in the air in front of the Giza pyramids in his race bib" },
  { img: "race-pyramids-flag",  w: 2048, h: 1365, tags: ["endurance"],           alt: "Fuad Abu Safi holding a flag over his head as he runs to the finish of the Marakez Pyramids Half Marathon" },
  { img: "rum-mc-keffiyeh",   w: 3504, h: 1682, tags: ["events", "endurance"],     alt: "Fuad Abu Safi smiling into the microphone while hosting the RUM International Marathon in Wadi Rum" },
  { img: "rum-mc-yellow",     w: 4000, h: 4680, tags: ["events", "endurance"],     alt: "Fuad Abu Safi briefing runners through a microphone at the RUM International Marathon" },
  { img: "rum-fist",          w: 3504, h: 1682, tags: ["events", "endurance"],     alt: "Fuad Abu Safi celebrating with runners in the RUM International Marathon race village" },
  { img: "d2r-night",         w: 4000, h: 5100, tags: ["endurance"],               alt: "Fuad Abu Safi in a relay vest at night during the Dead2Red relay" },
  { img: "rum-mc-orange",     w: 4000, h: 4680, tags: ["events", "endurance"],     alt: "Fuad Abu Safi on the microphone in the Wadi Rum race village" },
  { img: "d2r-finish",        w: 5025, h: 3231, tags: ["endurance"],               alt: "The Dead2Red relay team crossing the finish arch in Aqaba" },
  { img: "rum-night-mic",     w: 4000, h: 4680, tags: ["events", "endurance"],     alt: "Fuad Abu Safi hosting the night start of the RUM International Marathon" },
  { img: "rum-runners",       w: 3504, h: 1682, tags: ["events", "endurance"],     alt: "Runners celebrating at Jabal Rum Camp after the RUM International Marathon" },
  { img: "rum-interview",     w: 4160, h: 4867, tags: ["events"],                  alt: "Fuad Abu Safi speaking to the press at the RUM International Marathon" },
  { img: "rum-portrait",      w: 2336, h: 2733, tags: ["portraits", "endurance"],  alt: "Portrait of Fuad Abu Safi laughing in a Bedouin tent in Wadi Rum" },
  { img: "rum-group",         w: 8192, h: 3934, tags: ["events", "endurance"],     alt: "Runners and organisers of the 13th RUM International Marathon with their trophies" },
  { img: "rum13-shoulders",       w: 4000, h: 6000, tags: ["events", "endurance"], alt: "Fuad Abu Safi, microphone raised, celebrating with runners as one is lifted onto a friend's shoulders at the 13th RUM International Marathon" },
  { img: "rum13-mc-laugh",        w: 4000, h: 6000, tags: ["events", "endurance"], alt: "Fuad Abu Safi laughing as he hands the microphone to a runner in Wadi Rum" },
  { img: "rum13-podium-hosts",    w: 2336, h: 2488, tags: ["events", "endurance"], alt: "Fuad Abu Safi pointing out the next winner from the host's podium at the 13th RUM International Marathon awards" },
  { img: "rum13-finish-keffiyeh", w: 6000, h: 4000, tags: ["events", "endurance"], alt: "Fuad Abu Safi interviewing a finisher in a keffiyeh at the 13th RUM International Marathon" },
  { img: "rum13-finisher-hug",    w: 3840, h: 5760, tags: ["events", "endurance"], alt: "Fuad Abu Safi, microphone in hand, with his arm around a runner at the finish in Wadi Rum" },
  { img: "rum13-finisher-medal",  w: 3504, h: 2336, tags: ["events", "endurance"], alt: "Fuad Abu Safi, microphone in hand, with a medal-wearing finisher of the 13th RUM International Marathon" },
  { img: "rum13-bus",             w: 4000, h: 6000, tags: ["events", "endurance"], alt: "Fuad Abu Safi on the microphone at the front of a runners' bus on the way to Wadi Rum" },
  { img: "rum13-night-bw",        w: 2336, h: 3504, tags: ["events", "endurance"], alt: "Black and white photograph of Fuad Abu Safi speaking into a microphone at night in Wadi Rum" },
  { img: "hero-stage",        w: 3700, h: 2519, tags: ["speaking"],                alt: "Fuad Abu Safi addressing an audience from a darkened stage" },
  { img: "contest-dtac",      w: 4000, h: 6000, tags: ["speaking", "toastmasters"], alt: "Fuad Abu Safi on stage as contestant number four at the District 105 Annual Conference" },
  { img: "speaking-gesture",  w: 3227, h: 2572, tags: ["speaking"],                alt: "Fuad Abu Safi mid-speech, gesturing to make a point" },
  { img: "speaking-medal",    w: 2624, h: 3936, tags: ["speaking", "endurance"],   alt: "Fuad Abu Safi holding a marathon medal out to the audience during a speech" },
  { img: "speech-arms-wide",  w: 1600, h: 1200, tags: ["speaking", "toastmasters"], alt: "Fuad Abu Safi with his arms open to the audience during the International Speech Contest at the District 105 Annual Conference in Abu Dhabi" },
  { img: "dtac-recognition",  w: 1280, h: 854,  tags: ["toastmasters", "events"],   alt: "Fuad Abu Safi receiving his contestant certificate at the District 105 Annual Conference in Abu Dhabi" },
  { img: "trophy-plaque",     w: 2268, h: 4032, tags: ["toastmasters"],             alt: "Fuad Abu Safi in a three-piece suit holding a contest trophy and an award plaque" },
  { img: "club-trophies",     w: 1280, h: 960,  tags: ["toastmasters"],             alt: "Fuad Abu Safi with fellow Toastmasters holding their contest trophies" },
  { img: "panel-discussion",  w: 1600, h: 1066, tags: ["events"],                  alt: "Fuad Abu Safi on a panel of five speakers" },
  { img: "stage-walk",        w: 4032, h: 3024, tags: ["speaking", "events"],      alt: "Fuad Abu Safi crossing the stage while hosting" },
  { img: "speech-lookout",    w: 1600, h: 1200, tags: ["speaking", "toastmasters"], alt: "Fuad Abu Safi shading his eyes and looking into the distance as he acts out a moment in his contest speech in Abu Dhabi" },
  { img: "trophy-division",   w: 2268, h: 4032, tags: ["toastmasters"],            alt: "Fuad Abu Safi holding a contest trophy beside a Toastmasters Division A banner for Jordan and Palestine" },
  { img: "audience-applause", w: 3936, h: 2624, tags: ["events"],                  alt: "Fuad Abu Safi applauding among delegates at a conference dinner" },
  { img: "dtac-backdrop",     w: 6000, h: 4000, tags: ["events", "toastmasters"],  alt: "Fuad Abu Safi at the District Toastmasters Annual Conference 2026 backdrop in Abu Dhabi" },
  { img: "trophies-two",      w: 2268, h: 4032, tags: ["toastmasters"],            alt: "Fuad Abu Safi holding two contest trophies" },
  { img: "speech-wave",       w: 1600, h: 1200, tags: ["speaking", "toastmasters"], alt: "Fuad Abu Safi waving mid-speech on the red stage of the District 105 International Speech Contest" },
  { img: "tedx-backdrop",     w: 4000, h: 6000, tags: ["events", "portraits"],     alt: "Fuad Abu Safi at a TEDx event backdrop" },
  { img: "portrait-studio",   w: 4429, h: 6227, tags: ["portraits"],               alt: "Studio portrait of Fuad Abu Safi in a checked jacket" },
  { img: "portrait-headshot", w: 3232, h: 4525, tags: ["portraits"],               alt: "Formal headshot of Fuad Abu Safi" },
  { img: "portrait-keffiyeh",    w: 4000, h: 6000, tags: ["portraits", "endurance"], alt: "Fuad Abu Safi in a keffiyeh cap, smiling in profile in Wadi Rum" },
  { img: "portrait-desk",        w: 3024, h: 4032, tags: ["portraits"],              alt: "Fuad Abu Safi in a suit and glasses at his desk, chin on his hand" },
  { img: "portrait-desert",      w: 3120, h: 4160, tags: ["portraits", "endurance"], alt: "Fuad Abu Safi standing on the sand of Wadi Rum with the desert camp behind him" },
  { img: "portrait-grey-suit",   w: 4000, h: 6000, tags: ["portraits"],              alt: "Fuad Abu Safi smiling in a grey three-piece suit" },
  { img: "portrait-rum-glasses", w: 4000, h: 6000, tags: ["portraits", "events"],    alt: "Fuad Abu Safi laughing in glasses and an organiser's shirt on the way to the RUM International Marathon" },
  { img: "portrait-denim",       w: 4000, h: 6000, tags: ["portraits"],              alt: "Fuad Abu Safi in a denim shirt, hands in pockets, smiling" }
];

/* ---------- ENDURANCE ---------------------------------------------------
   The RUM International Marathon section. Update NEXT_RACE each year.
-------------------------------------------------------------------------- */
export const RUM = {
  url: "https://maasafatmarathon.com",
  nextRace: {
    name: "14th RUM International Marathon",
    dates: "29–30 October 2027",
    detail: "Day one: 100 km from Petra to Wadi Rum. Day two: 21 km, 10 km and a 5 km walk."
  }
};

export const ENDURANCE = [
  { value: "RUM 11–13", label: "MC of the RUM International Marathon in Wadi Rum, three editions running" },
  { value: "500–1,000", label: "Runners and spectators per edition, from around 20 countries" },
  { value: "AR · EN", label: "Live interviews with elite runners, first-timers and organisers, in both languages" },
  { value: "Dead2Red", label: "Relay from the Dead Sea to Aqaba, 2026, as a runner" }
];

/* ---------- EVENTS HOSTED -------------------------------------------------
   Every event Fuad has hosted as MC. Add a block per event; `img` is any
   filename from public/images. The first one is shown large.
-------------------------------------------------------------------------- */
export const HOSTED = [
  {
    name: "RUM International Marathon",
    role: "Master of Ceremonies",
    when: "11th, 12th and 13th editions, 2024–2026",
    where: "Wadi Rum, Jordan",
    body: "Two days of race programme for 500 to 1,000 runners and spectators from about 20 countries: the night start, race announcements, live bilingual interviews at the finish, sponsor recognition and the awards ceremony, all to time.",
    img: "rum-mc-yellow", w: 4000, h: 4680,
    alt: "Fuad Abu Safi briefing runners through a microphone at the RUM International Marathon",
    clips: [
      {
        src: "/video/rum13-on-the-mic.mp4",
        poster: "/video/rum13-on-the-mic.webp",
        label: "On the mic at the 13th RUM International Marathon",
        note: "1½ minutes: the night start, the first finisher, and what runners, ambassadors and HRH Princess Basma said. English captions."
      },
      {
        src: "/video/rum13-keep-moving.mp4",
        poster: "/video/rum13-keep-moving.webp",
        captions: "/video/rum13-keep-moving.en.vtt",
        label: "Take a sip and keep moving",
        note: "16 seconds, at the first water station"
      },
      {
        src: "/video/rum13-why-i-joined.mp4",
        poster: "/video/rum13-why-i-joined.webp",
        captions: "/video/rum13-why-i-joined.en.vtt",
        label: "Why I joined",
        note: "17 seconds, in Wadi Rum"
      }
    ]
  },
  {
    name: "Jordan EcoTrail Race",
    role: "Event host",
    when: "2025 and 2026 editions",
    where: "Amman, Jordan",
    body: "Stage host for a trail race held under the patronage of Princess Sumaya bint El Hassan: race briefings, live updates, finish-line celebrations and protocol for a royal guest. I have raced it too.",
    img: "ecotrail-mc", w: 3648, h: 3430,
    alt: "Fuad Abu Safi speaking into a microphone as host of the 5th Jordan Eco Trail Race",
    clip: {
      src: "/video/ecotrail-every-finisher.mp4",
      poster: "/video/ecotrail-every-finisher.webp",
      label: "Why I host it: everyone who finishes is a winner",
      note: "40 seconds, in Arabic with subtitles"
    }
  }
];

/* ---------- RACE RESULTS ------------------------------------------------- */
export const RESULTS = [
  { race: "12th RUM International Marathon", year: "2025", dist: "21.1 km", time: "1:33:08", place: "1st overall" },
  { race: "Valencia Marathon", year: "2025", dist: "42.2 km", time: "2:50:57", place: "First marathon, sub-3" },
  { race: "AlUla Ultra Trail, Elephant Rock", year: "2025", dist: "23 km", time: "1:47:36", place: "3rd overall" },
  { race: "Petra Desert Half Marathon", year: "2025", dist: "25 km trail", time: "2:03:19", place: "4th overall" },
  { race: "Ayla Red Sea Half Marathon", year: "2024", dist: "21.1 km", time: "1:19:15", place: "Personal best" },
  { race: "Marakez Pyramids Half Marathon, Egypt", year: "2024", dist: "21.1 km", time: "1:21:27", place: "4th in age group" }
];

/* ---------- MEDIA, PODCASTS AND PANELS ----------------------------------- */
export const MEDIA = [
  {
    kind: "Radio interview",
    title: "Running Beyond Limits in the Heart of Wadi Rum",
    outlet: "Bliss 104.3, Rise & Shine with Dana Tarawneh, November 2026",
    note: "A morning-show conversation after the 13th RUM International Marathon: the runners who came from around the world, the endurance stories from race night, and the plan for a 100 km race from Petra to Wadi Rum in 2027.",
    youtube: "wpUXvsFUYkg",
    links: [["Watch on YouTube", "https://youtu.be/wpUXvsFUYkg"]]
  },
  {
    kind: "Podcast",
    title: "From Jordan's Roads to Valencia's Finish Line",
    outlet: "Sunday Runday The Podcast, episode 34",
    note: "Endurance running, mental resilience and what it took to break three hours in a first marathon.",
    youtube: "njXav47uhRw",
    links: [["Listen on Spotify", "https://open.spotify.com/episode/3gk6ShP32Rd9Ybn0VfkmSO"],
            ["Watch on YouTube", "https://youtu.be/njXav47uhRw"]]
  },
  {
    kind: "Panel",
    title: "Future Pathway",
    outlet: "Jordan Youth Innovation Forum (JYIF), with GAME",
    note: "Panel speaker for young entrepreneurs on market validation and data-driven decisions, representing Daleel 180. The message: don't be emotional about your idea. Listen to the market and face reality as it is.",
    clips: [
      {
        src: "/video/panel-not-emotional.mp4",
        poster: "/video/panel-not-emotional.webp",
        captions: "/video/panel-not-emotional.en.vtt",
        label: "One piece of advice: don't be emotional about your idea",
        note: "42 seconds, Arabic with English captions"
      },
      {
        src: "/video/panel-learn-to-sell.mp4",
        poster: "/video/panel-learn-to-sell.webp",
        captions: "/video/panel-learn-to-sell.en.vtt",
        label: "A founder doesn't know everything: I had to learn to sell",
        note: "39 seconds, Arabic with English captions"
      },
      {
        src: "/video/panel-test-the-market.mp4",
        poster: "/video/panel-test-the-market.webp",
        captions: "/video/panel-test-the-market.en.vtt",
        label: "Let the market tell you: find the audience that needs it",
        note: "18 seconds, Arabic with English captions"
      }
    ],
    links: []
  },
  {
    kind: "Article",
    title: "First Marathon, Sub-3, and a Message",
    outlet: "Substack",
    note: "The story of the Valencia debut, written for the running community.",
    links: [["Read on Substack", "https://open.substack.com/pub/fuadabusafi/p/first-marathon-sub-3-and-a-message"]]
  }
];

export const FILTERS = [
  { key: "all", label: "Everything" },
  { key: "speaking", label: "On stage" },
  { key: "events", label: "Events and panels" },
  { key: "toastmasters", label: "Toastmasters" },
  { key: "endurance", label: "Endurance and RUM" },
  { key: "portraits", label: "Portraits" }
];

/* ---------- TESTIMONIALS --------------------------------------------------
   Words people said on camera, transcribed from the RUM 13 footage.
   `ar` is the original Arabic when the quote was spoken in Arabic.
-------------------------------------------------------------------------- */
export const TESTIMONIALS = [
  {
    quote: "Fuad is the one who motivated me, and the one who encouraged me to come and take part.",
    ar: "أنت اللي حفزتني، وأنت اللي شجعتني أني آجي أشارك",
    name: "Sanaa Badarneh",
    role: "Three-time HYROX World Championships competitor. Ran the 10 km at the 13th RUM International Marathon"
  },
  {
    quote: "Thank you, Fuad, for being always supportive.",
    name: "Coach Fahad Al-Abri",
    role: "Omani runner and ambassador of the 13th RUM International Marathon, interviewed by Fuad at the finish"
  }
];
