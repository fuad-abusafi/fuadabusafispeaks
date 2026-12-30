# Fuad Abu Safi Speaks

Next.js 15 (App Router) with static export. Builds to a plain folder of HTML, CSS and
JavaScript, so it runs on Vercel, Netlify, Cloudflare Pages or GitHub Pages with no server.

```bash
npm install      # once
npm run dev      # preview at http://localhost:3000
npm run build    # writes the finished site to /out
```

---

## Put it live

### Vercel — best fit, since this is a Next.js app

1. Push this folder to a GitHub repository.
2. Go to <https://vercel.com/new> and import it.
3. Vercel detects Next.js automatically. Click Deploy. Nothing to configure.
4. Every future `git push` redeploys the site by itself.

```bash
git init && git add -A && git commit -m "Site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/fuadabusafispeaks.git
git push -u origin main
```

### Netlify or Cloudflare Pages

Connect the same repository. Build command `npm run build`, publish directory `out`.
Or skip Git entirely: run `npm run build` locally and drag the `out` folder onto
<https://app.netlify.com/drop>.

### GitHub Pages

Run `npm run build`, then publish the `out` folder. `trailingSlash: true` is already set,
which is what GitHub Pages needs.

---

## Connect fuadabusafispeaks.com

1. Buy the domain (Cloudflare Registrar, Namecheap or Porkbun — about 10–15 USD a year).
2. In Vercel: **Settings → Domains → Add**. Follow the DNS instructions it gives you.
3. HTTPS is issued automatically and free.

If you use a different domain, change one line — `SITE.url` in `content/site.js`. Every
canonical URL, Open Graph tag, sitemap entry and piece of structured data reads from it.

---

## Do this before you share the link

The contact email is `SITE.email` in `content/site.js` (fuadspeaks1@gmail.com). The booking form goes to
the same inbox through `SITE.formEndpoint`. If the email changes, change both and activate the new inbox once.

---

## Everything you'll want to change

All of it lives in **`content/site.js`**. Change it, run `npm run build`, redeploy.

### Add or reorder videos

```js
{
  id: "GrXt__GKwwI",                  // the part after youtu.be/
  title: "Say It Wisely",
  round: "District 105 Annual Conference, Abu Dhabi",
  year: "2026",
  note: "One sentence on what this is.",
  why: "One sentence on why an organiser should watch it.",
  published: "2026-05-10",            // YYYY-MM-DD, used by Google
  poster: "contest-dtac"              // any filename from public/images
}
```

The **first video in the list is the large featured player**; the rest form the row below.
Three to six total is right — more slows the page and dilutes the strongest one.
Reordering the list reorders the page.

To delete a video, remove its whole `{ … }` block including the trailing comma.

### Add a testimonial

```js
export const QUOTES = [
  { quote: "…", name: "Full Name", role: "Head of Events", org: "Organisation" }
];
```

The section is hidden entirely while this is empty, which is better than filler. Ask for one
by email straight after every event, while it's fresh.

### Add a speaking engagement

```js
export const DATES = [
  { date: "May 2026", title: "District 105 Annual Conference",
    role: "International Speech Contest", place: "Abu Dhabi, UAE", upcoming: false }
];
```

`upcoming: true` files it under "Coming up", `false` under "Recently".

### Add photos

1. Resize to **1800px on the longest side**, save as WebP at quality 78.
   Free tool: <https://squoosh.app> — drag in, pick WebP, download.
2. Make a 700px version the same way.
3. Name them `something-1800.webp` and `something-700.webp`, put both in `public/images/`.
4. Add an entry to `GALLERY` in `content/site.js`:

```js
{ img: "something", w: 3000, h: 2000, tags: ["speaking"],
  alt: "Describe what is happening in the photo" }
```

Valid `tags`: `speaking`, `events`, `toastmasters`, `endurance`, `portraits`. An image can
have several. Always write a real `alt` — it matters for blind visitors and for Google.

### Change service descriptions or talk topics

`SERVICES` and `TOPICS` in the same file. Plain text, edit freely.

---

## Booking form

By default, submitting opens the visitor's email app with every field filled in. That works
everywhere and costs nothing.

For emailed submissions instead: create a free form at <https://formspree.io> (50 a month on
the free plan) and paste the endpoint URL into `SITE.formEndpoint`.

---

## What's already done for SEO

- Title, description, canonical URL, keywords and full Open Graph and Twitter card metadata,
  generated from `content/site.js` via the Next.js Metadata API.
- **`Person` structured data** — name in English and Arabic, job titles, languages, location,
  club membership, and links to your Instagram and YouTube.
- **`ProfessionalService` structured data** — your four services as offers, areas served,
  languages, so you can appear for "MC Jordan" style searches.
- **`VideoObject` structured data for every contest speech.** This is the biggest single win
  here: it makes your speeches eligible for video rich results, so a search for your name can
  return footage rather than only text. It reads the `published` dates from the video list, so
  keep those accurate.
- `sitemap.xml` and `robots.txt` generated at build time from your domain.
- No keyword stuffing anywhere. The copy reads as writing, not as bait.

### After you go live

1. Submit the site at <https://search.google.com/search-console> and give it `sitemap.xml`.
2. Test the structured data at <https://search.google.com/test/rich-results> — paste your
   live URL and confirm the Person and Video results are detected.
3. Put the URL in your Instagram bio, your LinkedIn headline, your YouTube channel's About
   tab and your email signature. Your YouTube channel linking back to the site, and the site
   linking to the channel, is what ties the two together for Google.

---

## Performance notes

- **112 KB of JavaScript** on first load, which is the React runtime.
- **Fonts are self-hosted and subset** — Archivo 84 KB, Newsreader 120 KB, served from your
  own domain via `next/font/local`, so there is no request to Google Fonts and no layout shift.
- **Videos load nothing from YouTube until clicked.** Each card is a still from your own
  photography with a play button. The privacy-enhanced `youtube-nocookie` embed is injected
  only on click, so no third-party cookies are set on a normal visit.
- 41 pre-generated WebP derivatives at three widths with `srcset`, everything below the fold
  lazy-loaded.

---

## Files

```
app/
  layout.jsx       metadata, fonts, structured data
  page.jsx         section order — reorder the page here
  globals.css      the whole design system
  sitemap.js       generates sitemap.xml
  robots.js        generates robots.txt
  fonts/           self-hosted Archivo and Newsreader
components/        one file per section
content/site.js    >>> the file you edit <<<
public/images/     41 WebP files
```
