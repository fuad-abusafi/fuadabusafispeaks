import localFont from "next/font/local";
import { SITE, VIDEOS, SHORTS, SERVICES, TOPICS, SOCIAL, YOUTUBE_CHANNEL } from "@/content/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo-var.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  fallback: ["Helvetica Neue", "Arial", "sans-serif"]
});

const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-var.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/newsreader-var-italic.woff2", weight: "200 800", style: "italic" }
  ],
  display: "swap",
  variable: "--font-newsreader",
  fallback: ["Georgia", "Times New Roman", "serif"]
});

const TITLE = "Fuad Abu Safi — Keynote Speaker, MC and Facilitator in Amman, Jordan";
const DESC =
  "Fuad Abu Safi is a keynote speaker, MC and facilitator based in Amman, Jordan, and the MC of the " +
  "RUM International Marathon in Wadi Rum. Contest-tested speaking, event hosting and workshop " +
  "facilitation in English and Arabic, for conferences, corporate, sports and university events.";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: TITLE,
    template: "%s | Fuad Abu Safi Speaks"
  },
  description: DESC,
  applicationName: "Fuad Abu Safi Speaks",
  authors: [{ name: "Fuad Abu Safi", url: SITE.url }],
  creator: "Fuad Abu Safi",
  keywords: [
    "Fuad Abu Safi",
    "Fuad Abu Safi speaker",
    "Fuad Abu Safi MC",
    "Fuad Abu Safi facilitator",
    "Fuad Abu Safi Speaks",
    "Jordan speaker",
    "Jordan motivational speaker",
    "Jordan MC",
    "Jordan event host",
    "Jordan facilitator",
    "Jordan public speaker",
    "Amman conference host",
    "Arabic English MC Middle East",
    "RUM International Marathon MC",
    "Wadi Rum marathon",
    "endurance athlete speaker Jordan"
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    siteName: "Fuad Abu Safi Speaks",
    title: "Fuad Abu Safi — Keynote Speaker, MC and Facilitator",
    description:
      "I keep a room together, so the people in it leave having said something worth saying. " +
      "Booking conferences, corporate events and workshops across Jordan and the region.",
    url: SITE.url,
    locale: "en_US",
    firstName: "Fuad",
    lastName: "Abu Safi",
    images: [
      {
        url: "/images/rum-mc-keffiyeh-1200.webp",
        width: 1200,
        height: 576,
        alt: "Fuad Abu Safi hosting the RUM International Marathon in Wadi Rum"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fuad Abu Safi — Keynote Speaker, MC and Facilitator",
    description: "Keynote speaker, MC and facilitator based in Amman, Jordan. English and Arabic.",
    images: ["/images/rum-mc-keffiyeh-1200.webp"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 }
  },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] }
};

export const viewport = {
  themeColor: "#12100D",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

/* Structured data. Person and ProfessionalService help Google understand who
   Fuad is and what he sells. VideoObject makes the contest speeches eligible
   for video rich results — that is the single biggest SEO win on this page,
   because "Fuad Abu Safi" searches should surface footage, not just text. */
function jsonLd() {
  const sameAs = [SOCIAL.instagram, SOCIAL.youtube, SOCIAL.linkedin, SOCIAL.strava].filter(Boolean);

  const person = {
    "@type": "Person",
    "@id": `${SITE.url}/#fuad`,
    name: "Fuad Abu Safi",
    alternateName: "فؤاد أبو صافي",
    givenName: "Fuad",
    familyName: "Abu Safi",
    url: `${SITE.url}/`,
    image: `${SITE.url}/images/portrait-studio-1200.webp`,
    jobTitle: ["Keynote Speaker", "Master of Ceremonies", "Facilitator"],
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    description:
      "Keynote speaker, MC and facilitator based in Amman, Jordan. MC of the RUM International " +
      "Marathon, endurance runner, President of New Horizons Toastmasters Club and a contest " +
      "speaker in Toastmasters District 105.",
    knowsLanguage: ["en", "ar"],
    knowsAbout: [...TOPICS.map((t) => t.title), "Event hosting", "Endurance running"],
    address: { "@type": "PostalAddress", addressLocality: "Amman", addressCountry: "JO" },
    worksFor: { "@type": "Organization", name: "QPros" },
    memberOf: { "@type": "Organization", name: "Toastmasters International" },
    sameAs
  };

  const service = {
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#service`,
    name: "Fuad Abu Safi Speaks",
    url: `${SITE.url}/`,
    image: `${SITE.url}/images/rum-mc-keffiyeh-1200.webp`,
    email: SITE.email,
    telephone: SITE.phone,
    provider: { "@id": `${SITE.url}/#fuad` },
    areaServed: [
      { "@type": "Country", name: "Jordan" },
      { "@type": "Place", name: "Middle East" },
      { "@type": "VirtualLocation", name: "Online" }
    ],
    availableLanguage: ["English", "Arabic"],
    makesOffer: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.lede }
    }))
  };

  const videos = [...VIDEOS, ...SHORTS].map((v) => ({
    "@type": "VideoObject",
    name: v.round ? `${v.title} — ${v.round}, ${v.year}` : v.title,
    description: v.note,
    uploadDate: v.published,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`],
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    publisher: { "@type": "Person", name: "Fuad Abu Safi", url: SITE.url },
    creator: { "@id": `${SITE.url}/#fuad` }
  }));

  const site = {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: "Fuad Abu Safi Speaks",
    url: `${SITE.url}/`,
    inLanguage: "en",
    about: { "@id": `${SITE.url}/#fuad` },
    publisher: { "@id": `${SITE.url}/#fuad` }
  };

  return { "@context": "https://schema.org", "@graph": [person, service, site, ...videos] };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${newsreader.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.youtube-nocookie.com" />
        <link rel="dns-prefetch" href="https://i.ytimg.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
        />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
